import { View, Image, StyleSheet } from "react-native";
import React from "react";

function Header() {
  return (
    <View style={styles.container}>
      <Image source={require("../assets/Logo (1).png")}></Image>
    </View>
  );
}

export default Header;

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
  },
});
