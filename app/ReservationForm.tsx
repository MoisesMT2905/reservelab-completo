import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { saveReservation } from '../src/services/reservationService';

// Definir interfaz para el laboratorio
interface Lab {
    id: string;
    name: string;
    capacity: string;
    equipment: string;
    status: string;
    image: string;
}

export default function ReservationFormScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const lab = JSON.parse(params.lab as string) as Lab;

    const [studentName, setStudentName] = useState('');
    const [studentId, setStudentId] = useState('');
    const [loading, setLoading] = useState(false);

    const handleReservation = async () => {
        if (!studentName.trim() || !studentId.trim()) {
            Alert.alert('❌ Error', 'Por favor completa todos los campos');
            return;
        }

        setLoading(true);

        try {
            // Guardar en Firebase
            const reservationId = await saveReservation({
                labId: lab.id,
                labName: lab.name,
                studentName: studentName.trim(),
                studentId: studentId.trim(),
                reservationDate: new Date().toISOString(),
                status: 'active'
            });

            // Mostrar confirmación con Alert.alert
            Alert.alert(
                '🎉 ¡RESERVA CONFIRMADA!',
                `Laboratorio: ${lab.name}\nEstudiante: ${studentName}\nCarné: ${studentId}\nCódigo: ${reservationId}\n\nLa reserva se ha guardado correctamente.`,
                [
                    {
                        text: 'OK',
                        onPress: () => {
                            setStudentName('');
                            setStudentId('');
                            router.push('/' as any);
                        }
                    }
                ]
            );

        } catch (error) {
            Alert.alert(
                '❌ Error',
                'No se pudo guardar la reserva. Intenta nuevamente.',
                [{ text: 'OK' }]
            );
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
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
                editable={!loading}
            />

            <TextInput
                style={styles.input}
                placeholder="Número de carné"
                value={studentId}
                onChangeText={setStudentId}
                editable={!loading}
            />

            <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={handleReservation}
                disabled={loading}
            >
                <Text style={styles.buttonText}>
                    {loading ? 'GUARDANDO...' : 'CONFIRMAR RESERVA'}
                </Text>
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
        fontSize: 16,
    },
    button: {
        backgroundColor: '#3B82F6',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonDisabled: {
        backgroundColor: '#9CA3AF',
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});