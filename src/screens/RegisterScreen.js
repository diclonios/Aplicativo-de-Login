import { StatusBar } from 'expo-status-bar';
import { ImageBackground, View, Text, TextInput, Pressable, Alert } from 'react-native';
import { useState } from 'react';
import { styles } from '../styles';
import backgroundImage from '../../assets/background.png';

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Erro', 'As senhas não correspondem');
      return;
    }

    try {
      setLoading(true);
      // TODO: Integrar com Firebase Authentication
      console.log('Register attempt:', { email, password });
      await new Promise(resolve => setTimeout(resolve, 1000));
      Alert.alert('Sucesso', 'Conta criada com sucesso!');
      navigation.replace('Login');
    } catch (error) {
      Alert.alert('Erro', 'Falha ao criar conta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={backgroundImage}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <StatusBar style="auto" />

        <View style={styles.card}>
          <Text style={styles.formTitle}>Criar Conta</Text>

          <TextInput
            style={styles.formInput}
            placeholder="Email"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            editable={!loading}
          />

          <TextInput
            style={styles.formInput}
            placeholder="Senha"
            placeholderTextColor="#999"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
            editable={!loading}
          />

          <TextInput
            style={styles.formInput}
            placeholder="Confirmar Senha"
            placeholderTextColor="#999"
            secureTextEntry={true}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            editable={!loading}
          />

          <Pressable
            style={[styles.formButton, loading && styles.formButtonDisabled]}
            onPress={handleRegister}
            disabled={loading}
          >
            <Text style={styles.textButton}>
              {loading ? 'Criando conta...' : 'Registrar'}
            </Text>
          </Pressable>

          <View style={styles.subContainer}>
            <Pressable onPress={() => navigation.goBack()}>
              <Text style={styles.subTextButton}>Voltar para Login</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}
