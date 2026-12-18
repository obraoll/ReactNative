import { StyleSheet } from "react-native";

// Palette minimaliste : on utilise peu de couleurs, toujours les mêmes
const couleurs = {
  fond: "#FAFAFA",        // fond de l'écran (blanc cassé)
  surface: "#FFFFFF",     // fond des cartes et des champs
  texte: "#0A0A0A",       // texte principal (presque noir)
  texteDoux: "#737373",   // texte secondaire (gris)
  bordure: "#EAEAEA",     // bordures très légères
  accent: "#0A0A0A",      // couleur du bouton (noir)
};

const styles = StyleSheet.create({
  // Fond de tout l'écran
  safe: {
    flex: 1,
    backgroundColor: couleurs.fond,
  },
  // Conteneur principal : marges généreuses = look aéré
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    gap: 16,   // espace régulier entre tous les éléments
  },
  // Grand titre, gras et serré
  titre: {
    fontSize: 32,
    fontWeight: "800",
    color: couleurs.texte,
    letterSpacing: -0.5,   // lettres légèrement rapprochées (style moderne)
  },
  // Champ de saisie : fond blanc, bordure fine
  champ: {
    backgroundColor: couleurs.surface,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    color: couleurs.texte,
    minHeight: 100,             // assez haut pour plusieurs lignes
    textAlignVertical: "top",   // texte en haut du champ (Android)
  },
  // Petit texte gris discret
  saisie: {
    fontSize: 13,
    color: couleurs.texteDoux,
    textTransform: "uppercase",  // en majuscules
    letterSpacing: 1,            // lettres espacées
  },
  // Bouton noir plein, sans ombre (minimaliste)
  bouton: {
    backgroundColor: couleurs.accent,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  // Bouton appuyé : simplement un peu plus clair
  boutonPresse: {
    opacity: 0.7,
  },
  // Texte du bouton
  boutonTexte: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  // Ligne des deux logos
  ligneImages: {
    flexDirection: "row",   // images côte à côte
    alignItems: "center",
    gap: 12,                // espace entre les images
  },
  // Logos : carrés arrondis avec fond blanc
  logo: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: couleurs.surface,
  },
  // Bannière avec image de fond
  banniere: {
    height: 160,                 // hauteur obligatoire, sinon la bannière est invisible
    borderRadius: 20,            // grands coins arrondis
    overflow: "hidden",          // coupe l'image dans les coins arrondis
    justifyContent: "flex-end",  // place le titre en bas
    padding: 20,
    backgroundColor: couleurs.bordure,  // couleur affichée pendant le chargement de l'image
  },
  // Titre sur l'image de la bannière
  titreBanniere: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.3,
    textShadowColor: "rgba(0, 0, 0, 0.4)",   // ombre légère pour rester lisible
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  // Ligne texte + switch, présentée comme une carte
  ligneSwitch: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",  // texte à gauche, switch à droite
    backgroundColor: couleurs.surface,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  // Texte "Afficher le champ :"
  libelleSwitch: {
    fontSize: 16,
    fontWeight: "500",
    color: couleurs.texte,
  },
  // Zone qui défile (Defilement.jsx)
  zone: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  // Chaque ligne "Element X" : carte blanche avec bordure fine
  ligneTexte: {
    fontSize: 16,
    fontWeight: "500",
    color: couleurs.texte,
    backgroundColor: couleurs.surface,
    borderWidth: 1,
    borderColor: couleurs.bordure,
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 10,
    overflow: "hidden",   // nécessaire pour que borderRadius marche sur un Text (iOS)
  },
});

export default styles;
