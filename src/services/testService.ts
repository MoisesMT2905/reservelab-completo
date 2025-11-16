import { addDoc, collection } from 'firebase/firestore';
import { db } from '../firebase/config';

export const testFirebaseConnection = async () => {
    try {
        const testDoc = await addDoc(collection(db, 'test'), {
            message: 'Test connection',
            timestamp: new Date()
        });
        console.log('✅ Firebase conectado correctamente. ID:', testDoc.id);
        return true;
    } catch (error) {
        console.log('❌ Error conectando con Firebase:', error);
        return false;
    }
};