import { ImageBackground, View, Text, TextInput, Pressable, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { styles } from '../styles';
import backgroundImage from '../../assets/background.png';

export default function ResetPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async () => {
    if (!email.trim()) {
      Alert.alert('Erro', 'Por favor, insira seu email');
      return;
    }

    try {
      setLoading(true);
      // TODO: Integrar com Firebase Authentication
      console.log('Reset password attempt:', { email });
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert('Sucesso', 'Email de recuperação será enviado');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Erro', 'Falha ao resetar senha');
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
        <Text style={styles.formTitle}>Recuperar Senha</Text>
        
        <Text style={{ fontSize: 14, color: '#666', marginBottom: 20, textAlign: 'center' }}>
          Digite seu email para receber instruções de recuperação
        </Text>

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

        <Pressable 
          style={[styles.formButton, loading && styles.formButtonDisabled]}
          onPress={handleResetPassword}
          disabled={loading}
        >
          <Text style={styles.textButton}>
            {loading ? 'Enviando...' : 'Enviar'}
          </Text>
        </Pressable>

        <Pressable onPress={() => navigation.goBack()}>
          <Text style={[styles.subTextButton, { textAlign: 'center', marginTop: 15 }]}>
            Voltar para Login
          </Text>
        </Pressable>
        </View>
      </View>
    </ImageBackground>
  );
}
