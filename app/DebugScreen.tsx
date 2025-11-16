import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { mockClearData, mockGetUserReservations } from '../src/data/mockData';

export default function DebugScreen() {
    const router = useRouter();

    const testAlerts = () => {
        Alert.alert('✅ Alerta Simple', 'Esta es una alerta de prueba');

        setTimeout(() => {
            Alert.alert('🎉 Alerta con Botones', 'Alerta con múltiples opciones', [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'OK', onPress: () => console.log('OK pressed') }
            ]);
        }, 1000);
    };

    const testMockData = async () => {
        try {
            const reservations = await mockGetUserReservations('test-student');
            Alert.alert(
                '📊 Datos Mock',
                `Reservas encontradas: ${reservations.length}`
            );
        } catch (error) {
            Alert.alert('❌ Error Mock', 'Error probando datos mock');
        }
    };

    const clearData = () => {
        mockClearData();
        Alert.alert('🗑️ Datos Limpiados', 'Todos los datos mock fueron reseteados');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>🔧 Pantalla de Debug</Text>

            <ScrollView style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={testAlerts}>
                    <Text style={styles.buttonText}>PROBAR ALERTAS</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.button} onPress={testMockData}>
                    <Text style={styles.buttonText}>PROBAR DATOS MOCK</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.button, styles.warningButton]} onPress={clearData}>
                    <Text style={styles.buttonText}>LIMPIAR DATOS MOCK</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.successButton]}
                    onPress={() => router.push('/')}
                >
                    <Text style={styles.buttonText}>VOLVER AL INICIO</Text>
                </TouchableOpacity>

                <View style={styles.infoBox}>
                    <Text style={styles.infoTitle}>Estado del Sistema:</Text>
                    <Text>• Firebase: ❌ No configurado</Text>
                    <Text>• Datos Mock: ✅ Activos</Text>
                    <Text>• Alertas: ✅ Funcionando</Text>
                    <Text>• Navegación: ✅ Funcionando</Text>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F8FAFC',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    buttonContainer: {
        flex: 1,
    },
    button: {
        backgroundColor: '#3B82F6',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginVertical: 5,
    },
    warningButton: {
        backgroundColor: '#EF4444',
    },
    successButton: {
        backgroundColor: '#10B981',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    infoBox: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginTop: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    infoTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#1E3A8A',
    },
});