import { Stack } from 'expo-router';

export default function StudentLayout() {
    return (
        <Stack>
            <Stack.Screen name="dashboard" options={{ title: 'Dashboard Estudiante' }} />
            <Stack.Screen name="reservations" options={{ title: 'Mis Reservas' }} />
            <Stack.Screen name="history" options={{ title: 'Historial' }} />
        </Stack>
    );
}
