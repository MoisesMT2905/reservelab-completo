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
                onPress={() => router.push('/MyReservations')}
            >
                <Text style={styles.buttonText}>MIS RESERVAS</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.button, styles.debugButton]}
                onPress={() => router.push('/DebugScreen')}
            >
                <Text style={styles.buttonText}>🔧 MODO DEBUG</Text>
            </TouchableOpacity>

            <View style={styles.statusBar}>
                <Text style={styles.statusText}>Estado: ✅ Datos Locales</Text>
                <Text style={styles.statusText}>Firebase: ❌ No configurado</Text>
            </View>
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
    debugButton: {
        backgroundColor: '#F59E0B',
        marginTop: 30,
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    statusBar: {
        position: 'absolute',
        bottom: 20,
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 10,
        borderRadius: 5,
    },
    statusText: {
        color: 'white',
        fontSize: 12,
        textAlign: 'center',
    },
});