import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Quests from "../components/Quests";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <Quests />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 0,
    paddingVertical: 0,
    flex: 1,
    backgroundColor: "#fff",
  },
});
