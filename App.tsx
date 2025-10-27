import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { User } from './Models/User';

export default function App() {

  let listaUsuarios:User[]=[{
    nombre:'Kevin Chacon',
    edad:30,
    ocupacion: 'Administrador de Sistema',
    ciudad:'San Pedro Sula'
  },{
    nombre:'Alejandra Erazo',
    edad:30,
    ocupacion: 'Gerente de Tienda',
    ciudad:'Harrisburg'
  },{
    nombre:'Mario Valladares',
    edad:30,
    ocupacion: 'Ingeniero Eléctrico',
    ciudad:'Sao Paulo'
  }]


  return (
    <View style={styles.container}>
      <Text>Lista de Usuarios</Text>
      <StatusBar style="auto" />

      {
        listaUsuarios.map((item)=>(
          <View key={item.nombre}> 

          <Text>Nombre Completo: {item.nombre}</Text>
          <Text>Edad: {item.edad}</Text>
          <Text>Ocupación: {item.ocupacion}</Text>
          <Text>Ciudad: {item.ciudad}</Text>

          </View>

        ))
      }



    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
