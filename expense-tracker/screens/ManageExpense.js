import { useContext, useLayoutEffect, useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

import ExpenseForm from "../ManageExpense/ExpenseForm";
import Button from "../Components/UI/Button";
import IconButton from "../Components/UI/IconButton";
import { GlobalStyles } from "../constants/styles";
import LoadingOverlay from "../Components/UI/LoadingOverlay.js";

import { ExpensesContext } from "../store/expenses-context";

import { storeExpense, updateExpense, deleteExpense } from "../util/http.js"; // Ensure these are properly imported

function ManageExpense({ route, navigation }) {
  // **Original Code:**
  // const expensesCtx = useContext(ExpensesContext);

  const [isSubmitting, setIsSubmitting] = useState(false); // Added state for handling loading UI
  const expensesCtx = useContext(ExpensesContext);

  const editedExpenseId = route.params?.expenseId;
  const isEditing = !!editedExpenseId;

  // **Original Code:**
  // const selectedExpense = expensesCtx.expenses.find(
  //   (expense) => expense.id === editedExpenseId
  // );

  const selectedExpense = expensesCtx.expenses.find(
    (expense) => expense.id === editedExpenseId
  );

  useLayoutEffect(() => {
    // **Original Code:**
    // navigation.setOptions({
    //   title: isEditing ? "Edit Expense" : "Add Expense",
    // });

    navigation.setOptions({
      title: isEditing ? "Edit Expense" : "Add Expense",
    });
  }, [navigation, isEditing]);

   async function deleteExpenseHandler() {
    // **Original Code:**
    // function deleteExpenseHandler() {
    //   expensesCtx.deleteExpense(editedExpenseId);
    //   navigation.goBack();
    // }

    setIsSubmitting(true); // Show loading state
    try {
      await deleteExpense(editedExpenseId); // Delete expense on server
      expensesCtx.deleteExpense(editedExpenseId); // Update context after success
      navigation.goBack();
    } catch (error) {
      console.error("Failed to delete expense:", error);
    } finally {
      setIsSubmitting(false); // Hide loading state
    }
  }

  function cancelHandler() {
    navigation.goBack();
  }

  async function confirmHandler(expenseData) {
    // **Original Code:**
    // function confirmHandler(expenseData) {
    //   if (isEditing) {
    //     expensesCtx.updateExpense(editedExpenseId, expenseData);
    //   } else {
    //     storeExpense(expenseData);
    //     expensesCtx.addExpense(expenseData);
    //   }
    //   navigation.goBack();
    // }

    setIsSubmitting(true); // Show loading state
    try {
      if (isEditing) {
        await updateExpense(editedExpenseId, expenseData); // Update on server
        expensesCtx.updateExpense(editedExpenseId, expenseData); // Update context
      } else {
        const id = await storeExpense(expenseData); // Store on server and get ID
        expensesCtx.addExpense({ ...expenseData, id }); // Add with ID to context
      }
      navigation.goBack();
    } catch (error) {
      console.error("Failed to save expense:", error);
    } finally {
      setIsSubmitting(false); // Hide loading state
    }
  }

  if (isSubmitting) {
    // Display a loading indicator while submitting
    return <LoadingOverlay />;
  }

  return (
    <View style={styles.container}>
      <ExpenseForm
        submitButtonLabel={isEditing ? "Update" : "Add"}
        onSubmit={confirmHandler}
        onCancel={cancelHandler}
        defaultValues={selectedExpense}
      />
      {isEditing && (
        <View style={styles.deleteContainer}>
          <IconButton
            icon="trash"
            color={GlobalStyles.colors.error500}
            size={36}
            onPress={deleteExpenseHandler}
          />
        </View>
      )}
    </View>
  );
}

export default ManageExpense;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: GlobalStyles.colors.primary800,
  },
  deleteContainer: {
    marginTop: 16,
    paddingTop: 8,
    borderTopWidth: 2,
    borderTopColor: GlobalStyles.colors.primary200,
    alignItems: "center",
  },
});
