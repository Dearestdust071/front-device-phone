import React from 'react';
import { Pressable, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function RootLayout() {

  const styles = StyleSheet.create( {
    titulo:{
      fontSize:30,
      fontWeight:'600',
      textAlign:'center',
      marginTop:30
    },
     input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  })

const [servicio, onChangeText] = React.useState('Useless Text');
  const [paciente, onChangeNumber] = React.useState('');

  const [informacion, setInfo] = React.useState<string[]>([]);


  const guardarInfo = () => {
    const nuevaEntrada = `${paciente} va a ${servicio}` 
    setInfo(informacion => [...informacion, nuevaEntrada])
    console.log(informacion);
    
  }
  

  const funcionNueva = () => {
    console.log("Diste click en la consola amigo")
  }  

  return (
<>
 <SafeAreaView>
      <Text style={styles.titulo}>Hola mundo</Text>
      

        <Text style={styles.titulo}>Servicio</Text>
        <TextInput
          style={styles.input}
          onChangeText={onChangeText}
          value={servicio}
          placeholder="Radiografias"
        />


         <Text style={styles.titulo}>Paciente</Text>
        <TextInput
          style={styles.input}
          onChangeText={onChangeNumber}
          value={paciente}
          placeholder="Pepe el grillo"
        />


        <Text>

        </Text>

        <Pressable onPress={guardarInfo}>
          <Text>Nueva Cita</Text>
        </Pressable>

      {/* 
      Vamos a buscar un ocmponente que sea un input, 
      crear titulo, servicio e input del servicio
      Crear titulo paciente e input del paciente
      */}
    </SafeAreaView>
</>
  );
}
