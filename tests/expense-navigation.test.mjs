import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = new URL("../", import.meta.url);
const jsx = (type, props) => ({ type, props });

// Match the existing node:test/TypeScript VM pattern; exercise components without a DOM.
function load(path, mocks = {}) {
  const exports = {};
  const source = fs.readFileSync(new URL(path, root), "utf8");
  vm.runInNewContext(ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
    },
  }).outputText, {
    exports, URLSearchParams,
    FormData: class {},
    require(name) {
      if (Object.hasOwn(mocks, name)) return mocks[name];
      if (name === "react/jsx-runtime") return { jsx, jsxs: jsx };
      if (name === "@lingui/react/macro") {
        return { Trans: "Trans", useLingui: () => ({ t: (parts) => parts[0] }) };
      }
      if (name === "@lingui/core/macro") return { msg: (parts) => parts[0] };
      if (name.startsWith("@/")) return load(`src/${name.slice(2)}.ts`, mocks);
      return require(name);
    },
  });
  return exports;
}

function find(tree, predicate) {
  if (!tree || typeof tree !== "object") return undefined;
  if (predicate(tree)) return tree;
  const children = tree.props?.children;
  for (const child of Array.isArray(children) ? children.flat(Infinity) : [children]) {
    const result = find(child, predicate);
    if (result) return result;
  }
}

const { expenseFiltersSchema, normalizeExpenseFilterParams } = load(
  "src/features/garage/validators/expense-filters.validator.ts",
);
const { getExpenseReturnHref } = load("src/features/garage/utils/expense-filter-params.ts");

test("filters reject reversed ranges and invalid amounts or dates", () => {
  for (const filters of [
    { minAmount: "20", maxAmount: "10" },
    { dateFrom: "2027-01-02", dateTo: "2027-01-01" },
    { minAmount: "-1" }, { maxAmount: "1.234" },
    { dateFrom: "2027-02-30" }, { category: "unknown" },
  ]) assert.equal(expenseFiltersSchema.safeParse(filters).success, false);

  const parsed = normalizeExpenseFilterParams({ category: ["fuel"], minAmount: "0" });
  assert.equal(parsed.category, "");
  assert.equal(parsed.minAmount, 0);
});

const browsingState = {
  from: "expenses", category: "fuel", minAmount: "0", maxAmount: "120.50",
  dateFrom: "2026-12-01", dateTo: "2026-12-31",
};

test("return URLs preserve validated filters and reject arbitrary destinations", () => {
  const url = new URL(getExpenseReturnHref("owned", {
    ...browsingState, vehicle: "other", returnHref: "https://example.com",
  }), "https://autocrest.test");
  assert.equal(url.pathname, "/expenses");
  assert.equal(url.searchParams.get("vehicle"), "owned");
  for (const key of ["category", "minAmount", "dateFrom", "dateTo"]) {
    assert.equal(url.searchParams.get(key), browsingState[key]);
  }
  assert.equal(url.searchParams.get("maxAmount"), "120.5");
  assert.equal(url.searchParams.has("returnHref"), false);
  assert.equal(getExpenseReturnHref("owned", {}), undefined);
});

test("expense page falls back to the first owned vehicle and handles an empty garage", async () => {
  for (const [requested, vehicles, expected] of [
    ["second", [{ id: "first" }, { id: "second" }], "second"],
    ["unknown", [{ id: "first" }], "first"],
    [undefined, [{ id: "first" }], "first"],
    [["first", "second"], [{ id: "first" }], "first"],
    [undefined, [], undefined],
  ]) {
    const queried = [];
    const page = load("src/app/(site)/(dashboard)/expenses/page.tsx", {
      "@/features/garage/components/AllExpenses/AllExpenses": { default: "AllExpenses" },
      "@/features/garage/actions/vehicles.actions": { getVehicles: async () => vehicles },
      "@/features/garage/services/vehicle-expenses.service": {
        getExpensesForOwnedVehicle: async (vehicle, filters) => {
          queried.push(vehicle.id);
          assert.equal(filters.category, "fuel");
          return [];
        },
        getExpenseSummaryForOwnedVehicle: async () => ({ totalAmount: 100, expenseCount: 2 }),
      },
    }).default;
    const tree = await page({ searchParams: Promise.resolve({ vehicle: requested, category: "fuel" }) });
    assert.equal(tree.props.children.props.selectedVehicleId, expected);
    assert.deepEqual(queried, expected ? [expected] : []);
  }
});

