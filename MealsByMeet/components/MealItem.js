import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import MealsDetails from "./MealDetails";
// Component name starts with a capital letter
function MealItem({
  id,
  title,
  imageUrl,
  duration,
  complexity,
  affordability,
}) {
  const navigation = useNavigation();

  function pressHandlerss() {
    navigation.navigate("MealsDetails", {
      mealid: id,
    });
  }
  return (
    <View style={styles.mealItem}>
      <Pressable
        android_ripple={{ color: "#ccc" }}
        style={({ pressed }) => (pressed ? styles.buttonPressed : null)}
        onPress={pressHandlerss}
      >
        <View style={styles.innerContainer}>
          <View>
            <Image source={{ uri: imageUrl }} style={styles.image} />
            <Text style={styles.title}>{title}</Text>
          </View>
          <MealsDetails
            duration={duration}
            complexity={complexity}
            affordability={affordability}
          />
        </View>
      </Pressable>
    </View>
  );
}

// Exporting the component with a capitalized name
export default MealItem;

const styles = StyleSheet.create({
  mealItem: {
    margin: 16,
    borderRadius: 8,
    overflow: Platform.OS === "android" ? "hidden" : "visible",
    backgroundColor: "white",
    elevation: 4,
    shadowColor: "black",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    maxWidth: Platform.OS === "web" ? 800 : "100%", // Updated for better web layout
    alignSelf: Platform.OS === "web" ? "center" : "stretch", // Center items on web
  },
  buttonPressed: {
    opacity: 0.5,
  },
  innerContainer: {
    borderRadius: 8,
    overflow: "hidden",
  },
  image: {
    width: Platform.OS === "web" ? 800 : "100%", // Updated width for better web layout
    height: Platform.OS === "web" ? 400 : 200, // Updated height for better web layout
    justifyContent: "center",
  },
  title: {
    fontWeight: "bold",
    textAlign: "center",
    fontSize: Platform.OS === "web" ? 24 : 18, // Larger font for web
    margin: Platform.OS === "web" ? 16 : 8, // Adjusted margin for web
  },
  details: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Platform.OS === "web" ? 16 : 8, // More padding for web
  },
  detailItem: {
    marginHorizontal: 8, // Increased margin for better spacing on web
    fontSize: Platform.OS === "web" ? 16 : 12, // Larger font for web
  },
});
