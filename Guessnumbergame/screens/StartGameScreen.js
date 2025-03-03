import { useState } from "react";
import {
  TextInput,
  View,
  StyleSheet,
  Alert,
  Platform,
  Dimensions,
} from "react-native";
import PrimaryButton from "../components/ui/PrimaryButton.js";
import Title from "../components/ui/Title.js";
import Card from "../components/ui/Card.js";
import InstructionText from "../components/ui/InstructionText.js";
function StartGameScreenMain({ onPickNumber }) {
  const [enterdnumber, setEnterdnumber] = useState("");

  function numberinputhanlder(enterdtext) {
    setEnterdnumber(enterdtext);
  }

  function restinputhandler() {
    setEnterdnumber("");
  }

  function confirminputhandler() {
    const chooesNumber = parseInt(enterdnumber);
    if (isNaN(chooesNumber) || chooesNumber <= 0 || chooesNumber > 99) {
      // Platform-specific alert
      if (Platform.OS === "web") {
        // For web, use window.alert
        window.alert("Invalid number!\nNumber must be between 1 and 99.");
      } else {
        // For mobile, use React Native's Alert
        Alert.alert("Invalid number!", "Number must be between 1 and 99.", [
          { text: "Okay", style: "destructive", onPress: restinputhandler },
        ]);
      }
      return;
    }
    onPickNumber(chooesNumber);
    //console.log('Valid Number');
  }

  return (
    <View style={styles.rootContainer}>
      <Title>Guess My Number</Title>
      <Card>
        <InstructionText>Enter a Number</InstructionText>
        <View style={styles.container}>
          <TextInput
            style={styles.input}
            maxLength={2}
            keyboardType="number-pad"
            inputMode="numeric"
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={numberinputhanlder}
            value={enterdnumber}
          />
          <View style={styles.buttoncontainer}>
            <View style={styles.singlebutton}>
              <PrimaryButton onPress={restinputhandler}>Reset</PrimaryButton>
            </View>
            <View style={styles.singlebutton}>
              <PrimaryButton onPress={confirminputhandler}>
                Confirm
              </PrimaryButton>
            </View>
          </View>
        </View>
      </Card>
    </View>
  );
}

const deviceHeights = Dimensions.get("window").height;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    marginTop: 100,
    alignItems: "center",
  },
  container: {
    justifyContent: "center",
    alignItems: "center",
    padding: 200,
    marginHorizontal: 24,
    marginTop: 100,
    borderRadius: 8,
    padding: 16,
    elevation: 4,
    backgroundColor: "#72063c",
  },
  input: {
    borderBottomColor: "#ccc",
    marginTop: 30,
    borderBottomWidth: 1,
    marginBottom: 10,
    width: 100,
    backgroundColor: "white",
    padding: 8,
    fontSize: 16,
    color: "#ddb52f",
    fontWeight: "bold",
    textAlign: "center",
  },
  buttoncontainer: {
    marginTop: 30,
    flexDirection: "row",
  },
  singlebutton: {
    marginHorizontal: 5,
  },
});

export default StartGameScreenMain;
