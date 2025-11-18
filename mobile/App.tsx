import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { AuthProvider, useAuth } from './src/contexts/AuthContext'
import LoginScreen from './src/screens/LoginScreen'
import StudentScreen from './src/screens/StudentScreen'
import AdminScreen from './src/screens/AdminScreen'
import { View, ActivityIndicator } from 'react-native'

const Stack = createNativeStackNavigator()

function AppContent() {
  const { user, isInitializing, isAuthenticated } = useAuth()

  if (isInitializing) {
    return (
      <View style={{flex:1,alignItems:'center',justifyContent:'center'}}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  if (!isAuthenticated || !user) {
    return (
      <Stack.Navigator>
        <Stack.Screen name="Login" component={LoginScreen} options={{headerShown:false}} />
      </Stack.Navigator>
    )
  }

  return (
    <Stack.Navigator>
      {user.role === 'admin' ? (
        <Stack.Screen name="Admin" component={AdminScreen} options={{headerTitle:'Admin'}} />
      ) : (
        <Stack.Screen name="Student" component={StudentScreen} options={{headerTitle:'Estudiante'}} />
      )}
    </Stack.Navigator>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <AppContent />
      </NavigationContainer>
    </AuthProvider>
  )
}
