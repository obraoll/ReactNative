import {Text,FlatList} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";
 
const DONNEES = Array.from({ length: 100 }, (_, i) => ({ id: String(i), titre: `Éléments ${i + 1}` }));
 
export default function MyFlat() {
 
    return (
  <SafeAreaView style={styles.safe}>
<FlatList
  data={DONNEES}
  keyExtractor={(i) => i.id}
  renderItem={({ item }) => {
   
    return <Text style={styles.ligneTexte}>{item.titre}</Text>;
}}
  style={styles.zone}
/>
  </SafeAreaView>
 
    );
 
}