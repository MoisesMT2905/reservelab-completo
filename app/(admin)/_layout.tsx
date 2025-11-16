import { Stack } from 'expo-router';

export default function AdminLayout() {
    return (
        <Stack>
            <Stack.Screen name="dashboard" options={{ title: 'Dashboard Admin' }} />
            <Stack.Screen name="labs" options={{ title: 'Gestión de Laboratorios' }} />
            <Stack.Screen name="approvals" options={{ title: 'Aprobación de Reservas' }} />
            <Stack.Screen name="reports" options={{ title: 'Reportes' }} />
        </Stack>
    );
}
