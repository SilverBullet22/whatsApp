

import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import { ChevronDown, Globe } from "lucide-react-native";
import { Colors } from "../constants/colors";
import { router } from "expo-router";

export default function StartScreen({navigation}) {
    const handelCreateAcount = ()=>{
        navigation.navigate("createAccount")
    }
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* الصورة العلوية */}
      <Image
        source={require("../assets/startImage.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* النص */}
      <Text style={styles.title}>Welcome to WhatsApp</Text>
      <Text style={styles.subtitle}>
        Read our <Text style={styles.link}>Privacy Policy</Text>. Tap "Agree and
        continue" to accept the <Text style={styles.link}>Terms of Service</Text>.
      </Text>

      {/* زر */}
      <TouchableOpacity style={styles.button} onPress={handelCreateAcount}>
        <Text style={styles.buttonText}>Agree and continue</Text>
      </TouchableOpacity>

      {/* اللغة */}
      <TouchableOpacity style={styles.langBox}>
        <Globe size={20} color={Colors.primary} />
        <Text style={styles.langText}>English</Text>
        <ChevronDown size={20} color={Colors.primary} />
      </TouchableOpacity>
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