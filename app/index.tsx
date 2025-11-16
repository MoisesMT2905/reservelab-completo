import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useAuth } from '../src/contexts/AuthContext';

export default function Index() {
    const router = useRouter();
    const { user, userRole, loading } = useAuth();

    useEffect(() => {
        if (!loading) {
            if (user && userRole) {
                // Redirigir según el rol
                if (userRole === 'admin') {
                    router.replace('/(admin)/dashboard');
                } else {
                    router.replace('/(student)/dashboard');
                }
            } else {
                // Redirigir a login si no está autenticado
                router.replace('/(auth)/login');
            }
        }
    }, [user, userRole, loading]);

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Cargando aplicación...</Text>
            <ActivityIndicator size="large" />
        </View>
    );
}