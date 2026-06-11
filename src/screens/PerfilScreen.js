// src/screens/PerfilScreen.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Switch, Button, ScrollView, ActivityIndicator } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';

// Importações do Firebase Firestore
import { db } from '../../firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';

export default function PerfilScreen() {
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [input3, setInput3] = useState('');
  const [input4, setInput4] = useState('');
  
  const [pickerCategoria, setPickerCategoria] = useState('Título');
  const [pickerDecada, setPickerDecada] = useState('Anos 2000');
  
  const [sliderEmocao, setSliderEmocao] = useState(10);
  const [sliderJogos, setSliderJogos] = useState(50);
  
  const [switchSocio, setSwitchSocio] = useState(true);
  const [switchAoVivo, setSwitchAoVivo] = useState(true);
  
  const [mensagemSucesso, setMensagemSucesso] = useState('');
  const [mensagemErro, setMensagemErro] = useState('');
  const [loading, setLoading] = useState(false); // REQUISITO 3: Estado de carregamento

  const enviarMemoria = async () => {
    // Validação simples para não enviar vazio
    if (!input1 || !input2) {
      setMensagemErro('Por favor, preencha pelo menos o seu nome e seu ídolo!');
      return;
    }

    setLoading(true);
    setMensagemErro('');
    setMensagemSucesso('');

    try {
      // Conectando com a coleção "memorias" no Firestore
      await addDoc(collection(db, "memorias"), {
        nome: input1,
        idolo: input2,
        jogo_inesquecivel: input3,
        localizacao: input4,
        categoria: pickerCategoria,
        decada: pickerDecada,
        nivel_emocao: Math.round(sliderEmocao),
        jogos_mineirao: Math.round(sliderJogos),
        is_socio: switchSocio,
        assistiu_ao_vivo: switchAoVivo,
        data_registro: new Date().toISOString() // Salva a data exata do envio
      });

      setMensagemSucesso(`História eternizada no banco de dados, ${input1}!`);
      
      // Limpa os campos após enviar com sucesso
      setTimeout(() => {
        limparFormulario();
      }, 3000); // Espera 3 segundos e limpa a tela

    } catch (error) {
      console.error("Erro ao salvar:", error);
      setMensagemErro('Ocorreu um erro ao salvar sua memória na nuvem.');
    } finally {
      setLoading(false);
    }
  };

  const limparFormulario = () => {
    setInput1(''); setInput2(''); setInput3(''); setInput4('');
    setPickerCategoria('Título'); setPickerDecada('Anos 2000');
    setSliderEmocao(10); setSliderJogos(50);
    setSwitchSocio(true); setSwitchAoVivo(true);
    setMensagemErro('');
    // Não limpamos a mensagem de sucesso imediatamente para o usuário conseguir ler
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.formContainer}>
        <Text style={styles.formTitle}>Registre sua Memória Celeste</Text>
        
        {mensagemSucesso ? <Text style={styles.sucessoTexto}>{mensagemSucesso}</Text> : null}
        {mensagemErro ? <Text style={styles.erroTexto}>{mensagemErro}</Text> : null}
        
        <TextInput style={styles.input} placeholder="Seu Nome" value={input1} onChangeText={setInput1} />
        <TextInput style={styles.input} placeholder="Qual seu Ídolo Favorito?" value={input2} onChangeText={setInput2} />
        <TextInput style={styles.input} placeholder="Um Jogo Inesquecível" value={input3} onChangeText={setInput3} />
        <TextInput style={styles.input} placeholder="Sua Cidade e Estado (Ex: Brasília - DF)" value={input4} onChangeText={setInput4} />

        <Text style={styles.label}>Categoria da Memória:</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={pickerCategoria} onValueChange={setPickerCategoria}>
            <Picker.Item label="Título Histórico" value="Título" />
            <Picker.Item label="Partida Marcante" value="Partida" />
            <Picker.Item label="Atuação de Ídolo" value="Ídolo" />
          </Picker>
        </View>

        <Text style={styles.label}>Década do Ocorrido:</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={pickerDecada} onValueChange={setPickerDecada}>
            <Picker.Item label="Anos 60 (Era Tostão)" value="Anos 60" />
            <Picker.Item label="Anos 90 (Bi da Libertadores)" value="Anos 90" />
            <Picker.Item label="Anos 2000 (Tríplice Coroa)" value="Anos 2000" />
            <Picker.Item label="Anos 2010 (Era do Tetra)" value="Anos 2010" />
          </Picker>
        </View>

        <Text style={styles.label}>Nível de Emoção: {Math.round(sliderEmocao)}</Text>
        <Slider style={styles.slider} minimumValue={0} maximumValue={10} value={sliderEmocao} onValueChange={setSliderEmocao} minimumTrackTintColor="#0033A0" maximumTrackTintColor="#000000" />

        <Text style={styles.label}>Vezes que já foi ao Mineirão: {Math.round(sliderJogos)}</Text>
        <Slider style={styles.slider} minimumValue={0} maximumValue={100} value={sliderJogos} onValueChange={setSliderJogos} minimumTrackTintColor="#0033A0" maximumTrackTintColor="#000000" />

        <View style={styles.switchContainer}>
          <Text style={styles.label}>É Sócio 5 Estrelas?</Text>
          <Switch value={switchSocio} onValueChange={setSwitchSocio} trackColor={{ true: '#0033A0' }} />
        </View>
        <View style={styles.switchContainer}>
          <Text style={styles.label}>Assistiu a esse jogo ao vivo?</Text>
          <Switch value={switchAoVivo} onValueChange={setSwitchAoVivo} trackColor={{ true: '#0033A0' }} />
        </View>

        <View style={styles.botoesContainer}>
          {loading ? (
             <ActivityIndicator size="large" color="#0033A0" />
          ) : (
             <Button title="Enviar Memória para a Nuvem" color="#0033A0" onPress={enviarMemoria} />
          )}
          <View style={{ height: 10 }} />
          <Button title="Limpar Campos" color="#d9534f" onPress={limparFormulario} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  formContainer: { backgroundColor: '#fff', padding: 20, margin: 20, borderRadius: 10, elevation: 3 },
  formTitle: { fontSize: 20, fontWeight: 'bold', color: '#0033A0', marginBottom: 15, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 12, backgroundColor: '#fafafa', fontSize: 15 },
  label: { fontSize: 15, fontWeight: 'bold', color: '#0033A0', marginTop: 10, marginBottom: 5 },
  pickerContainer: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, marginBottom: 12, backgroundColor: '#fafafa' },
  slider: { width: '100%', height: 40 },
  switchContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 12, paddingHorizontal: 5 },
  botoesContainer: { marginTop: 20 },
  sucessoTexto: { color: 'green', fontWeight: 'bold', textAlign: 'center', marginBottom: 15, fontSize: 15 },
  erroTexto: { color: 'red', fontWeight: 'bold', textAlign: 'center', marginBottom: 15, fontSize: 15 }
});