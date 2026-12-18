import { SectionList, Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
 
const SECTIONS = [
  {
    title: "À faire",
    data: [
      { id: "1", name: "Préparer le cours" },
      { id: "2", name: "Corriger les TP" },
    ],
  },
  {
    title: "Terminées",
    data: [
      { id: "3", name: "Envoyer le CV" },
      { id: "4", name: "Mettre à jour le guide" },
    ],
  },
    {
    title: "Commentaires",
    data: [
      { id: "5", name: "Commentaire 1" },
      { id: "6", name: "Commentaire 2" },
    ],
  },
    {
    title: "En cours",
    data: [
      { id: "7", name: "Tâche 1" },
      { id: "8", name: "Tâche 2" },
    ],
  },
      {
    title: "FIN COMMENTAIRES",
    data: [
      // CORRECTION : id uniques (7 et 8 étaient déjà utilisés plus haut)
      { id: "9", name: "Tâche 3" },
      { id: "10", name: "Tâche 4" },
    ],
  },
]
 
 
 
export default function Exemple() {
  return (
    <SafeAreaView style={styles.safe}>
      <SectionList
        sections={SECTIONS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item.name}</Text>
        )}
        renderSectionHeader={({ section }) => (
          <Text style={styles.entete}>{section.title}</Text>
        )}
      />
    </SafeAreaView>
  );
}
 
// Même palette minimaliste que styles.js
const styles = StyleSheet.create({
  // Fond de l'écran
  safe: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 24,
  },
  // Titre de section : petit, gris, majuscules espacées
  entete: {
    fontSize: 13,
    fontWeight: "600",
    color: "#737373",
    textTransform: "uppercase",
    letterSpacing: 1,
    backgroundColor: "#FAFAFA",  // même couleur que le fond (l'en-tête reste collé en haut au défilement)
    paddingTop: 24,
    paddingBottom: 8,
  },
  // Chaque tâche : carte blanche avec bordure fine
  item: {
    fontSize: 16,
    fontWeight: "500",
    color: "#0A0A0A",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EAEAEA",
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 8,
    overflow: "hidden",   // pour que borderRadius marche sur un Text (iOS)
  },
});