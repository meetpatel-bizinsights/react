import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

function SecondScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>This is the Second Screen!</Text>
      <Button
        title="Go to Third Screen"
        onPress={() => navigation.navigate("Third")} // Navigate to Third Screen
      />
    </View>
  );
}

export default SecondScreen;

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
