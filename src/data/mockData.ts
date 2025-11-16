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

export interface Lab {
    id: string;
    name: string;
    capacity: string;
    equipment: string;
    status: 'active' | 'maintenance';
    description: string;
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

// ===== MOCK DATA PARA LABORATORIOS =====

let mockLabs: Lab[] = [
    {
        id: 'lab-1',
        name: 'Laboratorio 101',
        capacity: '20 PCs',
        equipment: 'Computadoras Dell, Proyector, Pizarra Digital',
        status: 'active',
        description: 'Laboratorio de programación básica'
    },
    {
        id: 'lab-2',
        name: 'Laboratorio 102',
        capacity: '15 PCs',
        equipment: 'Computadoras HP, Impresora 3D',
        status: 'active',
        description: 'Laboratorio de diseño y manufactura'
    },
    {
        id: 'lab-3',
        name: 'Laboratorio 201',
        capacity: '25 PCs',
        equipment: 'Estaciones de trabajo potentes, VR headsets',
        status: 'maintenance',
        description: 'Laboratorio de realidad virtual (en mantenimiento)'
    }
];

export const mockGetLabs = async (): Promise<Lab[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('📝 MOCK: Laboratorios obtenidos:', mockLabs.length);
            resolve([...mockLabs]);
        }, 500);
    });
};

export const mockAddLab = async (labData: Omit<Lab, 'id'>): Promise<Lab> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const newLab: Lab = {
                id: `lab-${Date.now()}`,
                ...labData
            };
            mockLabs.push(newLab);
            console.log('📝 MOCK: Laboratorio agregado:', newLab);
            resolve(newLab);
        }, 800);
    });
};

export const mockUpdateLab = async (id: string, labData: Partial<Lab>): Promise<boolean> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const index = mockLabs.findIndex(lab => lab.id === id);
            if (index !== -1) {
                mockLabs[index] = { ...mockLabs[index], ...labData };
                console.log('📝 MOCK: Laboratorio actualizado:', mockLabs[index]);
                resolve(true);
            } else {
                resolve(false);
            }
        }, 800);
    });
};

export const mockDeleteLab = async (id: string): Promise<boolean> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const initialLength = mockLabs.length;
            mockLabs = mockLabs.filter(lab => lab.id !== id);
            const deleted = mockLabs.length < initialLength;
            console.log('📝 MOCK: Laboratorio eliminado:', id, deleted);
            resolve(deleted);
        }, 500);
    });
};