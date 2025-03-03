import { MEALS } from "../Data/dummy-data";
import { View, Text, StyleSheet } from "react-native";

function MealsOverviewScreen() {
  return (
    <View style={style.container}>
      <Text>Meals Overview Screen</Text>
    </View>
  );
}

export default MealsOverviewScreen;

const style = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
