export type ExpenseErrors = Partial<
  Record<"title" | "category" | "date" | "amount" | "notes", string>
>;

export type AddExpenseFormState = {
  error: string | null;
  fieldErrors: ExpenseErrors;
};