test("direct expense page and both intercepted routes preserve the same return filters", async () => {
  const mocks = {
    "@/shared/lib/i18n/server": { initLingui: async () => ({ _: (message) => message }) },
    "@/features/garage/actions/vehicles.actions": { getVehicleById: async () => ({ id: "owned" }) },
    "next/navigation": { notFound() { throw new Error("not found"); } },
    "@/features/garage/components/vehicle-details/components/add-expense/AddExpense": { default: "AddExpense" },
    "@/features/garage/components/vehicle-details/components/add-expense/AddExpenseModal": { default: "AddExpenseModal" },
  };
  const routes = [
    ["src/app/(site)/(dashboard)/vehicles/[id]/expenses/add/page.tsx", "AddExpense"],
    ["src/app/(site)/(dashboard)/vehicles/[id]/@modal/(.)expenses/add/page.tsx", "AddExpenseModal"],
    ["src/app/(site)/(dashboard)/expenses/@modal/(..)vehicles/[id]/expenses/add/page.tsx", "AddExpenseModal"],
  ];
  for (const [path, component] of routes) {
    const tree = await load(path, mocks).default({
      params: Promise.resolve({ id: "owned" }), searchParams: Promise.resolve(browsingState),
    });
    assert.equal(find(tree, (node) => node.type === component).props.returnHref,
      getExpenseReturnHref("owned", browsingState));
    assert.equal(tree.type, component === "AddExpense" ? "main" : "AddExpenseModal");
  }
});

function formFixture() {
  let cursor = 0;
  const slots = [], cleanups = [], navigation = [], savingChanges = [];
  const request = Promise.withResolvers();
  const react = {
    useState(initial) {
      const index = cursor++;
      if (!(index in slots)) slots[index] = initial;
      return [slots[index], (value) => { slots[index] = value; }];
    },
    useRef(initial) { const index = cursor++; return slots[index] ??= { current: initial }; },
    useEffect(effect) {
      const index = cursor++;
      if (!(index in slots)) { slots[index] = true; cleanups.push(effect()); }
    },
  };
  const component = load(
    "src/features/garage/components/vehicle-details/components/add-expense/AddExpense.tsx",
    {
      react,
      "next/link": { default: "Link" },
      "./components/AddExpenseButton": { default: "Save" },
      "@/shared/components/FieldError/FieldError": { FieldError: "FieldError" },
      "@/features/garage/utils/getVehicleDetailsMessage": { getVehicleDetailsMessage: (label) => label },
      "next/navigation": { useRouter: () => ({ replace: (href) => navigation.push(href), refresh() {} }) },
      "@/features/garage/actions/vehicle-expenses.actions": { addVehicleExpense: async () => await request.promise },
    },
  ).default;
  const returnHref = getExpenseReturnHref("owned", browsingState);
  function render() {
    cursor = 0;
    return component({ vehicleId: "owned", returnHref, onSavingChange: (value) => savingChanges.push(value) });
  }
  return { render, request, navigation, savingChanges, returnHref,
    unmount() { cleanups.forEach((cleanup) => cleanup?.()); } };
}

test("Cancel keeps filters, pending saves disable it, and failed saves preserve browsing state", async () => {
  const form = formFixture();
  let tree = form.render();
  assert.equal(find(tree, (node) => node.type === "Link").props.href, form.returnHref);
  const pending = tree.props.onSubmit({ preventDefault() {}, currentTarget: {} });
  tree = form.render();
  assert.equal(tree.props["aria-busy"], true);
  assert.equal(find(tree, (node) => node.type === "Link"), undefined);
  assert.equal(find(tree, (node) => node.type === "button" && node.props.type === "button").props.disabled, true);
  form.request.resolve({ error: "Save failed", fieldErrors: {} });
  await pending;
  tree = form.render();
  assert.equal(tree.props["aria-busy"], false);
  assert.equal(find(tree, (node) => node.props?.role === "alert").props.children, "Save failed");
  assert.equal(find(tree, (node) => node.type === "Link").props.href, form.returnHref);
  assert.deepEqual(form.navigation, []);
  assert.deepEqual(form.savingChanges, [true, false]);
});

test("successful save returns to the filtered list unless the form was abandoned", async () => {
  for (const abandoned of [false, true]) {
    const form = formFixture();
    const pending = form.render().props.onSubmit({ preventDefault() {}, currentTarget: {} });
    if (abandoned) form.unmount();
    form.request.resolve({ error: null, fieldErrors: {} });
    await pending;
    assert.deepEqual(form.navigation, abandoned ? [] : [form.returnHref]);
  }
});

