import React from 'react'
import {View, Text} from 'react-native'


export default function UserHeader(prop: {nombre:string; ocupacion:string}) {

  return (

    <View>
        <Text>{prop.nombre}</Text>
        <Text>{prop.ocupacion}</Text>
    </View>

  )
}
