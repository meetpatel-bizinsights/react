import { Text, View, StyleSheet, Platform } from "react-native";
function MealsDetails({
  duration,
  complexity,
  affordability,
  style,
  textStyle,
}) {
  return (
    <View style={[styles.detail, style]}>
      <Text style={[styles.detailItem, textStyle]}>{duration} Min</Text>
      <Text style={[styles.detailItem, textStyle]}>
        {complexity.toUpperCase()}
      </Text>
      <Text style={[styles.detailItem, textStyle]}>
        {affordability.toUpperCase()}
      </Text>
    </View>
  );
}
export default MealsDetails;
const styles = StyleSheet.create({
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
