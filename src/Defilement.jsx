// React : nécessaire pour écrire du JSX
import React from 'react';
// ScrollView = zone qu'on peut faire défiler, Text = afficher du texte
import { ScrollView, Text } from 'react-native';
// CORRECTION : SafeAreaView vient de react-native-safe-area-context
// (celui de react-native est obsolète et ne marche pas sur Android)
import { SafeAreaView } from 'react-native-safe-area-context';
// Import des styles depuis src/styles.js
import styles from './styles';

// Composant qui affiche une liste qu'on peut faire défiler
// CORRECTION : le nom d'un composant commence par une majuscule (Exemple2, pas exemple2)
export default function Exemple2() {
    return (
        // CORRECTION : <SafeAreaView> avec majuscules (avant : <safeAreaView>, qui n'existe pas)
        <SafeAreaView style={styles.safe}>
            {/* CORRECTION : <ScrollView> avec majuscules (avant : <scrollView>) */}
            {/* ScrollView : si le contenu dépasse l'écran, on peut le faire défiler */}
            <ScrollView style={styles.zone}>
                {/* Array.from({ length: 5 }) crée un tableau de 5 cases */}
                {/* pour chaque case, on affiche un <Text> */}
                {Array.from({ length: 30 }, (_, index) => {
                    return (
                        // CORRECTION : <Text> avec majuscule (avant : <text>)
                        // key : identifiant unique obligatoire dans une liste
                        <Text key={index} style={styles.ligneTexte}>
                            {/* index commence à 0, donc +1 pour afficher 1, 2, 3... */}
                            Element {index + 1}
                        </Text>
                    );
                })}
            </ScrollView>
        </SafeAreaView>
    );
}
