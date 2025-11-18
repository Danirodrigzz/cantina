import React, { useState } from 'react'
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native'
import { useAuth } from '../contexts/AuthContext'

export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()

  const doLogin = async () => {
    setLoading(true)
    try {
      const ok = await login(email, password)
      if (!ok) {
        Alert.alert('Error', 'Credenciales incorrectas')
      }
    } catch (err) {
      Alert.alert('Error', 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cantina Escolar</Text>
      <TextInput
        style={styles.input}
        placeholder="correo@ejemplo.com"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Button title={loading ? 'Iniciando...' : 'Iniciar sesión'} onPress={doLogin} disabled={loading} />
      <View style={{marginTop:16}}>
        <Text style={{color:'#666'}}>Cuentas de prueba:</Text>
        <Text style={{color:'#000'}}>estudiante@cantina.ve / password</Text>
        <Text style={{color:'#000'}}>admin@cantina.ve / password</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, justifyContent:'center' },
  title: { fontSize:28, fontWeight:'700', textAlign:'center', marginBottom:24 },
  input: { borderWidth:1, borderColor:'#ddd', padding:12, borderRadius:8, marginBottom:12 }
})
