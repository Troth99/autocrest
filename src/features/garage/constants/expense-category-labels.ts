export const expenseCategories = [
  "fuel",
  "charging",
  "insurance",
  "tax-registration",
  "parking-tolls",
  "cleaning",
  "accessories",
  "other",
] as const;

export type ExpenseCategory = (typeof expenseCategories)[number];

export const expenseCategoryLabels: Readonly<Record<string, string>> = {
  fuel: "Fuel",
  charging: "Charging",
  insurance: "Insurance",
  "tax-registration": "Tax & registration",
  "parking-tolls": "Parking & tolls",
  cleaning: "Cleaning",
  accessories: "Accessories",
  other: "Other",
} satisfies Record<ExpenseCategory, string>;

export const expenseCategoryOptions = expenseCategories.map(
  (value) => ({ value, label: expenseCategoryLabels[value] }),
);
