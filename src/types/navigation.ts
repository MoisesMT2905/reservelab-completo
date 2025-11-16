export type RootStackParamList = {
    index: undefined;
    '(auth)/login': undefined;
    '(auth)/register': undefined;
    '(student)/dashboard': undefined;
    '(student)/reservations': undefined;
    '(student)/history': undefined;
    '(admin)/dashboard': undefined;
    '(admin)/labs': undefined;
    '(admin)/approvals': undefined;
    '(admin)/reports': undefined;
    'DebugScreen': undefined;
    'LabSelection': undefined;
    'ReservationForm': undefined;
    'MyReservations': undefined;
};

// Extender las definiciones de tipo de Expo Router
declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList { }
    }
}
