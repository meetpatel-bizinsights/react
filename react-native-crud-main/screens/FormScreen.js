import React, { Component } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import firebase from "../database/firebase.js"; // Make sure firebase is set up correctly

class FormScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      email: "",
      mobile: "",
    };
  }

  handleSaveContact = () => {
    const { name, email, mobile } = this.state;
    // Replace 'yourCollectionName' with the actual Firestore collection name
    firebase
      .firestore()
      .collection("yourCollectionName")
      .add({
        name,
        email,
        mobile,
      })
      .then(() => {
        this.props.navigation.navigate("Home"); // Assuming 'Home' is the screen to navigate back to
      })
      .catch((error) => {
        console.error("Error adding contact: ", error);
      });
  };

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Add New Contact</Text>
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={this.state.name}
          onChangeText={(name) => this.setState({ name })}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={this.state.email}
          onChangeText={(email) => this.setState({ email })}
        />
        <TextInput
          style={styles.input}
          placeholder="Mobile"
          value={this.state.mobile}
          onChangeText={(mobile) => this.setState({ mobile })}
        />
        <Button title="Save Contact" onPress={this.handleSaveContact} />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: "#ddd",
    borderWidth: 1,
    marginBottom: 10,
    paddingLeft: 8,
    borderRadius: 5,
  },
});

export default FormScreen;
