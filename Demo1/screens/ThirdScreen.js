// ThirdScreen.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

function ThirdScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>This is the Third Screen!</Text>
      <Button
        title="Back to Home Screen"
        onPress={() => navigation.replace("Home")} // Replaces the current screen with Home screen
      />
    </View>
  );
}

export default ThirdScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
