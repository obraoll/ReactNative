import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import TabNavigator from './TabNavigator';
import { ProfilScreen } from '../screens/ProfilScreen';
import Composant from '../src/composant';
import Exemple2 from '../src/Defilement';
import MyFlat from '../src/FlatList';
import Exemple from '../src/Sectionlist';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Menu Principal">
      <Drawer.Screen
        name="Menu Principal"
        component={TabNavigator}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Profil"
        component={ProfilScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Composants"
        component={Composant}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="image-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Défilement"
        component={Exemple2}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="reorder-four-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="FlatList"
        component={MyFlat}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="list-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Tâches"
        component={Exemple}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="checkbox-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
