import { StatusBar } from 'expo-status-bar';
import { Pressable, Text, TextInput, View, ImageBackground, Alert } from 'react-native';
import { useState } from 'react';
import { styles } from '../styles';
import backgroundImage from '../../assets/background.png';

export default function LoginScreen({ navigation }) {
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!user.trim() || !password.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    try {
      setLoading(true);
      // TODO: Integrar com Firebase Authentication
      // Por enquanto, apenas navega para Home
      console.log('Login attempt:', { user, password });
      
      // Simulando delay de login
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navegar para tela Home
      navigation.replace('Home', { userName: user });
    } catch (error) {
      Alert.alert('Erro', 'Falha ao fazer login');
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
          <Text style={styles.formTitle}>Login no Sistema</Text>
          
          <TextInput 
            style={styles.formInput}
            placeholder="Usuário"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            value={user}
            onChangeText={setUser}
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

          <Pressable 
            style={[styles.formButton, loading && styles.formButtonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.textButton}>
              {loading ? 'Autenticando...' : 'Login'}
            </Text>
          </Pressable>

          <View style={styles.subContainer}>
            <Pressable onPress={() => navigation.navigate('ResetPassword')}>
              <Text style={styles.subTextButton}>Esqueci minha senha</Text>
            </Pressable>

            <Pressable onPress={() => navigation.navigate('Register')}>
              <Text style={styles.subTextButton}>Novo Usuário</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}
