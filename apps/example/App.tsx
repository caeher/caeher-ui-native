import { PACKAGE_NAME } from "@caeher/ui-native";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Caeher UI Native</Text>
      <Text style={styles.package}>{PACKAGE_NAME}</Text>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#09090b",
  },
  title: {
    color: "#fafafa",
    fontSize: 20,
    fontWeight: "600",
  },
  package: {
    color: "#a1a1aa",
    fontSize: 12,
    marginTop: 8,
    fontFamily: "monospace",
  },
});