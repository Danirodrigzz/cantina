import React from 'react'
import { View, Text, Button } from 'react-native'
import { useAuth } from '../contexts/AuthContext'

export default function StudentScreen() {
  const { user, logout } = useAuth()

  return (
    <View style={{flex:1,padding:20}}>
      <Text style={{fontSize:20,fontWeight:'600'}}>Bienvenido, {user?.name}</Text>
      <Text style={{marginTop:12}}>Pantalla de estudiante (demo)</Text>
      <View style={{marginTop:20}}>
        <Button title="Cerrar sesión" onPress={() => logout()} />
      </View>
    </View>
  )
}
