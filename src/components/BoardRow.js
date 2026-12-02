import { View } from "react-native";

import styles from "../styles/BoardRow.styles";
import BoardCell from "./BoardCell";

export default function BoardRow() {
  return (
    <View style={styles.row}>
      <BoardCell />
      <BoardCell />
      <BoardCell />
    </View>
  );
}