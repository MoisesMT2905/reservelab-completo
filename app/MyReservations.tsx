import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { cancelReservation, getUserReservations } from '../src/services/reservationService';

// Definir interfaz para las reservas
interface Reservation {
    id: string;
    labId: string;
    labName: string;
    studentName: string;
    studentId: string;
    reservationDate: string;
    status: 'active' | 'cancelled';
    createdAt?: any;
}

export default function MyReservationsScreen() {
    const router = useRouter();
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchStudentId, setSearchStudentId] = useState('');

    // Obtener reservas al cargar la pantalla
    useEffect(() => {
        loadReservations();
    }, []);

    const loadReservations = async (studentId?: string) => {
        try {
            setLoading(true);
            // Si no se proporciona studentId, obtener todas las reservas
            const userReservations = await getUserReservations(studentId || '');
            setReservations(userReservations as Reservation[]);
        } catch (error) {
            console.error('Error cargando reservas:', error);
            Alert.alert('Error', 'No se pudieron cargar las reservas');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        if (searchStudentId.trim()) {
            loadReservations(searchStudentId.trim());
        } else {
            loadReservations(); // Cargar todas si está vacío
        }
    };

    const handleCancelReservation = async (reservationId: string, labName: string) => {
        Alert.alert(
            'Cancelar Reserva',
            `¿Estás seguro de cancelar la reserva de ${labName}?`,
            [
                { text: 'No', style: 'cancel' },
                {
                    text: 'Sí, cancelar',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await cancelReservation(reservationId);
                            Alert.alert('✅ Éxito', 'Reserva cancelada correctamente');
                            loadReservations(searchStudentId || ''); // Recargar con el filtro actual
                        } catch (error) {
                            Alert.alert('❌ Error', 'No se pudo cancelar la reserva');
                        }
                    }
                }
            ]
        );
    };

    const renderReservationItem = ({ item }: { item: Reservation }) => (
        <View style={styles.reservationCard}>
            <Text style={styles.labName}>{item.labName}</Text>
            <Text style={styles.details}>Estudiante: {item.studentName}</Text>
            <Text style={styles.details}>Carné: {item.studentId}</Text>
            <Text style={styles.details}>
                Fecha: {new Date(item.reservationDate).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                })}
            </Text>
            <Text style={[
                styles.status,
                item.status === 'active' ? styles.activeStatus : styles.cancelledStatus
            ]}>
                {item.status === 'active' ? '✅ Activa' : '❌ Cancelada'}
            </Text>

            {item.status === 'active' && (
                <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => handleCancelReservation(item.id, item.labName)}
                >
                    <Text style={styles.cancelButtonText}>CANCELAR RESERVA</Text>
                </TouchableOpacity>
            )}
        </View>
    );

    if (loading) {
        return (
            <View style={styles.container}>
                <Text style={styles.loadingText}>Cargando reservas...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mis Reservas</Text>

            {/* Buscador por carné */}
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Buscar por número de carné..."
                    value={searchStudentId}
                    onChangeText={setSearchStudentId}
                />
                <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
                    <Text style={styles.searchButtonText}>BUSCAR</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={styles.showAllButton}
                onPress={() => {
                    setSearchStudentId('');
                    loadReservations();
                }}
            >
                <Text style={styles.showAllButtonText}>VER TODAS LAS RESERVAS</Text>
            </TouchableOpacity>

            {reservations.length === 0 ? (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyText}>
                        {searchStudentId
                            ? `No se encontraron reservas para el carné: ${searchStudentId}`
                            : 'No hay reservas en el sistema'
                        }
                    </Text>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => router.push('/' as any)}
                    >
                        <Text style={styles.buttonText}>HACER MI PRIMERA RESERVA</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={styles.resultsInfo}>
                    <Text style={styles.resultsText}>
                        {searchStudentId
                            ? `Mostrando ${reservations.length} reserva(s) para: ${searchStudentId}`
                            : `Mostrando todas las reservas (${reservations.length})`
                        }
                    </Text>
                    <FlatList
                        data={reservations}
                        renderItem={renderReservationItem}
                        keyExtractor={item => item.id}
                        showsVerticalScrollIndicator={false}
                        style={styles.list}
                    />
                </View>
            )}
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
        color: '#1E3A8A',
    },
    searchContainer: {
        flexDirection: 'row',
        marginBottom: 15,
    },
    searchInput: {
        flex: 1,
        backgroundColor: 'white',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginRight: 10,
    },
    searchButton: {
        backgroundColor: '#3B82F6',
        padding: 12,
        borderRadius: 8,
        justifyContent: 'center',
    },
    searchButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
    showAllButton: {
        backgroundColor: '#64748B',
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 20,
    },
    showAllButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 12,
    },
    resultsInfo: {
        flex: 1,
    },
    resultsText: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 10,
        textAlign: 'center',
    },
    list: {
        flex: 1,
    },
    reservationCard: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginVertical: 8,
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
        color: '#1E3A8A',
    },
    details: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 3,
    },
    status: {
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 5,
    },
    activeStatus: {
        color: '#10B981',
    },
    cancelledStatus: {
        color: '#EF4444',
    },
    cancelButton: {
        backgroundColor: '#EF4444',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
        marginTop: 10,
    },
    cancelButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 18,
        color: '#64748B',
        marginBottom: 20,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#3B82F6',
        padding: 15,
        borderRadius: 10,
        width: '80%',
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    loadingText: {
        fontSize: 18,
        textAlign: 'center',
        marginTop: 20,
        color: '#64748B',
    },
});