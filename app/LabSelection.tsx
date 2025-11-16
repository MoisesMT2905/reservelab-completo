import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const labs = [
    {
        id: '1',
        name: 'Lab 101',
        capacity: '20 PCs',
        equipment: 'Windows 10, Intel i5, 8GB RAM',
        status: 'Disponible',
        image: '🖥️'
    },
    {
        id: '2',
        name: 'Lab 102',
        capacity: '25 PCs',
        equipment: 'Windows 11, Intel i7, 16GB RAM',
        status: 'Disponible',
        image: '💻'
    },
    {
        id: '3',
        name: 'Lab 203',
        capacity: '15 iMac',
        equipment: 'macOS, Apple M1, 16GB RAM',
        status: 'Disponible',
        image: '🍎'
    },
    {
        id: '4',
        name: 'Lab 301',
        capacity: '30 PCs',
        equipment: 'Ubuntu Linux, AMD Ryzen, 8GB RAM',
        status: 'En mantenimiento',
        image: '🐧'
    }
];

export default function LabSelectionScreen() {
    const router = useRouter();

    const renderLabItem = ({ item }: any) => (
        <TouchableOpacity
            style={[
                styles.labCard,
                item.status !== 'Disponible' && styles.disabledCard
            ]}
            onPress={() => {
                if (item.status === 'Disponible') {
                    router.push({
                        pathname: '/ReservationForm',
                        params: { lab: JSON.stringify(item) }
                    });
                }
            }}
            disabled={item.status !== 'Disponible'}
        >
            <Text style={styles.labIcon}>{item.image}</Text>
            <Text style={styles.labName}>{item.name}</Text>
            <Text style={styles.labDetails}>{item.capacity} - {item.equipment}</Text>
            <Text style={[
                styles.status,
                item.status === 'Disponible' ? styles.available : styles.unavailable
            ]}>
                {item.status}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Selecciona un Laboratorio</Text>
            <FlatList
                data={labs}
                renderItem={renderLabItem}
                keyExtractor={item => item.id}
                showsVerticalScrollIndicator={false}
            />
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
    labCard: {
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
    disabledCard: {
        opacity: 0.6,
    },
    labIcon: {
        fontSize: 24,
        marginBottom: 5,
    },
    labName: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    labDetails: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 5,
    },
    status: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    available: {
        color: '#10B981',
    },
    unavailable: {
        color: '#EF4444',
    },
});