test("every category option is accepted by both form and filter validation", () => {
  const { expenseCategories, expenseCategoryOptions } = load(
    "src/features/garage/constants/expense-category-labels.ts",
  );
  const { createAddExpenseSchema } = load("src/features/garage/validators/add-expense-validator.ts");
  const schema = createAddExpenseSchema({ _: (message) => message });
  const valid = { title: "Expense", date: "2027-01-01", amount: "10", notes: "" };
  assert.deepEqual(Array.from(expenseCategoryOptions, (option) => option.value), Array.from(expenseCategories));
  for (const { value, label } of expenseCategoryOptions) {
    assert.ok(label);
    assert.equal(schema.safeParse({ ...valid, category: value }).success, true);
    assert.equal(expenseFiltersSchema.safeParse({ category: value }).success, true);
  }
  for (const category of ["unknown", "toString", "__proto__"]) {
    assert.equal(schema.safeParse({ ...valid, category }).success, false);
    assert.equal(expenseFiltersSchema.safeParse({ category }).success, false);
  }
  assert.equal(schema.safeParse({ ...valid, category: "" }).success, false);
  assert.equal(expenseFiltersSchema.safeParse({ category: "" }).success, true);
});

test("shared expense table keeps compact/default layouts and optional disabled actions", async () => {
  const table = load(
    "src/features/garage/components/vehicle-details/components/vehicleExpenses/ExpenseTable.tsx",
    {
      "@/shared/lib/i18n/server": { initLingui: async () => ({ locale: "en", _: (message) => message }) },
      "@/features/garage/utils/getVehicleDetailsMessage": { getVehicleDetailsMessage: (label) => label },
      "@/features/garage/styles/vehicle-expenses.module.css": {
        default: { transactions: "transactions", flatTransactions: "flat", receiptIcon: "receipt", category: "category" },
      },
      "lucide-react": { ReceiptText: "Receipt", Pencil: "Pencil", Trash2: "Trash" },
    },
  ).default;
  const expenses = [{ id: "expense", title: "Insurance", category: "insurance", date: "2027-01-01", amount: 10 }];
  for (const variant of ["default", "compact", "flat"]) {
    const showActions = variant === "flat";
    const tree = await table({ expenses, variant, showActions, caption: "Vehicle expenses" });
    assert.equal(find(tree, (node) => node.type === "caption").props.children, "Vehicle expenses");
    assert.equal(find(tree, (node) => node.type === "Receipt") !== undefined, variant !== "compact");
    assert.equal(find(tree, (node) => node.type === "time").props.dateTime, "2027-01-01");
    const buttons = find(tree, (node) => node.props?.className === "flex justify-end gap-2");
    assert.equal(buttons !== undefined, showActions);
    if (showActions) {
      assert.equal(buttons.props.children.length, 2);
      for (const button of buttons.props.children) {
        assert.equal(button.props.disabled, true);
        assert.match(button.props.className, /disabled:opacity-50/);
      }
    }
    const empty = await table({ expenses: [], variant, showActions, emptyMessage: "No matches" });
    const cell = find(empty, (node) => node.type === "td");
    assert.equal(cell.props.colSpan, showActions ? 5 : 4);
    assert.equal(cell.props.children, "No matches");
  }
});

test("header expense entry offers vehicle creation or selection and skips selection for one vehicle", async () => {
  for (const vehicles of [[], [{ id: "first" }], [{ id: "first" }, { id: "second" }]]) {
    const redirectSignal = new Error("redirect");
    let destination;
    const page = load("src/app/(site)/(dashboard)/expenses/add/page.tsx", {
      "@/features/garage/actions/vehicles.actions": { getVehicles: async () => vehicles },
      "@/features/garage/components/vehicle-details/components/add-expense/AddExpenseVehicleSelect": { default: "VehicleSelect" },
      "next/navigation": { redirect(href) { destination = href; throw redirectSignal; } },
    }).default;
    if (vehicles.length === 1) {
      await assert.rejects(page(), (error) => error === redirectSignal);
      assert.equal(destination, "/vehicles/first/expenses/add?from=expenses");
    } else {
      const tree = await page();
      assert.equal(tree.type, "VehicleSelect");
      assert.equal(tree.props.vehicles, vehicles);
      assert.equal(destination, undefined);
    }
  }
});

test("expense vehicle chooser shows an Add vehicle action for an empty garage", async () => {
  const chooser = load(
    "src/features/garage/components/vehicle-details/components/add-expense/AddExpenseVehicleSelect.tsx",
    {
      "next/link": { default: "Link" },
      "@/shared/lib/i18n/server": { initLingui: async () => ({}) },
    },
  ).default;
  const empty = await chooser({ vehicles: [] });
  assert.ok(find(empty, (node) => node.props?.href === "/vehicles/add-vehicle"));
  assert.equal(find(empty, (node) => node.props?.href?.includes("/expenses/add")), undefined);

  const tree = await chooser({ vehicles: [
    { id: "first", make: "Toyota", model: "Corolla", plate: "AB1234" },
    { id: "second", make: "Honda", model: "Civic", plate: null },
  ] });
  for (const id of ["first", "second"]) {
    assert.ok(find(tree, (node) => node.props?.href === `/vehicles/${id}/expenses/add?from=expenses`));
  }
});
