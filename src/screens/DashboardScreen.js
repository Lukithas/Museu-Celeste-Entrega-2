// src/screens/DashboardScreen.js
import React from 'react';
import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity, ImageBackground } from 'react-native';

const imagemFundoEstrelado = { uri: 'https://www.transparenttextures.com/patterns/stardust.png' };

const historiaCruzeiro = [
  { id: '1', titulo: 'O Gênio Tostão', imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw1G5thZj74E0NSqxbpFs8tdkgjAyyRR3KDA&s', descricao: 'Um dos maiores gênios do futebol brasileiro, Tostão é o grande ídolo incontestável da história do Cruzeiro. Com sua visão de jogo formidável e inteligência rara, ele foi o maestro da equipe que conquistou o Brasil em 1966, imortalizando a camisa celeste para sempre e se consagrando mundialmente.' },
  { id: '2', titulo: 'Libertadores de 1997', imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTACHgDR-jHv7WrdKeLyJBwxP5cKzEaql7Acw&s', descricao: 'Com o Mineirão superlotado pulsando em uma só voz, o Cruzeiro alcançou a glória máxima da América pela segunda vez em sua história. O gol histórico e chorado de Elivélton no final da partida contra o Sporting Cristal fez a nação azul explodir em uma das maiores festas já vistas.' },
  { id: '3', titulo: 'A Tríplice Coroa (2003)', imagem: 'https://cdn.resfu.com/scripts/tmp_images/goal_cruzeiro-2003_nq8031o3iiz01kvhbuld0qklu.jpg?size=1200x&lossy=1', descricao: 'O ano mágico de dois mil e três ficou eternizado na memória e no coração de cada cruzeirense. Liderados pelo craque Alex e sob a batuta de Vanderlei Luxemburgo, o Cruzeiro conquistou o Campeonato Mineiro, a Copa do Brasil e o Brasileirão, uma façanha inédita no futebol do país.' },
  { id: '4', titulo: 'O Príncipe Dirceu Lopes', imagem: 'https://s2-ge.glbimg.com/NTJdfPzdmpabBaY06ql9RVe2OSU=/0x0:980x580/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_bc8228b6673f488aa253bbcb03c80ec5/internal_photos/bs/2018/J/x/ZWNlR0RbmQeBD6yfTD8w/whatsapp-image-2018-12-13-at-14.05.59-1-.jpeg', descricao: 'Conhecido carinhosamente como o Príncipe, Dirceu Lopes desfilava pelos gramados com a eterna camisa dez do Cruzeiro. Sua parceria antológica com Tostão rendeu títulos inesquecíveis e colocou o clube mineiro no mapa do futebol mundial, encantando diversas gerações com dribles desconcertantes, dinamismo e gols verdadeiramente espetaculares.' },
  { id: '5', titulo: 'Tetracampeonato (2014)', imagem: 'https://www.sonoticias.com.br/wp-content/uploads/2018/01/jxeolegdoranjzewubsrl8bmt9c2tiwuxqttlwt03xwaymgc.jpg', descricao: 'Consolidando um domínio absoluto e inquestionável no cenário nacional, o esquadrão de dois mil e quatorze deu um verdadeiro show de bola. Comandados por Everton Ribeiro e Ricardo Goulart, o Cruzeiro garantiu o tetracampeonato brasileiro de forma brilhante, encantando o país com um futebol altamente ofensivo, letal e envolvente.' }
];

export default function DashboardScreen({ navigation }) {
  
  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => navigation.navigate('Detalhes', { item })}
    >
      <Image source={{ uri: item.imagem }} style={styles.cardImagem} />
      <Text style={styles.cardTitulo}>{item.titulo}</Text>
      <Text style={styles.cliqueAqui}>Toque para relembrar a história</Text>
    </TouchableOpacity>
  );

  return (
    <ImageBackground source={imagemFundoEstrelado} style={styles.backgroundImage} resizeMode="repeat">
      <View style={styles.container}>
        <FlatList
          data={historiaCruzeiro}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: { flex: 1, width: '100%', height: '100%', backgroundColor: '#001A57' },
  container: { flex: 1, backgroundColor: 'transparent', paddingTop: 15 },
  card: { backgroundColor: '#fff', marginHorizontal: 20, marginBottom: 15, borderRadius: 10, overflow: 'hidden', elevation: 4 },
  cardImagem: { width: '100%', height: 130 },
  cardTitulo: { fontSize: 18, fontWeight: 'bold', padding: 10, color: '#0033A0' },
  cliqueAqui: { fontSize: 12, color: '#555', paddingHorizontal: 10, paddingBottom: 10, fontStyle: 'italic' }
});