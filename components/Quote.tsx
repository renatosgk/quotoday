import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
interface QuoteProps {
  text: string;
}

const Quote = ({text}: QuoteProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.quoteText}>{text}</Text>
      <Ionicons name="bookmark-outline" size={24}></Ionicons>
    </View>
  );
};

export default Quote;
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#D9D9D9",
    padding: 20,
    borderRadius: 25,
    marginVertical: 20,
  },
  quoteText: {
    fontSize: 16,
    marginVertical: 80,
  },
});
