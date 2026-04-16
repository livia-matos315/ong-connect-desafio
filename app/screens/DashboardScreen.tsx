import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

export default function DashboardScreen({ route, navigation }: Props) {
    const { userName, voluntarioId } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Olá, {userName}, que bom ter você aqui para ajudar!</Text>
            <Text style={styles.text}> Seu ID é : {voluntarioId}</Text>

            <View style={styles.buttonContainer}>

                <TouchableOpacity style={[styles.button, styles.botaoLogout]} 
                onPress={() => navigation.reset(
                    {index: 0, routes: [{name: 'Login'}]})}>
                        
                    <Text style={styles.botaoText}> SAIR </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.button}>  
                    <Text style={styles.botaoText}> Conheça Nossos Projetos </Text>
                </TouchableOpacity>
        
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    text:{
        fontSize: 16,
        marginBottom: 40,
        color: '#444343ff',
    },
    buttonContainer: {
        width: '100%',
        gap: 10,
    },
    button: {
        width: '100%',
        height: 50,
        backgroundColor: '#007BFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        elevation: 5,
    },
    botaoLogout: {
        backgroundColor: '#dc3545',
    },
    botaoText: {
        color: '#ffffffff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});