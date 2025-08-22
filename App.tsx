import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Quote from "./components/Quote";

export default function App() {
  const thougth =
    "The best way to spread Christmas cheer is singing loud for all to hear.";
  const verse =
    "“Those who are wise will shine like the brightness of the heavens, and those who lead many to righteousness, like the stars for ever and ever.”";
  return (
    <View style={styles.container}>
      <Header></Header>
      <View style={styles.body}>
        <Quote text={thougth}></Quote>
        <Quote text={verse}></Quote>
        <Text>Open up App.tsx to start working on your app!</Text>
      </View>
      <Footer></Footer>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  body: {
    flex: 1,
  },
});
