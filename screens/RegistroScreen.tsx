import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { estilosGlobal } from '../styles/estilosGlobal';
import { supabase } from '../supabase/config';

export default function RegistroScreen({ navigation }: any) {
    const [correo, setCorreo] = useState('');
    const [contrasenia, setContrasenia] = useState('');
    const [edad, setEdad] = useState('');
    const [nick, setNick] = useState('');

    async function registro() {
        if (!correo || !contrasenia || !edad || !nick) {
            Alert.alert("Error", "Por favor completa todos los campos");
            return;
        }

        const { data, error } = await supabase.auth.signUp({
            email: correo,
            password: contrasenia,
        });

        if (error == null) {
            await guardarUsuario(data.user?.id as string);
            Alert.alert("Éxito", "Usuario registrado correctamente", [
                { text: "OK", onPress: () => navigation.navigate("Login") }
            ]);
        } else {
            Alert.alert("Error de registro", error.message);
        }
    }

    async function guardarUsuario(uid: string) {
        const { error } = await supabase
            .from('usuario')
            .insert({
                uuid: uid,
                correo: correo,
                edad: edad,
                nick: nick
            });
        if (error) {
            console.log(error);
        }
    }

    return (
        <View style={estilosGlobal.container}>
            <Text>Registro</Text>
            <TextInput
                placeholder="Correo"
                onChangeText={setCorreo}
                style={estilosGlobal.input}
                autoCapitalize="none"
            />
            <TextInput
                placeholder="Edad"
                onChangeText={setEdad}
                style={estilosGlobal.input}
                keyboardType="numeric"
            />
            <TextInput
                placeholder="Nick"
                onChangeText={setNick}
                style={estilosGlobal.input}
            />
            <TextInput
                placeholder="Contraseña"
                onChangeText={setContrasenia}
                style={estilosGlobal.input}
                secureTextEntry
            />
            <Button
                title='Registrarse'
                color="#841584"
                onPress={() => registro()} 
            />
        </View>
    );
}

const styles = StyleSheet.create({});