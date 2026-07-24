import { StyleSheet,  } from 'react-native';

export const estilosGlobal = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#4c5071',
        alignItems: 'center',
        justifyContent: 'center',   
    },
    input: {
    fontSize: 25,
    backgroundColor: '#aab0cd',
    color: '#1a1a2e',
    borderWidth: 3,
    borderColor: '#6366f1', // Índigo brillante
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    width: '80%',
    textAlign: 'center',
    fontWeight: 'bold',
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 6,
}
});