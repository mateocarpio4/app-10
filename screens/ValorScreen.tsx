import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { estilosGlobal } from '../styles/estilosGlobal'
import { supabase } from '../supabase/config'

export default function ValorScreen() {
  const [totalInversion, setTotalInversion] = useState(0);

  useEffect(() => {
    calcularInversion();
  }, []);

  async function calcularInversion() {
    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData.session?.user;

    if (user) {
      const { data, error } = await supabase
        .from('juegos')
        .select('precio, stock')
        .eq('usuario_id', user.id);

      if (!error && data) {
        let sumaTotal = 0;
        data.forEach((juego: any) => {
          sumaTotal += (Number(juego.precio) * Number(juego.stock));
        });
        setTotalInversion(sumaTotal);
      }
    }
  }

  return (
    <View style={estilosGlobal.container}>
      <Text>Costo Total de Inversión</Text>
      <Text style={{ fontSize: 30, fontWeight: 'bold', color: '#00FF88', marginTop: 20 }}>
        ${totalInversion.toFixed(2)}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({})