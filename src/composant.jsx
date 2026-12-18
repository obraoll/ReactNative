// Import des composants de base de React Native
// Pressable = bouton, Text = texte, TextInput = champ de saisie,
// View = conteneur (comme une <div>), Image = afficher une image
// StyleSheet = nécessaire pour StyleSheet.absoluteFill (image de la bannière)
// Switch = interrupteur on/off (CORRECTION : il n'était pas importé)
import { Pressable, Text, TextInput, View, Image, StyleSheet, Switch } from "react-native";
// SafeAreaView : évite que le contenu passe sous l'encoche / la barre du téléphone
import { SafeAreaView } from "react-native-safe-area-context";
// Import des styles depuis le fichier src/styles.js
import styles from "./styles";
// useState vient de React (pas de react-native) : sert à mémoriser une valeur qui change
import { useState } from "react";

// Déclaration du composant (export default = c'est lui qu'on importe dans App.jsx)
export default function Composant() {
  // État du switch :
  // visible = valeur actuelle (false au départ = champ caché)
  // setVisible = fonction pour changer la valeur (et réafficher l'écran)
  const [visible, setVisible] = useState(false);

  // Ce que le composant affiche à l'écran
  return (
    // Zone sécurisée qui prend tout l'écran
    <SafeAreaView style={styles.safe}>
      {/* Conteneur principal avec du padding */}
      <View style={styles.container}>
        {/* Titre de la page */}
        <Text style={styles.titre}>Bonjour INSTA TT</Text>

        {/* Ligne qui contient les deux images côte à côte */}
        <View style={styles.ligneImages}>
          {/* Image chargée depuis Internet (uri = adresse web) */}
          <Image
            source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
            style={styles.logo}
          />
          {/* Image locale chargée depuis le dossier assets avec require() */}
          <Image
            source={require('../assets/icon.png')}
            style={styles.logo}
          />
        </View>

        {/* Bannière : une image en fond avec un titre par-dessus */}
        <View style={styles.banniere}>
          {/* Image de fond : absoluteFill la fait remplir toute la bannière */}
          <Image
            source={{ uri: 'https://picsum.photos/600/200' }}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"   // remplit la zone en recadrant l'image si besoin
          />
          {/* Titre affiché au-dessus de l'image */}
          <Text style={styles.titreBanniere}>Mes tâches</Text>
        </View>

        {/* Champ de saisie du nom : affiché SEULEMENT si visible vaut true */}
        {/* {condition && (...)} = si la condition est vraie, on affiche le contenu */}
        {visible && (
          <TextInput
            placeholder="Saisir votres nom"   // texte gris affiché quand le champ est vide
            placeholderTextColor="#2e2d2e"    // couleur du placeholder
            keyboardType="default"            // clavier normal (lettres)
            autoCapitalize="none"             // pas de majuscule automatique
            multiline={true}                  // autorise plusieurs lignes
            numberOfLines={4}                 // hauteur de 4 lignes (Android)
            maxLength={100}                   // 100 caractères maximum
            style={styles.champ}              // style du champ
          />
        )}

        {/* Texte et switch sur la même ligne */}
        {/* CORRECTION : <View> avec une majuscule (avant : <view>, qui n'existe pas) */}
        <View style={styles.ligneSwitch}>
          {/* Libellé à gauche du switch */}
          <Text style={styles.libelleSwitch}>Afficher le champ :</Text>
          {/* Interrupteur : value = position actuelle, */}
          {/* onValueChange = appelé quand on le touche -> met à jour visible */}
          <Switch value={visible} onValueChange={setVisible} />
        </View>

        {/* Texte sous le champ */}
        <Text style={styles.saisie}>Saisie :</Text>

        {/* Bouton cliquable */}
        <Pressable
          onPress={() => console.log("Clic")}        // appui court
          onLongPress={() => console.log("Long")}    // appui long (~0,5 s)
          onPressIn={() => console.log("Début")}     // le doigt touche le bouton
          onPressOut={() => console.log("Fin")}      // le doigt quitte le bouton
          // Style dynamique : pressed vaut true pendant l'appui
          // -> on ajoute styles.boutonPresse seulement quand on appuie
          style={({ pressed }) => [
            styles.bouton,
            pressed && styles.boutonPresse,
          ]}
        >
          {/* Texte affiché dans le bouton */}
          <Text style={styles.boutonTexte}>Envoyer</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
