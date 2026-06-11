// src/navigation/DrawerNavigator.js
import React from 'react';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';

// Importando a biblioteca de Ícones!
import { Ionicons } from '@expo/vector-icons';

// Importações do Firebase para fazer o logout
import { auth } from '../../firebaseConfig';
import { signOut } from 'firebase/auth';

// Importando as Telas
import DashboardScreen from '../screens/DashboardScreen';
import JogosScreen from '../screens/JogosScreen'; 
import PerfilScreen from '../screens/PerfilScreen';
import MinhasMemoriasScreen from '../screens/MinhasMemoriasScreen'; 

const Drawer = createDrawerNavigator();

// Criando um menu customizado para poder adicionar o botão vermelho de Sair com ícone
function CustomDrawerContent(props) {
  const lidarComLogout = async () => {
    try {
      await signOut(auth); // Desloga do Firebase
      props.navigation.replace('Login'); // Volta pra tela inicial
    } catch (error) {
      console.error("Erro ao sair", error);
    }
  };

  return (
    <DrawerContentScrollView {...props}>
      {/* Aqui vão as telas normais do Drawer */}
      <DrawerItemList {...props} />
      
      {/* Botão extra de Sair (Requisito 7) agora com ícone vermelho */}
      <DrawerItem 
        label="Sair do Museu" 
        onPress={lidarComLogout} 
        labelStyle={{ color: '#d9534f', fontWeight: 'bold' }} 
        icon={({ size }) => (
          <Ionicons name="log-out-outline" size={size} color="#d9534f" />
        )}
      />
    </DrawerContentScrollView>
  );
}

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />} // Usando o menu customizado
      screenOptions={{
        headerStyle: { backgroundColor: '#001A57' },
        headerTintColor: '#fff',
        drawerStyle: { backgroundColor: '#fff', width: 260 },
        drawerActiveTintColor: '#0033A0',
        drawerInactiveTintColor: '#555',
      }}
    >
      <Drawer.Screen 
        name="Dashboard" 
        component={DashboardScreen} 
        options={{ 
          title: 'História Celeste',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="trophy-outline" size={size} color={color} />
          )
        }} 
      />
      
      <Drawer.Screen 
        name="Jogos" 
        component={JogosScreen} 
        options={{ 
          title: 'Jogos Históricos',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="football-outline" size={size} color={color} />
          )
        }} 
      />
      
      <Drawer.Screen 
        name="Perfil" 
        component={PerfilScreen} 
        options={{ 
          title: 'Registrar Memória',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="create-outline" size={size} color={color} />
          )
        }} 
      />
      
      <Drawer.Screen 
        name="MinhasMemorias" 
        component={MinhasMemoriasScreen} 
        options={{ 
          title: 'Histórico na Nuvem',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="cloud-done-outline" size={size} color={color} />
          )
        }} 
      />
    </Drawer.Navigator>
  );
}