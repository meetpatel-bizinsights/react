import { FlatList, StyleSheet, View, Dimensions } from "react-native";
import CategoryGridTile from "../components/CategoryGridTile";

import { CATEGORIES } from "../data/dummy-data";

function CategoriesScreen({ navigation }) {
  const numColumns = 2; // Set the number of columns
  const screenWidth = Dimensions.get("window").width;
  function renderCategoryItem(itemData) {
    function pressHandler() {
      // Navigate to MealsOverview with the categoryId
      navigation.navigate("MealsOverview", {
        categoryId: itemData.item.id,
        categoryTitle: itemData.item.title,
      });
    }

    return (
      <View style={[styles.gridItem, { width: `${screenWidth / numColumns}` }]}>
        <CategoryGridTile
          title={itemData.item.title}
          color={itemData.item.color}
          onPress={pressHandler}
        />
      </View>
    );
  }

  return (
    <FlatList
      data={CATEGORIES} // Categories data array
      keyExtractor={(item) => item.id} // Unique key for each item
      renderItem={renderCategoryItem} // Function to render each item
      numColumns={numColumns} // Number of columns in the grid
      contentContainerStyle={styles.list} // Custom styles for FlatList
    />
  );
}

const styles = StyleSheet.create({});

export default CategoriesScreen;
