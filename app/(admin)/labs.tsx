import React, { useEffect, useState } from 'react';
import { Alert, FlatList, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Lab {
    id: string;
    name: string;
    capacity: string;
    equipment: string;
    status: 'active' | 'maintenance';
    description: string;
}

// Datos de ejemplo para laboratorios - 100% LOCAL
const initialLabs: Lab[] = [
    {
        id: '1',
        name: 'Lab 101',
        capacity: '20 PCs',
        equipment: 'Windows 10, Intel i5, 8GB RAM',
        status: 'active',
        description: 'Laboratorio de computación básica'
    },
    {
        id: '2',
        name: 'Lab 102',
        capacity: '25 PCs',
        equipment: 'Windows 11, Intel i7, 16GB RAM',
        status: 'active',
        description: 'Laboratorio de programación'
    },
    {
        id: '3',
        name: 'Lab 203',
        capacity: '15 iMac',
        equipment: 'macOS, Apple M1, 16GB RAM',
        status: 'active',
        description: 'Laboratorio de diseño gráfico'
    },
    {
        id: '4',
        name: 'Lab 301',
        capacity: '30 PCs',
        equipment: 'Ubuntu Linux, AMD Ryzen, 8GB RAM',
        status: 'maintenance',
        description: 'Laboratorio de sistemas operativos'
    }
];

export default function AdminLabs() {
    const [labs, setLabs] = useState<Lab[]>(initialLabs);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingLab, setEditingLab] = useState<Lab | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        capacity: '',
        equipment: '',
        description: '',
        status: 'active' as 'active' | 'maintenance'
    });

    const loadLabs = () => {
        console.log('✅ Laboratorios cargados localmente:', labs.length);
    };

    useEffect(() => {
        loadLabs();
    }, []);

    const handleSaveLab = () => {
        if (!formData.name.trim() || !formData.capacity.trim()) {
            Alert.alert('Error', 'Nombre y capacidad son requeridos');
            return;
        }

        try {
            if (editingLab) {
                setLabs(prev => prev.map(lab =>
                    lab.id === editingLab.id
                        ? { ...formData, id: editingLab.id }
                        : lab
                ));
                Alert.alert('Éxito', 'Laboratorio actualizado');
            } else {
                const newLab: Lab = {
                    ...formData,
                    id: Date.now().toString()
                };
                setLabs(prev => [...prev, newLab]);
                Alert.alert('Éxito', 'Laboratorio creado');
            }

            setModalVisible(false);
            resetForm();
        } catch (error) {
            Alert.alert('Error', 'No se pudo guardar el laboratorio');
        }
    };

    const handleEdit = (lab: Lab) => {
        setEditingLab(lab);
        setFormData({
            name: lab.name,
            capacity: lab.capacity,
            equipment: lab.equipment,
            description: lab.description,
            status: lab.status
        });
        setModalVisible(true);
    };

    const handleDelete = (lab: Lab) => {
        Alert.alert(
            'Confirmar eliminación',
            `¿Estás seguro de eliminar el laboratorio ${lab.name}?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: () => {
                        setLabs(prev => prev.filter(l => l.id !== lab.id));
                        Alert.alert('Éxito', 'Laboratorio eliminado');
                    }
                }
            ]
        );
    };

    const resetForm = () => {
        setFormData({
            name: '',
            capacity: '',
            equipment: '',
            description: '',
            status: 'active'
        });
        setEditingLab(null);
    };

    const renderLabItem = ({ item }: { item: Lab }) => (
        <View style={styles.labCard}>
            <View style={styles.labHeader}>
                <Text style={styles.labName}>{item.name}</Text>
                <View style={[
                    styles.statusBadge,
                    item.status === 'active' ? styles.activeBadge : styles.maintenanceBadge
                ]}>
                    <Text style={styles.statusText}>
                        {item.status === 'active' ? 'Activo' : 'Mantenimiento'}
                    </Text>
                </View>
            </View>

            <Text style={styles.labDetail}>Capacidad: {item.capacity}</Text>
            <Text style={styles.labDetail}>Equipamiento: {item.equipment}</Text>
            {item.description && (
                <Text style={styles.labDescription}>{item.description}</Text>
            )}

            <View style={styles.actionButtons}>
                <TouchableOpacity
                    style={[styles.actionButton, styles.editButton]}
                    onPress={() => handleEdit(item)}
                >
                    <Text style={styles.actionButtonText}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.actionButton, styles.deleteButton]}
                    onPress={() => handleDelete(item)}
                >
                    <Text style={styles.actionButtonText}>Eliminar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Gestión de Laboratorios</Text>
            <Text style={styles.subtitle}>Sistema 100% Local - Sin Internet Requerido</Text>

            <TouchableOpacity
                style={styles.addButton}
                onPress={() => {
                    resetForm();
                    setModalVisible(true);
                }}
            >
                <Text style={styles.addButtonText}>+ Agregar Laboratorio</Text>
            </TouchableOpacity>

            <FlatList
                data={labs}
                renderItem={renderLabItem}
                keyExtractor={item => item.id}
                showsVerticalScrollIndicator={false}
            />

            <Modal
                visible={modalVisible}
                animationType="slide"
                transparent={true}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>
                            {editingLab ? 'Editar Laboratorio' : 'Nuevo Laboratorio'}
                        </Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Nombre del laboratorio"
                            value={formData.name}
                            onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
                        />

                        <TextInput
                            style={styles.input}
                            placeholder="Capacidad (ej: 20 PCs)"
                            value={formData.capacity}
                            onChangeText={(text) => setFormData(prev => ({ ...prev, capacity: text }))}
                        />

                        <TextInput
                            style={styles.input}
                            placeholder="Equipamiento"
                            value={formData.equipment}
                            onChangeText={(text) => setFormData(prev => ({ ...prev, equipment: text }))}
                        />

                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="Descripción (opcional)"
                            value={formData.description}
                            onChangeText={(text) => setFormData(prev => ({ ...prev, description: text }))}
                            multiline
                            numberOfLines={3}
                        />

                        <View style={styles.radioGroup}>
                            <Text style={styles.radioLabel}>Estado:</Text>
                            <TouchableOpacity
                                style={styles.radioOption}
                                onPress={() => setFormData(prev => ({ ...prev, status: 'active' }))}
                            >
                                <View style={[
                                    styles.radioCircle,
                                    formData.status === 'active' && styles.radioCircleSelected
                                ]} />
                                <Text>Activo</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.radioOption}
                                onPress={() => setFormData(prev => ({ ...prev, status: 'maintenance' }))}
                            >
                                <View style={[
                                    styles.radioCircle,
                                    formData.status === 'maintenance' && styles.radioCircleSelected
                                ]} />
                                <Text>Mantenimiento</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.modalActions}>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.cancelButton]}
                                onPress={() => {
                                    setModalVisible(false);
                                    resetForm();
                                }}
                            >
                                <Text style={styles.modalButtonText}>Cancelar</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.modalButton, styles.saveButton]}
                                onPress={handleSaveLab}
                            >
                                <Text style={styles.modalButtonText}>
                                    {editingLab ? 'Actualizar' : 'Guardar'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F8FAFC',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#1E3A8A',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 14,
        textAlign: 'center',
        color: '#64748B',
        marginBottom: 20,
    },
    addButton: {
        backgroundColor: '#10B981',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 20,
    },
    addButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    labCard: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    labHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    labName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1E3A8A',
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 15,
    },
    activeBadge: {
        backgroundColor: '#DCFCE7',
    },
    maintenanceBadge: {
        backgroundColor: '#FEF3C7',
    },
    statusText: {
        fontSize: 12,
        fontWeight: 'bold',
    },
    labDetail: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 5,
    },
    labDescription: {
        fontSize: 14,
        color: '#6B7280',
        fontStyle: 'italic',
        marginTop: 5,
    },
    actionButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 10,
    },
    actionButton: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 5,
        marginLeft: 10,
    },
    editButton: {
        backgroundColor: '#3B82F6',
    },
    deleteButton: {
        backgroundColor: '#EF4444',
    },
    actionButtonText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        width: '90%',
        maxHeight: '80%',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#F9FAFB',
        padding: 15,
        borderRadius: 8,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    radioGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    radioLabel: {
        marginRight: 15,
        fontWeight: 'bold',
    },
    radioOption: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 15,
    },
    radioCircle: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#3B82F6',
        marginRight: 5,
    },
    radioCircleSelected: {
        backgroundColor: '#3B82F6',
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    modalButton: {
        flex: 1,
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 5,
    },
    cancelButton: {
        backgroundColor: '#6B7280',
    },
    saveButton: {
        backgroundColor: '#10B981',
    },
    modalButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});
