import { View, FlatList, StyleSheet } from "react-native";
import { useLayoutEffect } from "react";
import { MEALS } from "../data/dummy-data";
import MealItem from "../components/MealItem"; // Ensure correct capitalization

function MealsOverviewScreen({ route, navigation }) {
  const catId = route.params.categoryId;
  const categoryTitle = route.params.categoryTitle;

  // Dynamically set the screen title
  useLayoutEffect(() => {
    navigation.setOptions({
      title: categoryTitle, // Set the title dynamically
    });
  }, [navigation, categoryTitle]);

  // Filter meals based on categoryId
  const displayedMeals = MEALS.filter((mealItem) => {
    return mealItem.categoryIds.indexOf(catId) >= 0; //  ERR: indexOf is correctly capitalized
  });

  // Function to render each meal item
  function renderMealItem(itemData) {
    const item = itemData.item;
    const mealhealper = {
      id: item.id,
      title: item.title,
      imageUrl: item.imageUrl,
      duration: item.duration,
      complexity: item.complexity,
      affordability: item.affordability,
    };

    return <MealItem {...mealhealper} />; // ERR: Correct component name
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={displayedMeals}
        keyExtractor={(item) => item.id}
        renderItem={renderMealItem}
      />
    </View>
  );
}

export default MealsOverviewScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
