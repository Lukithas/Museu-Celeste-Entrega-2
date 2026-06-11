// src/screens/MinhasMemoriasScreen.js
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';

// Importações do Firebase Firestore para recuperar os dados
import { db } from '../../firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';

export default function MinhasMemoriasScreen() {
  const [memorias, setMemorias] = useState([]);
  const [loading, setLoading] = useState(true); // Requisito 3: Loading
  const [error, setError] = useState('');

  // O useEffect roda automaticamente quando a tela é aberta
  useEffect(() => {
    const buscarMemorias = async () => {
      try {
        // Conecta na coleção "memorias" que criamos no passo anterior
        const querySnapshot = await getDocs(collection(db, "memorias"));
        
        // Transforma a resposta do Firebase em um array que a FlatList entende
        const listaMemorias = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        setMemorias(listaMemorias);
      } catch (err) {
        console.error("Erro ao buscar dados:", err);
        setError('Não foi possível carregar suas memórias do banco de dados.');
      } finally {
        setLoading(false);
      }
    };

    buscarMemorias();
  }, []); // O array vazio [] garante que isso rode apenas uma vez ao abrir a tela

  // Componente visual para quando está carregando
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0033A0" />
        <Text style={styles.loadingText}>Puxando memórias da nuvem...</Text>
      </View>
    );
  }

  // Componente visual para erros
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  // Se o banco estiver vazio
  if (memorias.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>Nenhuma memória registrada ainda.</Text>
        <Text style={styles.emptySub}>Vá em "Registrar Memória" para criar a primeira!</Text>
      </View>
    );
  }

  // Como cada card será desenhado na tela
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.categoriaBadge}>{item.categoria}</Text>
      <Text style={styles.titulo}>Autor: {item.nome}</Text>
      <Text style={styles.info}><Text style={styles.bold}>Ídolo:</Text> {item.idolo}</Text>
      <Text style={styles.info}><Text style={styles.bold}>Jogo:</Text> {item.jogo_inesquecivel}</Text>
      <Text style={styles.info}><Text style={styles.bold}>Década:</Text> {item.decada}</Text>
      <View style={styles.divider} />
      <Text style={styles.emocao}>Nível de Emoção: {item.nivel_emocao}/10</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={memorias}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingText: { marginTop: 10, color: '#0033A0', fontWeight: 'bold' },
  errorText: { color: 'red', fontSize: 16, fontWeight: 'bold', textAlign: 'center' },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#555', textAlign: 'center' },
  emptySub: { fontSize: 14, color: '#888', marginTop: 5, textAlign: 'center' },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, elevation: 3 },
  categoriaBadge: { alignSelf: 'flex-start', backgroundColor: '#0033A0', color: '#fff', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 15, fontSize: 12, fontWeight: 'bold', marginBottom: 10 },
  titulo: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  info: { fontSize: 15, color: '#444', marginBottom: 3 },
  bold: { fontWeight: 'bold', color: '#000' },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 10 },
  emocao: { fontSize: 14, fontStyle: 'italic', color: '#0033A0', textAlign: 'right' }
});