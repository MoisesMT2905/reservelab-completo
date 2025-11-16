// Datos de laboratorios predefinidos
const predefinedLabs = [
    {
        id: '1',
        name: 'Lab 101',
        capacity: '20 PCs',
        equipment: 'Windows 10, Intel i5, 8GB RAM',
        status: 'active' as const,
        description: 'Laboratorio de computación básica'
    },
    {
        id: '2',
        name: 'Lab 102',
        capacity: '25 PCs',
        equipment: 'Windows 11, Intel i7, 16GB RAM',
        status: 'active' as const,
        description: 'Laboratorio de programación'
    },
    {
        id: '3',
        name: 'Lab 203',
        capacity: '15 iMac',
        equipment: 'macOS, Apple M1, 16GB RAM',
        status: 'active' as const,
        description: 'Laboratorio de diseño gráfico'
    },
    {
        id: '4',
        name: 'Lab 301',
        capacity: '30 PCs',
        equipment: 'Ubuntu Linux, AMD Ryzen, 8GB RAM',
        status: 'maintenance' as const,
        description: 'Laboratorio de sistemas operativos'
    }
];

let labs = [...predefinedLabs];

export const labService = {
    // Obtener todos los laboratorios
    getLabs: async () => {
        await new Promise(resolve => setTimeout(resolve, 500));
        return labs;
    },

    // Obtener laboratorio por ID
    getLabById: async (id: string) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        return labs.find(lab => lab.id === id);
    },

    // Crear nuevo laboratorio
    createLab: async (labData: any) => {
        await new Promise(resolve => setTimeout(resolve, 800));
        const newLab = {
            id: `lab-${Date.now()}`,
            ...labData,
            createdAt: new Date()
        };
        labs.push(newLab);
        return newLab.id;
    },

    // Actualizar laboratorio
    updateLab: async (id: string, labData: any) => {
        await new Promise(resolve => setTimeout(resolve, 600));
        const index = labs.findIndex(lab => lab.id === id);
        if (index !== -1) {
            labs[index] = { ...labs[index], ...labData };
            return true;
        }
        return false;
    },

    // Eliminar laboratorio
    deleteLab: async (id: string) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const initialLength = labs.length;
        labs = labs.filter(lab => lab.id !== id);
        return labs.length < initialLength;
    }
};
