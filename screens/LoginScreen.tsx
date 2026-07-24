import { Alert, Button, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { estilosGlobal } from '../styles/estilosGlobal';
import { supabase } from '../supabase/config';
//BIOMETRIA
import * as LocalAuthentication from 'expo-local-authentication';

import * as SecureStore from 'expo-secure-store';

export default function LoginScreen({ navigation }: any) {
  const [correo, setCorreo] = useState('');
  const [contrasenia, setContrasenia] = useState('');


  async function login() {
    if (!correo || !contrasenia) {
      Alert.alert("Campos vacíos", "Ingresa tu correo y contraseña");
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: correo,
      password: contrasenia,
    });

    if (error == null) {
      sesionActiva(data.session.access_token)
      navigation.navigate("Tabs");
    } else {
      Alert.alert("Error de acceso", "Correo o contraseña incorrectos");
    }
  }

  async function autenticarHuella() {
    const resultado = await LocalAuthentication.authenticateAsync({
      promptMessage: "Ingresa huella digital",
      disableDeviceFallback: true
    })

    if ( resultado.success){
      navigation.navigate("Tabs")
    }
  }

  //VERIFICA TOKEN DE SESION ACTIVA
  async function sesionActiva(token: string) {
    await SecureStore.setItemAsync('tokenAuth', token)
  }

  //VERIFICA SI HAY CUENTA ACTIVA
  async function revisarBiometria()  {
    const token = await SecureStore.getItemAsync('tokenAuth')

    if(!token){
      return false
    }
    autenticarHuella()
  }

  async function cargar(){
    const { data, error } = await supabase.auth.getSession()
    console.log(data);
  }

  useEffect(() => {
    revisarBiometria()
    cargar()
  }, [])
  


  return (
    <View style={estilosGlobal.container}>
      <Text>Login</Text>
      <TextInput
        placeholder="Correo"
        onChangeText={setCorreo}
        style={estilosGlobal.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Contraseña"
        onChangeText={setContrasenia}
        style={estilosGlobal.input}
      />

      <Button title='Iniciar Sesión' onPress={() => login()} />

      <Text style={{ marginTop: 15, color: 'blue' }} onPress={() => navigation.navigate('Registro')}>
        ¿No tienes cuenta? Regístrate aquí
      </Text>

      <TouchableOpacity onPress={autenticarHuella}>
        <Image style={styles.img} source={require("../assets/images/huella.png")} />
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  img: {
    height: 60,
    width: 60,
    margin: 100
  }
});