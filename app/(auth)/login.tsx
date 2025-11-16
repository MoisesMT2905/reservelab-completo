import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../src/contexts/AuthContext';

export default function LoginScreen() {
    const router = useRouter();
    const { login, loading } = useAuth();
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    const handleLogin = async (email: string) => {
        setIsLoggingIn(true);
        try {
            await login(email);
            // La navegación se maneja automáticamente
        } catch (error: any) {
            Alert.alert('Error', error.message);
        } finally {
            setIsLoggingIn(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>ReserveLAB</Text>
            <Text style={styles.subtitle}>Sistema de Reservas</Text>
            <Text style={styles.instruction}>Selecciona tu usuario:</Text>

            {/* Botones de usuario predefinidos */}
            <View style={styles.usersContainer}>
                <TouchableOpacity
                    style={[styles.userButton, styles.adminButton]}
                    onPress={() => handleLogin('admin@reservelab.com')}
                    disabled={isLoggingIn}
                >
                    <Text style={styles.userButtonText}>👑 Administrador</Text>
                    <Text style={styles.userEmail}>admin@reservelab.com</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.userButton, styles.studentButton]}
                    onPress={() => handleLogin('student@reservelab.com')}
                    disabled={isLoggingIn}
                >
                    <Text style={styles.userButtonText}>🎓 Estudiante Ejemplo</Text>
                    <Text style={styles.userEmail}>student@reservelab.com</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.userButton, styles.studentButton]}
                    onPress={() => handleLogin('moises@reservelab.com')}
                    disabled={isLoggingIn}
                >
                    <Text style={styles.userButtonText}>👤 Moises Mamani</Text>
                    <Text style={styles.userEmail}>moises@reservelab.com</Text>
                </TouchableOpacity>
            </View>

            {isLoggingIn && (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#3B82F6" />
                    <Text style={styles.loadingText}>Iniciando sesión...</Text>
                </View>
            )}

            {/* Información */}
            <View style={styles.infoBox}>
                <Text style={styles.infoTitle}>💡 Sistema Local</Text>
                <Text style={styles.infoText}>
                    Esta versión usa datos locales. No necesita internet ni configuración compleja.
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#F8FAFC',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#1E3A8A',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 24,
        textAlign: 'center',
        color: '#64748B',
        marginBottom: 10,
    },
    instruction: {
        fontSize: 16,
        textAlign: 'center',
        color: '#6B7280',
        marginBottom: 30,
    },
    usersContainer: {
        marginBottom: 30,
    },
    userButton: {
        padding: 20,
        borderRadius: 10,
        marginBottom: 15,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    adminButton: {
        backgroundColor: '#1E40AF',
    },
    studentButton: {
        backgroundColor: '#3B82F6',
    },
    userButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    userEmail: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
    },
    loadingContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    loadingText: {
        marginTop: 10,
        color: '#64748B',
    },
    infoBox: {
        backgroundColor: '#EFF6FF',
        padding: 15,
        borderRadius: 10,
        borderLeftWidth: 4,
        borderLeftColor: '#3B82F6',
    },
    infoTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1E40AF',
        marginBottom: 5,
    },
    infoText: {
        fontSize: 14,
        color: '#6B7280',
        lineHeight: 20,
    },
});
