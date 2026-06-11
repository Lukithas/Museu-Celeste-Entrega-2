// src/screens/JogosScreen.js
import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Alert } from 'react-native';

// Nossa lista fixa com os 6 jogos mais lendários da história Celeste
const jogosHistoricos = [
  { 
    id: '1', 
    competicao: 'Taça Brasil 1966 - Final', 
    placar: 'Cruzeiro 6 x 2 Santos', 
    data: '30/11/1966', 
    detalhes: 'A verdadeira aula de futebol no poderoso Santos de Pelé, no Mineirão. O jogo que mudou o eixo do futebol brasileiro.' 
  },
  { 
    id: '2', 
    competicao: 'Libertadores 1976 - Final', 
    placar: 'Cruzeiro 3 x 2 River Plate', 
    data: '30/07/1976', 
    detalhes: 'O inesquecível gol de falta de Joãozinho nos minutos finais em Santiago, que garantiu a primeira glória continental do clube.' 
  },
  { 
    id: '3', 
    competicao: 'Libertadores 1997 - Final', 
    placar: 'Cruzeiro 1 x 0 Sporting Cristal', 
    data: '13/08/1997', 
    detalhes: 'Mineirão lotado com mais de 95 mil torcedores e o chutaço de pé direito de Elivélton para o bicampeonato da América.' 
  },
  { 
    id: '4', 
    competicao: 'Brasileirão 2003', 
    placar: 'Cruzeiro 2 x 1 Paysandu', 
    data: '30/11/2003', 
    detalhes: 'O jogo do título! A consagração do timaço liderado por Alex, sacramentando a Tríplice Coroa e a soberania dos pontos corridos.' 
  },
  {
    id: '5',
    competicao: 'Brasileirão 2011 - O Jogo da Salvação',
    placar: 'Cruzeiro 6 x 1 Atlético-MG',
    data: '04/12/2011',
    detalhes: 'Na última rodada, o Cruzeiro precisava vencer para escapar do rebaixamento, enquanto o rival sonhava em rebaixá-lo. O resultado foi a maior goleada do clássico em décadas na Arena do Jacaré!'
  },
  { 
    id: '6', 
    competicao: 'Brasileirão 2014', 
    placar: 'Cruzeiro 2 x 1 Goiás', 
    data: '23/11/2014', 
    detalhes: 'No Mineirão debaixo de chuva, com gols de Ricardo Goulart e Everton Ribeiro, o cabuloso garantiu o Tetracampeonato.' 
  }
];

export default function JogosScreen() {

  const abrirDetalhesDoJogo = (jogo) => {
    Alert.alert(
      jogo.competicao,
      `Data: ${jogo.data}\nPlacar: ${jogo.placar}\n\n${jogo.detalhes}`,
      [{ text: "Fechar", style: "cancel" }]
    );
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => abrirDetalhesDoJogo(item)} activeOpacity={0.7}>
      <Text style={styles.campeonato}>{item.competicao}</Text>
      
      <View style={styles.placarContainer}>
        <Text style={styles.confrontoTexto}>{item.placar}</Text>
      </View>
      
      <Text style={styles.data}>Data: {item.data}</Text>
      <Text style={styles.toqueAqui}>Toque para mais detalhes</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Jogos Históricos</Text>
      <FlatList
        data={jogosHistoricos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', paddingTop: 20 },
  titulo: { fontSize: 22, fontWeight: 'bold', color: '#0033A0', textAlign: 'center', marginBottom: 15 },
  card: { backgroundColor: '#fff', marginHorizontal: 20, marginBottom: 15, borderRadius: 10, padding: 15, elevation: 3, alignItems: 'center' },
  campeonato: { fontSize: 12, color: '#666', textTransform: 'uppercase', marginBottom: 10, fontWeight: 'bold', textAlign: 'center' },
  placarContainer: { backgroundColor: '#f0f0f0', paddingHorizontal: 15, paddingVertical: 15, borderRadius: 8, marginBottom: 10, width: '100%', alignItems: 'center' },
  confrontoTexto: { fontSize: 20, fontWeight: 'bold', color: '#0033A0', textAlign: 'center' },
  data: { fontSize: 14, color: '#555', fontStyle: 'italic' },
  toqueAqui: { fontSize: 11, color: '#999', marginTop: 10, fontStyle: 'italic' }
});