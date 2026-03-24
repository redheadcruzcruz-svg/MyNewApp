import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import {AuthProvider, useAuth} from './context/AuthContext';
import LoginScreen from './screens/LoginScreen';
import {ActivityIndicator} from 'react-native';
import HomeScreen from './screens/HomeScreen';
import AuthStack from './context/AuthStack';
import MainStack from './context/MainStack';
import { NavigationContainer } from '@react-navigation/native';

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Root />
      </NavigationContainer>
    </AuthProvider>
  );
}

const Root = () => {
  const {user, loading} = useAuth();
  if (loading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large"/>
      </View>
    );
  }

  return user ? <MainStack /> : <AuthStack />;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
  