import { Button, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { estilosGlobal } from '../styles/estilosGlobal'
import { supabase } from '../supabase/config'
import * as SecureStore from 'expo-secure-store'

export default function LeerScreen({ navigation }: any) {
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    cargarDatosUsuario();
  }, []);

  async function cargarDatosUsuario() {
    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData.session?.user;
    if (user) {
      setUserData(user);
    }
  }

  async function cerrarSesion() {
    await supabase.auth.signOut();
    await SecureStore.deleteItemAsync('tokenAuth');
    navigation.replace("Login");
  }

  return (
    <View style={[estilosGlobal.container, { flex: 1, paddingHorizontal: 20, paddingTop: 40, paddingBottom: 80 }]}>
      <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 15, color: '#fff' }}>Datos de Usuario</Text>

      {userData ? (
        <View style={{ marginBottom: 20 }}>
          <Text style={{ color: '#ccc' }}>Correo: {userData.email}</Text>
          <Text style={{ color: '#ccc' }}>Creado: {new Date(userData.created_at).toLocaleString()}</Text>
        </View>
      ) : (
        <Text style={{ color: '#ccc' }}>No hay sesión activa</Text>
      )}

      <View style={{ width: '100%', marginTop: 20 }}>
        <Button title="Cerrar Sesión (Logout)" color="red" onPress={cerrarSesion} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({})
