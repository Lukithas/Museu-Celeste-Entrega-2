// src/screens/LoginScreen.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ImageBackground, ActivityIndicator, Alert } from 'react-native';

// Importa a biblioteca de ícones
import { Ionicons } from '@expo/vector-icons'; 

// Importa a nova função sendPasswordResetEmail do Firebase
import { auth } from '../../firebaseConfig'; 
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';

const imagemFundoEstrelado = { uri: 'https://www.transparenttextures.com/patterns/stardust.png' };

export default function LoginScreen({ navigation }) {
  const [isLogin, setIsLogin] = useState(true); 
  const [mostrarSenha, setMostrarSenha] = useState(false); 

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  const lidarComLogin = async () => {
    if (email === '' || senha === '') {
      setErro('Por favor, preencha todos os campos para entrar.');
      return;
    }
    setLoading(true);
    setErro('');
    try {
      await signInWithEmailAndPassword(auth, email, senha);
      navigation.replace('Home');
    } catch (error) {
      setErro('E-mail ou senha incorretos.');
    } finally {
      setLoading(false);
    }
  };

  const lidarComCadastro = async () => {
    if (email === '' || senha === '') {
      setErro('Por favor, preencha todos os campos para criar a conta.');
      return;
    }
    setLoading(true);
    setErro('');
    try {
      await createUserWithEmailAndPassword(auth, email, senha);
      navigation.replace('Home');
    } catch (error) {
      if (error.code === 'auth/weak-password') {
        setErro('A senha deve ter pelo menos 6 caracteres.');
      } else if (error.code === 'auth/email-already-in-use') {
        setErro('Este e-mail já está cadastrado!');
      } else {
        setErro('Erro ao criar conta. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  // --- NOVA FUNÇÃO: RECUPERAR SENHA ---
  const lidarComRecuperacaoSenha = async () => {
    if (email === '') {
      setErro('Por favor, digite seu e-mail acima para recuperar a senha.');
      return;
    }

    setLoading(true);
    setErro('');

    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert(
        "E-mail enviado!", 
        "Enviamos um link para redefinir sua senha. Verifique sua caixa de entrada e o spam."
      );
    } catch (error) {
      // Verifica se o e-mail existe no banco
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-email') {
        setErro('E-mail não encontrado ou inválido.');
      } else {
        setErro('Erro ao tentar enviar o e-mail de recuperação.');
      }
    } finally {
      setLoading(false);
    }
  };

  const trocarModo = () => {
    setIsLogin(!isLogin);
    setErro('');
    setSenha('');
    setMostrarSenha(false); 
  };

  return (
    <ImageBackground source={imagemFundoEstrelado} style={styles.backgroundImage} resizeMode="repeat">
      <View style={styles.container}>
        <Text style={styles.titulo}>Nação Celeste</Text>
        <Text style={styles.subtitulo}>
          {isLogin ? 'Acesse o Museu do Maior de Minas' : 'Junte-se à maior torcida de Minas'}
        </Text>

        {erro ? <Text style={styles.textoErro}>{erro}</Text> : null}

        <TextInput 
          style={styles.input} 
          placeholder="E-mail" 
          placeholderTextColor="#aaa"
          value={email} 
          onChangeText={setEmail} 
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <View style={styles.senhaContainer}>
          <TextInput 
            style={styles.inputSenha} 
            placeholder="Senha" 
            placeholderTextColor="#aaa"
            value={senha} 
            onChangeText={setSenha} 
            secureTextEntry={!mostrarSenha} 
          />
          <TouchableOpacity style={styles.iconeOlho} onPress={() => setMostrarSenha(!mostrarSenha)}>
            <Ionicons name={mostrarSenha ? "eye-off" : "eye"} size={24} color="#aaa" />
          </TouchableOpacity>
        </View>

        {/* --- NOVO BOTÃO: ESQUECI MINHA SENHA --- */}
        {/* Ele só é renderizado na tela se a variável isLogin for verdadeira */}
        {isLogin && (
          <TouchableOpacity style={styles.botaoEsqueciSenha} onPress={lidarComRecuperacaoSenha}>
            <Text style={styles.textoEsqueciSenha}>Esqueci minha senha</Text>
          </TouchableOpacity>
        )}

        {loading ? (
          <ActivityIndicator size="large" color="#FFF" style={{ marginTop: 20 }} />
        ) : (
          <View>
            <TouchableOpacity style={styles.botaoLogin} onPress={isLogin ? lidarComLogin : lidarComCadastro}>
              <Text style={styles.botaoTexto}>{isLogin ? 'Entrar' : 'Cadastrar'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.botaoCadastro} onPress={trocarModo}>
              <Text style={styles.botaoCadastroTexto}>
                {isLogin ? 'Ainda não tem conta? Criar agora' : 'Já tem uma conta? Entrar'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: { flex: 1, width: '100%', height: '100%', backgroundColor: '#001A57' },
  container: { flex: 1, justifyContent: 'center', padding: 30 },
  titulo: { fontSize: 32, fontWeight: 'bold', color: '#FFF', textAlign: 'center', marginBottom: 5 },
  subtitulo: { fontSize: 16, color: '#DDD', textAlign: 'center', marginBottom: 30, fontStyle: 'italic' },
  input: { backgroundColor: '#fff', borderRadius: 8, padding: 15, marginBottom: 15, fontSize: 16, color: '#333' },
  
  senhaContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 8, marginBottom: 5 },
  inputSenha: { flex: 1, padding: 15, fontSize: 16, color: '#333' },
  iconeOlho: { padding: 15 },

  // Estilos do botão de Esqueci a Senha
  botaoEsqueciSenha: { alignSelf: 'flex-end', marginBottom: 15, paddingRight: 5 },
  textoEsqueciSenha: { color: '#bbb', fontSize: 14, textDecorationLine: 'underline' },

  botaoLogin: { backgroundColor: '#0033A0', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  botaoTexto: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  botaoCadastro: { marginTop: 20, alignItems: 'center' },
  botaoCadastroTexto: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  textoErro: { color: '#ff4d4d', textAlign: 'center', marginBottom: 15, fontWeight: 'bold', backgroundColor: 'rgba(255,255,255,0.1)', padding: 10, borderRadius: 5 }
});