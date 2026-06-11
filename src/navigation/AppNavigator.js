import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Importação das telas de fluxo (Stack)
import LoginScreen from '../screens/LoginScreen';
import DetalhesScreen from '../screens/DetalhesScreen';

// Importando o nosso arquivo do Drawer!
import DrawerNavigator from './DrawerNavigator';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* 1. Tela inicial do app */}
      <Stack.Screen name="Login" component={LoginScreen} />
      
      {/* 2. Após logar, chama o arquivo do Drawer (Dashboard e Perfil) */}
      <Stack.Screen name="Home" component={DrawerNavigator} />
      
      {/* 3. Tela de detalhes que aparece por cima de tudo ao clicar num card */}
      <Stack.Screen 
        name="Detalhes" 
        component={DetalhesScreen} 
        options={{ headerShown: true, headerStyle: { backgroundColor: '#001A57' }, headerTintColor: '#fff' }} 
      />
    </Stack.Navigator>
  );
}