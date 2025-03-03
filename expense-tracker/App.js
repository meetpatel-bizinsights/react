import { StatusBar } from "expo-status-bar";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { View, Text } from "react-native";

import Home from "./screens/HomeScreen";
import Guest from "./screens/GuestSpekars";
import Search from "./screens/Search";
import Profile from "./screens/Profile";

import HomeIcon from "./components/Ui/HomeIcon";
import GuestIcon from "./components/Ui/GuestIcon";
import SearchIcon from "./components/Ui/SearchIcon";
import ProfileIcon from "./components/Ui/ProfileIcon";

const BottomTab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <BottomTab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size, focused }) => {
            let icon;

            // Determine which icon to render
            switch (route.name) {
              case "Home":
                icon = <HomeIcon width={size} height={size} fill={color} />;
                break;
              case "Guest":
                icon = <GuestIcon width={size} height={size} fill={color} />;
                break;
              case "Search":
                icon = <SearchIcon width={size} height={size} fill={color} />;
                break;
              case "Profile":
                icon = <ProfileIcon width={size} height={size} fill={color} />;
                break;
              default:
                icon = null;
            }

            // Combine the icon and label in the same view
            return (
              <View
                style={{
                  backgroundColor: focused ? "#F2ECFE" : "transparent",
                  padding: 10,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {icon}
                <Text
                  style={{
                    color: focused ? "#0D01AC" : color,
                    fontSize: 12,
                    marginTop: 5, // Adds spacing between the icon and label
                  }}
                >
                  {route.name}
                </Text>
              </View>
            );
          },
          tabBarActiveTintColor: "#0D01AC",
          tabBarInactiveTintColor: "#111111",
          tabBarStyle: {
            backgroundColor: "transparent",
            borderTopWidth: 0,
            height: 70, // Adjust height for better spacing
            paddingBottom: 0,
          },
          tabBarShowLabel: false, // Hide default label since it's part of custom view now
        })}
      >
        <BottomTab.Screen name="Home" component={Home} />
        <BottomTab.Screen name="Guest" component={Guest} />
        <BottomTab.Screen name="Search" component={Search} />
        <BottomTab.Screen name="Profile" component={Profile} />
      </BottomTab.Navigator>
    </NavigationContainer>
  );
}
