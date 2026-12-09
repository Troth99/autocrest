export const expenseCategoryLabels: Record<string, string> = {
  fuel: "Fuel",
  charging: "Charging",
  insurance: "Insurance",
  "tax-registration": "Tax & registration",
  "parking-tolls": "Parking & tolls",
  cleaning: "Cleaning",
  accessories: "Accessories",
  other: "Other",
};

export const expenseCategoryOptions = Object.entries(expenseCategoryLabels).map(
  ([value, label]) => ({ value, label }),
);

