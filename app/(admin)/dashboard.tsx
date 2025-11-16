import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../src/contexts/AuthContext';

export default function AdminDashboard() {
    const router = useRouter();
    const { user, logout } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.log('Error al cerrar sesión:', error);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Panel de Administración</Text>
            <Text style={styles.welcome}>Bienvenido, {user?.name}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>

            {/* Estadísticas simplificadas */}
            <ScrollView style={styles.statsContainer}>
                <View style={styles.statsGrid}>
                    <View style={[styles.statCard, styles.primaryCard]}>
                        <Text style={styles.statNumber}>4</Text>
                        <Text style={styles.statLabel}>Laboratorios</Text>
                    </View>

                    <View style={[styles.statCard, styles.warningCard]}>
                        <Text style={styles.statNumber}>0</Text>
                        <Text style={styles.statLabel}>Pendientes</Text>
                    </View>

                    <View style={[styles.statCard, styles.successCard]}>
                        <Text style={styles.statNumber}>3</Text>
                        <Text style={styles.statLabel}>Activos</Text>
                    </View>

                    <View style={[styles.statCard, styles.infoCard]}>
                        <Text style={styles.statNumber}>1</Text>
                        <Text style={styles.statLabel}>Mantenimiento</Text>
                    </View>
                </View>

                {/* Acciones rápidas */}
                <View style={styles.actionsSection}>
                    <Text style={styles.sectionTitle}>Acciones Rápidas</Text>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => router.push('/(admin)/labs' as any)}
                    >
                        <Text style={styles.actionButtonText}>Gestionar Laboratorios</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => Alert.alert('Próximamente', 'Sistema de reservas en desarrollo')}
                    >
                        <Text style={styles.actionButtonText}>Ver Reservas</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => Alert.alert('Próximamente', 'Sistema de reportes en desarrollo')}
                    >
                        <Text style={styles.actionButtonText}>Ver Reportes</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.actionButton, styles.dangerButton]}
                        onPress={handleLogout}
                    >
                        <Text style={styles.actionButtonText}>Cerrar Sesión</Text>
                    </TouchableOpacity>
                </View>

                {/* Información del sistema */}
                <View style={styles.systemInfo}>
                    <Text style={styles.sectionTitle}>Estado del Sistema</Text>
                    <View style={styles.infoItem}>
                        <Text style={styles.infoLabel}>Modo:</Text>
                        <Text style={[styles.infoValue, styles.successText]}>Local ✅</Text>
                    </View>
                    <View style={styles.infoItem}>
                        <Text style={styles.infoLabel}>Versión:</Text>
                        <Text style={styles.infoValue}>1.0.0</Text>
                    </View>
                    <View style={styles.infoItem}>
                        <Text style={styles.infoLabel}>Usuario:</Text>
                        <Text style={styles.infoValue}>{user?.role}</Text>
                    </View>
                    <View style={styles.infoItem}>
                        <Text style={styles.infoLabel}>Estado:</Text>
                        <Text style={[styles.infoValue, styles.successText]}>Funcionando Perfectamente</Text>
                    </View>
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
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#1E3A8A',
        marginBottom: 10,
    },
    welcome: {
        fontSize: 18,
        textAlign: 'center',
        color: '#64748B',
        marginBottom: 5,
    },
    userEmail: {
        fontSize: 14,
        textAlign: 'center',
        color: '#94A3B8',
        marginBottom: 30,
    },
    statsContainer: {
        flex: 1,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    statCard: {
        width: '48%',
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    primaryCard: {
        backgroundColor: '#3B82F6',
    },
    warningCard: {
        backgroundColor: '#F59E0B',
    },
    successCard: {
        backgroundColor: '#10B981',
    },
    infoCard: {
        backgroundColor: '#8B5CF6',
    },
    statNumber: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 5,
    },
    statLabel: {
        fontSize: 14,
        color: 'white',
        fontWeight: '600',
    },
    actionsSection: {
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E3A8A',
        marginBottom: 15,
    },
    actionButton: {
        backgroundColor: '#1E40AF',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 10,
    },
    dangerButton: {
        backgroundColor: '#DC2626',
    },
    actionButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    systemInfo: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    infoItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    infoLabel: {
        fontSize: 14,
        color: '#64748B',
    },
    infoValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1E3A8A',
    },
    successText: {
        color: '#10B981',
    },
});
