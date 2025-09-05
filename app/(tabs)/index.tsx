import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.content}>Me</Text>
      <Text style={styles.content}>Me</Text>

    </View>
  );
}


export const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection:"row",
        justifyContent: "center",
        alignItems: "center",
    },
    content: {
        backgroundColor: "blue",
        color: "white"
    }
})