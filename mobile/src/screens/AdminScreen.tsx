import React from 'react'
import { View, Text, Button } from 'react-native'
import { useAuth } from '../contexts/AuthContext'

export default function AdminScreen() {
  const { user, logout } = useAuth()

  return (
    <View style={{flex:1,padding:20}}>
      <Text style={{fontSize:20,fontWeight:'600'}}>Panel de administrador</Text>
      <Text style={{marginTop:12}}>Usuario: {user?.name}</Text>
      <View style={{marginTop:20}}>
        <Button title="Cerrar sesión" onPress={() => logout()} />
      </View>
    </View>
  )
}
