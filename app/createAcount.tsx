import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Colors } from "../constants/colors";

export default function CreateAccountScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.title}>Enter Your Phone Number</Text>
      <Text style={styles.subtitle}>
        Whats App Will Send an SMS message To Verify Your Phone number. <Text style={styles.link}>What's my Number?</Text>.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  logo: {
    width: 220,
    height: 220,
    marginBottom: 30,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 15,
    color: Colors.white,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: Colors.white+90,
    marginHorizontal: 20,
    marginBottom: 30,
  },
  link: {
    color: Colors.primary,
    fontWeight: "500",
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 6,
    marginBottom: 30,
    width: "90%",
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    textAlign: "center",
    fontWeight: "600",
  },
  langBox: {
    flexDirection:"row",
    borderWidth: 1,
    alignItems:"center",
    gap:7,
    backgroundColor: Colors.primary+30,
    borderColor: Colors.primary+50,
    paddingVertical: 7,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  langText: {
    fontSize: 15,
    color: Colors.white,
  },
});