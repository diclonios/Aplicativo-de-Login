import { ImageBackground, View, Text, Pressable } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { styles } from '../styles';
import backgroundImage from '../../assets/background.png';

export default function HomeScreen({ navigation, route }) {
  const userName = route?.params?.userName || 'Usuário';

  const handleLogout = () => {
    navigation.replace('Login');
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
          <Text style={styles.formTitle}>Bem-vindo!</Text>

          <Text style={[styles.formTitle, { fontSize: 18, fontWeight: 'normal', marginTop: 20 }]}>
            Olá, {userName}
          </Text>

          <View style={{ marginTop: 40 }}>
            <Text style={{ fontSize: 16, color: '#333', marginBottom: 20 }}>
              Você está autenticado no sistema.
            </Text>
          </View>

          <Pressable
            style={[styles.formButton, { marginTop: 'auto' }]}
            onPress={handleLogout}
          >
            <Text style={styles.textButton}>Logout</Text>
          </Pressable>
        </View>
      </View>
    </ImageBackground>
  );
}
