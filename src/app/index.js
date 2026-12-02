import { View } from "react-native";

import GameBoard from "../components/GameBoard";
import styles from "../styles/index.styles";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <GameBoard />
    </View>
  );
}