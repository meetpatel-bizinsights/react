import { useContext, useState, useEffect } from "react";
import ExpensesOutput from "../Components/ExpensesOutput/ExpensesOutput";
import { ExpensesContext } from "../store/expenses-context";
import { getDateMinusDays } from "../util/date";
import { fetchExpenses } from "../util/http"; // Import fetchExpenses to retrieve data
import LoadingOverlay from "../Components/UI/LoadingOverlay"; // Import LoadingOverlay for loading state
import ErrorOverlay from "../Components/UI/ErrorOverlay"; // Import ErrorOverlay for error state

function RecentExpenses() {
  // **Original Code:**
  // const expensesCtx = useContext(ExpensesContext);

  const expensesCtx = useContext(ExpensesContext);

  const [isFetching, setIsFetching] = useState(false); // State for loading
  const [error, setError] = useState(); // State for error handling

  useEffect(() => {
    async function loadExpenses() {
      setIsFetching(true); // Show loading
      setError(null); // Reset error
      try {
        const expenses = await fetchExpenses(); // Fetch expenses from the server
        expensesCtx.setExpenses(expenses); // Update context with fetched expenses
      } catch (err) {
        setError("Could not fetch expenses!"); // Set error message
      }
      setIsFetching(false); // Hide loading
    }

    loadExpenses();
  }, []); // Empty dependency array ensures this runs once when the component mounts

  function errorHandler() {
    setError(null); // Reset the error state
  }

  // **Original Code:**
  // const recentExpenses = expensesCtx.expenses.filter((expense) => {
  //   const today = new Date();
  //   const date7DaysAgo = getDateMinusDays(today, 7);
  //
  //   return expense.date >= date7DaysAgo && expense.date <= today;
  // });

  const recentExpenses = expensesCtx.expenses.filter((expense) => {
    const today = new Date();
    const date7DaysAgo = getDateMinusDays(today, 7);

    return expense.date >= date7DaysAgo && expense.date <= today;
  });

  if (isFetching) {
    // Show a loading spinner while fetching expenses
    return <LoadingOverlay />;
  }

  if (error && !isFetching) {
    // Show an error message if an error occurs
    return <ErrorOverlay message={error} onConfirm={errorHandler} />;
  }

  return (
    <ExpensesOutput
      expenses={recentExpenses}
      expensesPeriod="Last 7 Days"
      fallbackText="No expenses registered for the last 7 days."
    />
  );
}

export default RecentExpenses;
