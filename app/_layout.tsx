import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="LabSelection" options={{ title: 'Seleccionar Laboratorio' }} />
      <Stack.Screen name="ReservationForm" options={{ title: 'Completar Reserva' }} />
      <Stack.Screen name="MyReservations" options={{ title: 'Mis Reservas' }} />
      <Stack.Screen name="DebugScreen" options={{ title: 'Debug' }} />
    </Stack>
  );
}