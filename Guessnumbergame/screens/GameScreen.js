import { Text, View, StyleSheet, Alert, FlatList } from "react-native";
import Title from "../components/ui/Title.js";
import { useState, useEffect } from "react";
import Numbercontianer from "../components/game/Numbercontianer";
import PrimaryButton from "../components/ui/PrimaryButton.js";
import InstructionText from "../components/ui/InstructionText.js";
import Card from "../components/ui/Card.js";
import { useFonts } from "expo-font";
import { Ionicons } from "@expo/vector-icons";
import GuessLogItem from "../components/game/GuessLogIteam.js";
function generateRandomBetween(min, max, exclude) {
  const rndNum = Math.floor(Math.random() * (max - min)) + min;

  if (rndNum === exclude) {
    return generateRandomBetween(min, max, exclude);
  } else {
    return rndNum;
  }
}

let minBoundary = 1;
let maxBoundary = 100;

function Gamescreen({ userNumber, onGameOver }) {
  const initialGuess = generateRandomBetween(1, 100, userNumber);
  const [currentGuess, setcurrenGuess] = useState(initialGuess);
  const [guessRounds, setGuessRounds] = useState([initialGuess]);

  useEffect(() => {
    if (currentGuess === userNumber) {
      onGameOver(guessRounds.length);
    }

    //console.log(onGameOver);
  }, [currentGuess, userNumber, onGameOver]);

  useEffect(() => {
    minBoundary = 1;
    maxBoundary = 100;
  }, []);

  function nextGuessHandler(direction) {
    // direction => 'lower', 'greater'
    if (
      (direction === "lower" && currentGuess < userNumber) ||
      (direction === "greater" && currentGuess > userNumber)
    ) {
      Alert.alert("Don't lie!", "You know that this is wrong...", [
        { text: "Sorry!", style: "cancel" },
      ]);
      return;
    }

    if (direction === "lower") {
      maxBoundary = currentGuess;
    } else {
      minBoundary = currentGuess + 1;
    }
    //console.log(minBoundary, maxBoundary);
    const newRndNumber = generateRandomBetween(
      minBoundary,
      maxBoundary,
      currentGuess
    );
    setcurrenGuess(newRndNumber);
    setGuessRounds((prevGuessRounds) => [newRndNumber, ...prevGuessRounds]);
  }

  const guessRoundListLength = guessRounds.length;

  return (
    <View style={styles.screen}>
      <Title>Opponent's Guess</Title>
      <Numbercontianer>{currentGuess} </Numbercontianer>

      <Card style={styles.new}>
        <InstructionText>Higher or lower?</InstructionText>
        <View style={styles.buttonsContainer}>
          <View style={styles.buttoncontainer}>
            <PrimaryButton onPress={nextGuessHandler.bind(this, "lower")}>
              {" "}
              -
            </PrimaryButton>
          </View>
          <View style={styles.buttoncontainer}>
            <PrimaryButton onPress={nextGuessHandler.bind(this, "greater")}>
              {" "}
              +
            </PrimaryButton>
          </View>
        </View>
        {/* -+ */}
      </Card>
      <View style={styles.listcontainer}>
        {/*  {guessRounds.map((guessRound) => (
          <Text key={guessRound}>{guessRound}</Text>
        ))} */}
        <FlatList
          data={guessRounds}
          renderItem={(itemData) => (
            <GuessLogItem
              roundNumber={guessRoundListLength - itemData.index}
              guess={itemData.item}
            />
          )}
          keyExtractor={(item) => item}
        />
      </View>
    </View>
  );
}
export default Gamescreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
  },
  buttonsContainer: {
    flexDirection: "row",
  },
  buttoncontainer: {
    marginTop: 30,
    flexDirection: "row",
  },
  listcontainer: {
    flex: 1,
    padding: 16,
  },
});
