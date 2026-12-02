"use client";

import { useState } from "react";

export default function ExpenseFields() {
  const [category, setCategory] = useState("");

  return (
    <div className="form-field">
      <label htmlFor="expense-category">Category</label>
      <select
        id="expense-category"
        name="category"
        className="form-select"
        value={category}
        onChange={(event) => setCategory(event.target.value)}
        required
      >
        <option
          value=""
          disabled
          style={{ color: "var(--text-secondary)", opacity: 1 }}
        >
          Select a category
        </option>
        <option value="fuel">Fuel</option>
        <option value="charging">EV charging</option>
        <option value="insurance">Insurance</option>
        <option value="tax">Vehicle tax</option>
        <option value="registration">Registration</option>
        <option value="inspection">Technical inspection</option>
        <option value="parking">Parking</option>
        <option value="tolls">Tolls and vignettes</option>
        <option value="cleaning">Car wash and detailing</option>
        <option value="accessories">Accessories</option>
        <option value="roadside-assistance">Roadside assistance</option>
        <option value="other">Other</option>
      </select>
    </div>
  );
}
