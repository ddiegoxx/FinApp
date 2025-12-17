import React, { JSX } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignIn from '../pages/Signin';
import SignUp from '../pages/SignUp';

export type AuthStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
};

const AuthStack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthRoutes(): JSX.Element {
  return (
    <AuthStack.Navigator>
      <AuthStack.Screen
        name="SignIn"
        component={SignIn}
        options={{
          headerShown: false,
        }}
      />

      <AuthStack.Screen
        name="SignUp"
        component={SignUp}
        options={{
          headerStyle: {
            backgroundColor: '#3b3dbf',
          },
          headerTintColor: '#FFF',
          headerTitle: 'Voltar',
          headerShadowVisible: true,
        }}
      />
    </AuthStack.Navigator>
  );
}
