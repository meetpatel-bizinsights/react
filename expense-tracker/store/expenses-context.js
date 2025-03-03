import { createContext, useReducer } from "react";

// Context to manage expenses
export const ExpensesContext = createContext({
  expenses: [],
  addExpense: ({ description, amount, date }) => {}, // Placeholder for adding an expense
  setExpenses: (expenses) => {}, // Placeholder for setting all expenses
  deleteExpense: (id) => {}, // Placeholder for deleting an expense
  updateExpense: (id, { description, amount, date }) => {}, // Placeholder for updating an expense
});

// Reducer to handle state changes
function expensesReducer(state, action) {
  switch (action.type) {
    case "ADD":
      // Add a new expense to the state
      return [action.payload, ...state];

    case "SET":
      // Set the full expenses list, reversing for newest-first order
      const inverted = action.payload.reverse();
      return inverted;

    case "UPDATE":
      const updatableExpenseIndex = state.findIndex(
        (expense) => expense.id === action.payload.id
      );
      const updatableExpense = state[updatableExpenseIndex];
      const updatedItem = { ...updatableExpense, ...action.payload.data };
      const updatedExpenses = [...state];
      updatedExpenses[updatableExpenseIndex] = updatedItem;
      return updatedExpenses;

    case "DELETE":
      // Remove an expense by its ID
      return state.filter((expense) => expense.id !== action.payload);

    default:
      return state; // Return state unchanged if no valid action
  }
}

// Context Provider Component
function ExpensesContextProvider({ children }) {
  const [expensesState, dispatch] = useReducer(expensesReducer, []); // Initial state is an empty array

  function addExpense(expenseData) {
    dispatch({ type: "ADD", payload: expenseData });
  }

  function setExpenses(expenses) {
    dispatch({ type: "SET", payload: expenses });
  }

  function deleteExpense(id) {
    dispatch({ type: "DELETE", payload: id });
  }

  function updateExpense(id, expenseData) {
    dispatch({ type: "UPDATE", payload: { id: id, data: expenseData } });
  }

  const value = {
    expenses: expensesState,
    setExpenses: setExpenses,
    addExpense: addExpense,
    deleteExpense: deleteExpense,
    updateExpense: updateExpense,
  };

  return (
    <ExpensesContext.Provider value={value}>
      {children}
    </ExpensesContext.Provider>
  );
}

export default ExpensesContextProvider;
