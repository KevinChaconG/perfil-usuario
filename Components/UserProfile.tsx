import React from 'react'
import {View, Text} from 'react-native'
import {User} from '../Models/User'
import UserHeader from './UserHeader'
import UserDetails from './UserDetails'


export default function UserProfile(prop: User) {
  return (

    <View>

        <UserHeader nombre={prop.nombre} ocupacion={prop.ocupacion}></UserHeader>
        <UserDetails edad={prop.edad} ciudad={prop.ciudad}></UserDetails>

    </View>

  )
}
