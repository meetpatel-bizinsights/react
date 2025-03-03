import { Text, View, StyleSheet, Pressable, Platform } from "react-native";
import { useState } from "react";


function PrimaryButton({ children, onPress }) {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: "#ff8ca1" }}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      style={({ pressed }) =>
        Platform.OS === "ios" && pressed ? [styles.pressed, styles.iosPressed] : null
      }
    >
      <View
        style={[
          styles.buttonContainer,
          isPressed ? styles.pressedContainer : null,
        ]}
      >
        <Text style={styles.buttonText}>{children}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    backgroundColor: "#991c5a",
    borderRadius: 28,
    paddingVertical: Platform.select({ ios: 10, android: 8, web: 12 }),
    paddingHorizontal: Platform.select({ ios: 16, android: 16, web: 20 }),
    margin: 4,
    elevation: 2, // Works only on Android
    alignSelf: "center", // Center button on web
    //width: Platform.select({ ios: 150, android: 150, web: 150 }), // Responsive sizing
    maxWidth: 300, // Prevent oversized buttons on wider screens
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
  },
  pressed: {
    opacity: 0.75,
  },
  iosPressed: {
    //backgroundColor: "#c71585",
  },
  pressedContainer: {
    transform: [{ scale: 0.96 }], // Slightly shrink button when pressed
  },
});

export default PrimaryButton;
