import {
    mockCancelReservation,
    mockGetUserReservations,
    mockSaveReservation,
    type Reservation
} from '../data/mockData';

// Usaremos solo datos mock por ahora - más estable para desarrollo
const USE_MOCK_DATA = true;

export const saveReservation = async (reservationData: any): Promise<string> => {
    console.log('💾 Intentando guardar reserva...');

    if (USE_MOCK_DATA) {
        try {
            const reservationId = await mockSaveReservation({
                labId: reservationData.labId,
                labName: reservationData.labName,
                studentName: reservationData.studentName,
                studentId: reservationData.studentId,
                reservationDate: reservationData.reservationDate,
                status: 'active'
            });
            return reservationId;
        } catch (error) {
            console.error('❌ Error en mock:', error);
            throw error;
        }
    }

    // Código de Firebase (deshabilitado por ahora)
    throw new Error('Firebase no configurado');
};

export const getUserReservations = async (studentId?: string): Promise<Reservation[]> => {
    console.log('📋 Obteniendo reservas para:', studentId || 'todos los usuarios');

    if (USE_MOCK_DATA) {
        try {
            return await mockGetUserReservations(studentId);
        } catch (error) {
            console.error('❌ Error obteniendo reservas mock:', error);
            return [];
        }
    }

    // Código de Firebase (deshabilitado por ahora)
    return [];
};

export const cancelReservation = async (reservationId: string): Promise<boolean> => {
    console.log('🗑️ Cancelando reserva:', reservationId);

    if (USE_MOCK_DATA) {
        try {
            return await mockCancelReservation(reservationId);
        } catch (error) {
            console.error('❌ Error cancelando reserva mock:', error);
            return false;
        }
    }

    // Código de Firebase (deshabilitado por ahora)
    return false;
};