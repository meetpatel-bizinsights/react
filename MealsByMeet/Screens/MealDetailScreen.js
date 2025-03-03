import {
  View,
  Text,
  Image,
  StyleSheet,
  Platform,
  ScrollView,
} from "react-native";
import { MEALS } from "../data/dummy-data";
import MealsDetails from "../components/MealDetails";
import Subtitle from "../components/MealDetail/Subtitle";
import List from "../components/MealDetail/List";
function MealDetailScreen({ route }) {
  const mealId = route.params.mealid; // Correct the parameter name

  const slectedmeal = MEALS.find((meal) => meal.id === mealId);

  return (
    <ScrollView tyle={styles.rootContainer}>
      <View>
        <Image source={{ uri: slectedmeal.imageUrl }} style={styles.Image} />
        <Text style={styles.title}>{slectedmeal.title}</Text>
        <MealsDetails
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
          duration={slectedmeal.duration}
          complexity={slectedmeal.complexity}
          affordability={slectedmeal.affordability}
          textStyle={styles.detailText}
        />
        <View style={styles.listOuterContainer}>
          <View style={styles.listContainer}>
            <Subtitle>Ingredients</Subtitle>
            {/*  {slectedmeal.ingredients.map((ingredients) => (
          <Text key={ingredients}>{ingredients}</Text>
        ))} */}
            <List data={slectedmeal.ingredients} />

            <Subtitle>Steps</Subtitle>
            {/*  {slectedmeal.steps.map((steps) => (
          <Text key={steps}>{steps}</Text>
        ))} */}
            <List data={slectedmeal.steps} />
            <List data={slectedmeal.steps} />
            <List data={slectedmeal.steps} />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
export default MealDetailScreen;
const styles = StyleSheet.create({
  Image: {
    width: Platform.OS === "web" ? 800 : "100%", // Updated width for better web layout
    height: Platform.OS === "web" ? 400 : 350, // Updated height for better web layout
    justifyContent: "center",
  },
  rootContainer: {
    marginBottom: 32,
  },

  title: {
    fontWeight: "bold",
    fontSize: 24,
    margin: 8,
    textAlign: "center",
    color: "white",
  },
  detailText: {
    color: "white",
  },
  listOuterContainer: {
    alignItems: "center",
  },
  listContainer: {
    width: "80%",
  },
});
