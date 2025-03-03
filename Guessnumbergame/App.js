import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  StyleSheet,
  ImageBackground,
  View,
  SafeAreaView,
  Alert,
} from "react-native";

import StartGameScreenMain from "./screens/StartGameScreen.js";
import { LinearGradient } from "expo-linear-gradient";
import Gamescreen from "./screens/GameScreen.js";
import GameoverScreen from "./screens/GameoverScreen.js";
import { useFonts } from "expo-font";

export default function App() {
  const [userNumber, setUserNumber] = useState();
  const [gameIsOver, setGameIsOver] = useState(true);
  const [guessRounds, setguessRounds] = useState(0);
  //const [gameIsOver, setgameIsOver]  =useState(true);

  useFonts({
    "open-sans": require("./assets/fonts/OpenSans-Regular.ttf"),
    "open-sans-bold": require("./assets/fonts/OpenSans-Bold.ttf"),
  });

  function pickupNumberhandler(pickupNumber) {
    setUserNumber(pickupNumber);
    setGameIsOver(false);
  }
  function gameOverHandler(numberofRounds) {
    setGameIsOver(true);
    setguessRounds(numberofRounds);
  }
  function startNewGameHandler() {
    setUserNumber(null);
    setguessRounds(0);
  }

  let screen = <StartGameScreenMain onPickNumber={pickupNumberhandler} />;

  if (userNumber) {
    screen = (
      <Gamescreen userNumber={userNumber} onGameOver={gameOverHandler} />
    );
  }
  if (gameIsOver && userNumber) {
    screen = (
      <GameoverScreen
        userNumber={userNumber}
        roundsNumber={guessRounds}
        onStartNewGame={startNewGameHandler}
      />
    );
  }
  /*if (gameIsOver){
    screen = <GameoverScreen></GameoverScreen>
  }
   function gameOverHandler(){
    setgameIsOver(true);
   }*/

  return (
    <View style={styles.container}>
      {/* Background Layer: Linear Gradient */}
      <LinearGradient colors={["#4e0329", "#ddb52f"]} style={styles.gradient} />

      {/* Background Layer: Image */}
      <ImageBackground
        source={require("./assets/images/background.png")}
        resizeMode="cover"
        style={styles.imageBackground}
      />

      {/* Foreground Content */}
      <View style={styles.content}>
        <SafeAreaView style={styles.container}>{screen}</SafeAreaView>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject, // Fills the entire container
  },
  imageBackground: {
    ...StyleSheet.absoluteFillObject, // Fills the entire container
    opacity: 0.15, // Controls image transparency
  },
  content: {
    flex: 1,
  },
});
