import { Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState, useEffect } from 'react'
import { estilosGlobal } from '../styles/estilosGlobal'
import { supabase } from '../supabase/config'

export default function GuardarScreen() {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [juegos, setJuegos] = useState<any[]>([]);

  useEffect(() => {
    cargarJuegosUsuario();
  }, []);

  async function cargarJuegosUsuario() {
    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData.session?.user;

    if (user) {
      const { data, error } = await supabase
        .from('juegos')
        .select('*')
        .eq('usuario_id', user.id);

      if (error) {
        console.log(error);
      } else {
        setJuegos(data || []);
      }
    }
  }

  async function guardarJuego() {
    if (!nombre || !precio || !stock || !descripcion) {
      Alert.alert("Error", "Completa todos los campos");
      return;
    }

    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData.session?.user;

    if (!user) {
      Alert.alert("Error", "No hay sesión activa");
      return;
    }

    const { error } = await supabase
      .from('juegos')
      .insert({
        nombre: nombre,
        precio: parseFloat(precio),
        stock: parseInt(stock),
        descripcion: descripcion,
        usuario_id: user.id
      });

    if (error) {
      Alert.alert("Error", error.message);
    } else {
      Alert.alert("Éxito", "Videojuego guardado correctamente");
      setNombre('');
      setPrecio('');
      setStock('');
      setDescripcion('');

      cargarJuegosUsuario();
    }
  }

  return (
    <View style={estilosGlobal.container}>
      <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 15, color: '#fff' }}>Guardar Videojuego</Text>

      <TextInput placeholder="Nombre VideoJuego" value={nombre} onChangeText={setNombre} style={estilosGlobal.input} />
      <TextInput placeholder="Precio" value={precio} onChangeText={setPrecio} style={estilosGlobal.input} keyboardType="numeric" />
      <TextInput placeholder="Stock" value={stock} onChangeText={setStock} style={estilosGlobal.input} keyboardType="numeric" />
      <TextInput placeholder="Descripcion" value={descripcion} onChangeText={setDescripcion} style={estilosGlobal.input} />

      <Button title="Guardar Juego" color="#841584" onPress={guardarJuego} />


      <FlatList
        data={juegos}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={{ padding: 12, marginVertical: 6, borderWidth: 1, borderColor: '#444', borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.05)' }}>
            <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#fff' }}>{item.nombre}</Text>
            <Text style={{ color: '#ccc' }}>Precio: ${item.precio} | Stock: {item.stock}</Text>
            <Text style={{ color: '#ccc' }}>Descripción: {item.descripcion}</Text>
          </View>
        )}
        style={{ marginTop: 20, width: '100%' }}
      />
    </View>
  )
}

const styles = StyleSheet.create({})