// src/screens/DetalhesScreen.js
import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

export default function DetalhesScreen({ route }) {
  // Resgata os parâmetros enviados pela navegação da Dashboard
  const { item } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: item.imagem }} style={styles.modalImagem} />
      <Text style={styles.modalTitulo}>{item.titulo}</Text>
      <Text style={styles.modalDescricao}>{item.descricao}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  modalImagem: { width: '100%', height: 220, borderRadius: 10, marginBottom: 15 },
  modalTitulo: { fontSize: 24, fontWeight: 'bold', color: '#0033A0', marginBottom: 15, textAlign: 'center' },
  modalDescricao: { fontSize: 16, color: '#333', lineHeight: 26, textAlign: 'justify', paddingBottom: 30 }
});