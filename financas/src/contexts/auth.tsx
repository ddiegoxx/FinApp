import React, { createContext, useState, useEffect, ReactNode, JSX } from 'react';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';
import { User, AuthContextType } from '../@types';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

interface LoginResponse {
  id: string;
  name: string;
  token: string;
  email: string;
}

type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  Home: undefined;
};

export default function AuthProvider({ children }: AuthProviderProps): JSX.Element {
  const [user, setUser] = useState<User | null>(null);
  const [loadingAuth, setLoadingAuth] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  useEffect(() => {
    async function loadStorage(): Promise<void> {
      const storageUser = await AsyncStorage.getItem('@finToken');

      if (storageUser) {
        try {
          const response = await api.get('/me', {
            headers: {
              Authorization: `Bearer ${storageUser}`,
            },
          });

          api.defaults.headers.common['Authorization'] = `Bearer ${storageUser}`;
          setUser(response.data);
        } catch (err) {
          setUser(null);
        }
      }

      setLoading(false);
    }

    loadStorage();
  }, []);

  async function signUp(email: string, password: string, nome: string): Promise<void> {
    setLoadingAuth(true);

    try {
      await api.post('/users', {
        name: nome,
        password: password,
        email: email,
      });

      setLoadingAuth(false);
      navigation.goBack();
    } catch (err) {
      console.log('ERRO AO CADASTRAR', err);
      setLoadingAuth(false);
    }
  }

  async function signIn(email: string, password: string): Promise<void> {
    setLoadingAuth(true);

    try {
      const response = await api.post<LoginResponse>('/login', {
        email: email,
        password: password,
      });

      const { id, name, token } = response.data;

      await AsyncStorage.setItem('@finToken', token);

      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      console.log('🔐 Token configurado:', token.substring(0, 20) + '...');

      setUser({
        id,
        name,
        email,
      });

      setLoadingAuth(false);
    } catch (err) {
      console.log('ERRO AO LOGAR', err);
      setLoadingAuth(false);
    }
  }

  async function signOut(): Promise<void> {
    await AsyncStorage.clear();
    setUser(null);
  }

  const value: AuthContextType = {
    signed: !!user,
    user,
    signUp,
    signIn,
    signOut,
    loadingAuth,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}