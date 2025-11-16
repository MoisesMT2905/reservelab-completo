import React from 'react';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function LoginSelectionScreen() {
  const router = useRouter();

  const handleSelect = (userType: string) => {
    console.log('Seleccionado:', userType);
    // Aquí podrías disparar tu mockAuth/context si lo necesitas
    // Ejemplo: authContext.loginAs(userType)
    // Navegar a la pantalla principal o al flujo que corresponda
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ReserveLAB</Text>
      <Text style={styles.subtitle}>Selecciona tu usuario:</Text>

      <TouchableOpacity style={[styles.card, styles.primary]} onPress={() => handleSelect('admin')}>
        <Text style={styles.cardTitle}>👑 Administrador</Text>
        <Text style={styles.cardSubtitle}>admin@reservelab.com</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.card, styles.secondary]} onPress={() => handleSelect('student-example')}>
        <Text style={styles.cardTitle}>🎓 Estudiante Ejemplo</Text>
        <Text style={styles.cardSubtitle}>student@reservelab.com</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.card, styles.secondary]} onPress={() => handleSelect('moises')}>
        <Text style={styles.cardTitle}>👤 Moises Mamani</Text>
        <Text style={styles.cardSubtitle}>moises@reservelab.com</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 20,
  },
  card: {
    width: '100%',
    padding: 18,
    borderRadius: 12,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  primary: {
    backgroundColor: '#1E40AF',
  },
  secondary: {
    backgroundColor: '#3B82F6',
  },
  cardTitle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  cardSubtitle: {
    color: 'white',
    marginTop: 6,
  },
});
