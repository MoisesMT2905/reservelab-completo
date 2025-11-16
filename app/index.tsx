import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>RESERVELAB</Text>
            <Text style={styles.subtitle}>Sistema de Reserva de Laboratorios</Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.push('/LabSelection')}
            >
                <Text style={styles.buttonText}>INICIAR RESERVA</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.button, styles.secondaryButton]}
                onPress={() => alert('Próximamente: Mis Reservas')}
            >
                <Text style={styles.buttonText}>MIS RESERVAS</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1E3A8A',
        padding: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        color: 'white',
        marginBottom: 50,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#3B82F6',
        padding: 15,
        borderRadius: 10,
        width: '80%',
        alignItems: 'center',
        marginVertical: 10,
    },
    secondaryButton: {
        backgroundColor: '#64748B',
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});