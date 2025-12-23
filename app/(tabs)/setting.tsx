import useTheme from "@/hooks/useTheme";
import { StyleSheet, Text, View } from "react-native";
const SettingsScreen = () => {
  const { toggleDarkMode, colors } = useTheme();
  return (
    <View style={styles.container}>
      <Text style={styles.content}>Settings Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,

    justifyContent: "center",
    alignItems: "center",

    gap: 10,
  },
  content: {
    fontSize: 20,
  },
  link: {
    fontSize: 18,
    color: "blue",
    borderColor: "blue",
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
  },
});

export default SettingsScreen;
