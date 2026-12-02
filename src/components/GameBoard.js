import { View } from "react-native";
import styles from "../styles/GameBoard.styles.js";
import BoardRow from "./BoardRow.js";

export default function GameBoard() {
    const cells = Array(9).fill(null);

     return (
    <View style={styles.board}>
      <BoardRow />
      <BoardRow />
      <BoardRow />
    </View>
  );
}
