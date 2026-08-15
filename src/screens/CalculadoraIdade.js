import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StatusBar, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import CampoTexto from '../components/CampoTexto';
import styles from '../styles/styles';
import { formatarData, obterResultado } from '../utils/idade';

export default function CalculadoraIdade() {
  const [nome, setNome] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState('');

  function calcular() {
    const resposta = obterResultado(nome, dataNascimento);
    if (resposta.erro) {
      setErro(resposta.erro);
      setResultado(null);
      return;
    }
    setErro('');
    setResultado(resposta);
  }

  function limpar() {
    setNome('');
    setDataNascimento('');
    setResultado(null);
    setErro('');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F8FF" />
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons name="account-clock" size={30} color="#FFFFFF" />
          </View>
          <Text style={styles.title}>Calculadora de Idade</Text>
          <Text style={styles.subtitle}>Descubra sua idade e classificação</Text>
        </View>
        <View style={styles.card}>
          <CampoTexto
            label="Nome completo"
            placeholder="Digite seu nome"
            value={nome}
            onChangeText={(texto) => {
              const nomeSemNumeros = texto.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s'-]/g, '');
              setNome(nomeSemNumeros);
              setErro('');
            }}
            autoCapitalize="words"
            keyboardType="default"
            inputMode="text"
            maxLength={60}
          />
          <CampoTexto label="Data de nascimento" placeholder="DD/MM/AAAA" value={dataNascimento} onChangeText={(texto) => { setDataNascimento(formatarData(texto)); setErro(''); }} keyboardType="numeric" maxLength={10} />
          {erro ? <Text style={styles.errorText}>{erro}</Text> : null}
          <Pressable style={styles.primaryButton} onPress={calcular}><Text style={styles.primaryButtonText}>Calcular idade</Text></Pressable>
          <Pressable style={styles.secondaryButton} onPress={limpar}><Text style={styles.secondaryButtonText}>Limpar dados</Text></Pressable>
        </View>
        {resultado && <View style={[styles.resultCard, { borderLeftColor: resultado.cor }]}>
          <Text style={styles.resultGreeting}>Olá, {resultado.nome}!</Text>
          <Text style={styles.resultAge}>Você tem {resultado.idade} anos.</Text>
          <View style={[styles.badge, { backgroundColor: resultado.cor }]}><Text style={styles.badgeText}>{resultado.classificacao}</Text></View>
        </View>}
        <Text style={styles.footer}>Jovem: até 19 | Adulto: 20 a 59 | Idoso: 60+</Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
