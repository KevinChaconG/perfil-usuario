import React from 'react'
import {View, Text} from 'react-native'


export default function UserDetails(prop: {edad:number; ciudad:string})  {
  return (

    <View>
        <Text>
            <Text>{prop.edad}</Text>
            <Text>{prop.ciudad}</Text>

        </Text>
    </View>

  )
}
