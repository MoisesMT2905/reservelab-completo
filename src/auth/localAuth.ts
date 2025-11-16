// Sistema de autenticación local SIMPLE y que SIEMPRE funciona

export interface User {
    id: string;
    email: string;
    name: string;
    role: 'student' | 'admin';
}

// Usuarios predefinidos - NO necesitan contraseña
export const predefinedUsers: User[] = [
    {
        id: 'admin-1',
        email: 'admin@reservelab.com',
        name: 'Administrador Principal',
        role: 'admin'
    },
    {
        id: 'student-1',
        email: 'student@reservelab.com',
        name: 'Estudiante Ejemplo',
        role: 'student'
    },
    {
        id: 'student-2',
        email: 'moises@reservelab.com',
        name: 'Moises Mamani',
        role: 'student'
    }
];

// Almacenamiento simple en memoria
let currentUser: User | null = null;
let allUsers = [...predefinedUsers];

export const localAuth = {
    // Iniciar sesión - SIMPLIFICADO
    async login(email: string): Promise<User> {
        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 800));

        const user = allUsers.find(u => u.email === email);

        if (!user) {
            throw new Error(`Usuario no encontrado: ${email}`);
        }

        currentUser = user;
        console.log('✅ Login exitoso:', user.email);
        return user;
    },

    // Registrar nuevo usuario
    async register(email: string, name: string, role: 'student' | 'admin' = 'student'): Promise<User> {
        await new Promise(resolve => setTimeout(resolve, 800));

        // Verificar si ya existe
        if (allUsers.find(u => u.email === email)) {
            throw new Error('El usuario ya existe');
        }

        const newUser: User = {
            id: `user-${Date.now()}`,
            email,
            name,
            role
        };

        allUsers.push(newUser);
        currentUser = newUser;

        console.log('✅ Usuario registrado:', newUser.email);
        return newUser;
    },

    // Cerrar sesión
    async logout(): Promise<void> {
        await new Promise(resolve => setTimeout(resolve, 300));
        currentUser = null;
        console.log('✅ Sesión cerrada');
    },

    // Obtener usuario actual
    getCurrentUser(): User | null {
        return currentUser;
    },

    // Obtener todos los usuarios (para admin)
    getAllUsers(): User[] {
        return allUsers;
    }
};
