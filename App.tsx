import 'react-native-gesture-handler';
import React, {JSX} from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import Routes from './financas/src/routes';
import AuthProvider from './financas/src/contexts/auth';

export default function App(): JSX.Element {
  return (
    <NavigationContainer>
      <AuthProvider>
        <StatusBar backgroundColor="#F0F4FF" barStyle="dark-content" />
        <Routes />
      </AuthProvider>
    </NavigationContainer>
  );
}
