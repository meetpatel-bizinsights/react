import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./screens/HomeScreen";
import SecondScreen from "./screens/SecondScreen";
import ThirdScreen from "./screens/ThirdScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: "brown", // Sets the background color of the header 
          },
          headerTintColor: "white", // Sets the text color of the header
          contentStyle: {
            backgroundColor: "brown", // Sets the background color of the content area
          },
          animation: "none", // Disable screen transition animation
          headerTransparent: false, // Ensures the header does not cause flickering
          headerBackTitleVisible: false, // Hides the back button title
        }}
        detachInactiveScreens={false} // Prevent screens from being unmounted
        lazy={true} // Keep inactive screens mounted for faster navigation
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: "Home Screen",
            headerLeft: () => null, // Removes the back button on the Home screen
          }}
        />
        <Stack.Screen
          name="Second"
          component={SecondScreen}
          options={{ title: "Second Screen" }}
        />
        <Stack.Screen
          name="Third"
          component={ThirdScreen}
          options={{ title: "Third Screen" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
