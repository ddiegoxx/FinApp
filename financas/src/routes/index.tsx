import React, { useContext, JSX } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { AuthContext } from '../contexts/auth';
import AuthRoutes from './auth.routes';
import AppRoutes from './app.routes';

export default function Routes(): JSX.Element {
  const context = useContext(AuthContext);

  if (!context) {
    return <ActivityIndicator size="large" />;
  }

  const { signed, loading } = context;

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#F0F4FF',
        }}
      >
        <ActivityIndicator size="large" color="#131313" />
      </View>
    );
  }

  return signed ? <AppRoutes /> : <AuthRoutes />;
}