import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ReservationFormScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const lab = JSON.parse(params.lab as string);

    const [studentName, setStudentName] = useState('');
    const [studentId, setStudentId] = useState('');

    const handleReservation = () => {
        if (!studentName.trim() || !studentId.trim()) {
            Alert.alert('Error', 'Por favor completa todos los campos');
            return;
        }

        // Mostrar mensaje de confirmación
        alert(`¡RESERVA CONFIRMADA!\n\nLaboratorio: ${lab.name}\nEstudiante: ${studentName}\nCarnet de identidad: ${studentId}\n\nCódigo: ${lab.name}-${Date.now()}`);

        // Regresar al inicio después de 2 segundos
        setTimeout(() => {
            router.push('/');
        }, 2000);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Completar Reserva</Text>

            <View style={styles.labInfo}>
                <Text style={styles.labName}>{lab.name}</Text>
                <Text style={styles.labDetails}>{lab.capacity}</Text>
                <Text style={styles.labDetails}>{lab.equipment}</Text>
            </View>

            <TextInput
                style={styles.input}
                placeholder="Tu nombre completo"
                value={studentName}
                onChangeText={setStudentName}
            />

            <TextInput
                style={styles.input}
                placeholder="Carnet de identidad"
                value={studentId}
                onChangeText={setStudentId}
            />

            <TouchableOpacity style={styles.button} onPress={handleReservation}>
                <Text style={styles.buttonText}>CONFIRMAR RESERVA</Text>
            </TouchableOpacity>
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
    labInfo: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    labName: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    labDetails: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 3,
    },
    input: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    button: {
        backgroundColor: '#3B82F6',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});