import { mockCancelReservation, mockGetUserReservations, mockSaveReservation, Reservation } from '../data/mockData';

// Usar siempre datos mock
export const saveReservation = async (reservationData: any): Promise<string> => {
    console.log('💾 Guardando reserva local...');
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
        console.error('❌ Error guardando reserva:', error);
        throw error;
    }
};

export const getUserReservations = async (studentId?: string): Promise<Reservation[]> => {
    console.log('📋 Obteniendo reservas locales...');
    try {
        return await mockGetUserReservations(studentId);
    } catch (error) {
        console.error('❌ Error obteniendo reservas:', error);
        return [];
    }
};

export const cancelReservation = async (reservationId: string): Promise<boolean> => {
    console.log('🗑️ Cancelando reserva local...');
    try {
        return await mockCancelReservation(reservationId);
    } catch (error) {
        console.error('❌ Error cancelando reserva:', error);
        return false;
    }
};
