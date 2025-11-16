// Datos de prueba para desarrollo
export interface Reservation {
    id: string;
    labId: string;
    labName: string;
    studentName: string;
    studentId: string;
    reservationDate: string;
    status: 'active' | 'cancelled';
    createdAt: Date;
}

// Datos de prueba iniciales
let mockReservations: Reservation[] = [
    {
        id: 'test-1',
        labId: '1',
        labName: 'Lab 101',
        studentName: 'Estudiante Demo',
        studentId: '71795719',
        reservationDate: new Date().toISOString(),
        status: 'active',
        createdAt: new Date()
    },
    {
        id: 'test-2',
        labId: '2',
        labName: 'Lab 102',
        studentName: 'Otro Estudiante',
        studentId: '12345678',
        reservationDate: new Date().toISOString(),
        status: 'active',
        createdAt: new Date()
    }
];

export const mockSaveReservation = async (reservationData: Omit<Reservation, 'id' | 'createdAt'>): Promise<string> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const newReservation: Reservation = {
                id: `mock-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                ...reservationData,
                createdAt: new Date()
            };

            mockReservations.push(newReservation);
            console.log('📝 MOCK: Reserva guardada:', newReservation);
            resolve(newReservation.id);
        }, 1000); // Simular delay de red
    });
};

export const mockGetUserReservations = async (studentId?: string): Promise<Reservation[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            let filteredReservations = mockReservations;

            // Filtrar por studentId si se proporciona
            if (studentId && studentId.trim() !== '') {
                filteredReservations = mockReservations.filter(
                    reservation => reservation.studentId === studentId
                );
            }

            console.log('📝 MOCK: Reservas encontradas:', filteredReservations.length);
            resolve(filteredReservations);
        }, 500);
    });
};

export const mockCancelReservation = async (reservationId: string): Promise<boolean> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const initialLength = mockReservations.length;
            mockReservations = mockReservations.filter(
                reservation => reservation.id !== reservationId
            );
            const cancelled = mockReservations.length < initialLength;
            console.log('📝 MOCK: Reserva cancelada:', reservationId, cancelled);
            resolve(cancelled);
        }, 500);
    });
};

// Limpiar datos de prueba (para testing)
export const mockClearData = () => {
    mockReservations = [];
};