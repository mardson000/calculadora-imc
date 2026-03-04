import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  ScrollView
} from 'react-native';

export default function Home() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [resultado, setResultado] = useState(null);
  const [classificacao, setClassificacao] = useState('');
  const [mensagem, setMensagem] = useState('');

  function calcularIMC() {
    Keyboard.dismiss(); // Fecha o teclado ao calcular

    if (!peso || !altura) {
      Alert.alert('Erro', 'Preencha todos os campos.');
      return;
    }

    const pesoNum = parseFloat(peso.replace(',', '.'));
    let alturaNum = parseFloat(altura.replace(',', '.'));

    if (isNaN(pesoNum) || isNaN(alturaNum) || pesoNum <= 0 || alturaNum <= 0) {
      Alert.alert('Erro', 'Digite valores válidos e positivos.');
      return;
    }

    if (alturaNum > 3) alturaNum = alturaNum / 100;

    const imc = pesoNum / (alturaNum * alturaNum);
    setResultado(imc.toFixed(2));
    classificarIMC(imc);
  }

  function classificarIMC(imc) {
    if (imc < 18.5) {
      setClassificacao('Abaixo do peso');
      setMensagem('Atenção: você está abaixo do peso ideal.');
    } else if (imc < 25) {
      setClassificacao('Peso normal');
      setMensagem('Parabéns! Você está com peso adequado.');
    } else if (imc < 30) {
      setClassificacao('Sobrepeso');
      setMensagem('Cuidado! Você está acima do peso ideal.');
    } else if (imc < 35) {
      setClassificacao('Obesidade Grau I');
      setMensagem('Atenção: obesidade grau I.');
    } else if (imc < 40) {
      setClassificacao('Obesidade Grau II');
      setMensagem('Atenção: obesidade grau II.');
    } else {
      setClassificacao('Obesidade Grau III');
      setMensagem('Risco elevado à saúde. Procure ajuda médica.');
    }
  }

  function limparCampos() {
    Keyboard.dismiss(); // Fecha o teclado ao limpar
    setPeso('');
    setAltura('');
    setResultado(null);
    setClassificacao('');
    setMensagem('');
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}>
        <Text style={styles.titulo}>Calculadora de IMC</Text>

        {/* Campo Peso */}
        <Text style={styles.label}>Peso (kg)</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu peso"
          keyboardType="numeric"
          value={peso}
          onChangeText={setPeso}
        />

        {/* Campo Altura */}
        <Text style={styles.label}>Altura (m ou cm)</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua altura"
          keyboardType="numeric"
          value={altura}
          onChangeText={setAltura}
        />

        <TouchableOpacity style={styles.botao} onPress={calcularIMC}>
          <Text style={styles.textoBotao}>Calcular IMC</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoLimpar} onPress={limparCampos}>
          <Text style={styles.textoBotao}>Limpar</Text>
        </TouchableOpacity>

        {resultado !== null && (
          <View style={styles.card}>
            <Text style={styles.resultado}>IMC: {resultado}</Text>
            <Text style={styles.classificacao}>{classificacao}</Text>
            <Text style={styles.mensagem}>{mensagem}</Text>

            {/* Mostrando os valores digitados */}
            <Text style={styles.valorCampo}>Peso: {peso} kg</Text>
            <Text style={styles.valorCampo}>
              Altura: {altura} {parseFloat(altura.replace(',', '.')) > 3 ? 'cm' : 'm'}
            </Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  titulo: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 30 },
  label: { fontSize: 16, marginBottom: 5, fontWeight: 'bold', color: '#333' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: '#ccc' },
  botao: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 8, marginBottom: 10, alignItems: 'center' },
  botaoLimpar: { backgroundColor: '#f44336', padding: 15, borderRadius: 8, marginBottom: 20, alignItems: 'center' },
  textoBotao: { color: '#fff', fontWeight: 'bold' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 10, alignItems: 'center', elevation: 3 },
  resultado: { fontSize: 22, fontWeight: 'bold' },
  classificacao: { fontSize: 18, marginTop: 10 },
  mensagem: { marginTop: 10, textAlign: 'center', color: '#555' },
  valorCampo: { fontSize: 16, marginTop: 5, color: '#333' },
});