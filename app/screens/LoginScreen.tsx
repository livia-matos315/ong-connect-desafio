import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
    //Criando memória para o nome (estado)
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState ('');
    const [password, setPassword] = useState ('');

    const realizarLogin = () => {
        if (nome.length > 0) {
            navigation.navigate('Dashboard', {
                userName: nome,
                voluntarioId: 'ID-' + Math.random().toString()
            })
        }
    }

    return (
        <View style={styles.container}>
            <Image
                source={require('../../assets/logo.png')}
                style={styles.logo}
            />
            <Text style={styles.text}>Essa é o aplicativo que te ajuda a aprender a
                fazer doações!</Text>

            <TextInput style={styles.input}
                placeholder='Digite seu nome'
                value={nome} //input mostra oq está na memória
                onChangeText={setNome} //cada letra digitada vai p memória
            />
            <TextInput style={styles.input}
                placeholder='Digite seu email'
                keyboardType='email-address'
                value={email} 
                onChangeText={setEmail}
            />
            <TextInput style={styles.input}
                placeholder='Digite sua senha'
                secureTextEntry
                value={password} 
                onChangeText={setPassword} 
            />
            <TouchableOpacity style={styles.button} onPress={realizarLogin}>
                <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#98e19cff',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 40,
        color: '#333',
    },
    input: {
        width: '100%',
        height: 50,
        borderColor: '#ddd',
        borderWidth: 1,
        marginBottom: 10,
        paddingHorizontal: 15,
        borderRadius: 12,
        backgroundColor: '#fff',
        fontSize: 16,
    },
    logo: {
        width: 250,
        height: 200,
        marginBottom: 20,
    },
    text: {
        fontSize: 16,
        marginBottom: 20
    },
    button: {
        width: '80%',
        height: 50,
        backgroundColor: '#007BFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        elevation: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});