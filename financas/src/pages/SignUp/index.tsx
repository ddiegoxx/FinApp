import React, { useState, useContext, JSX } from 'react';
import { Platform, ActivityIndicator, Alert } from 'react-native';
import {
  Background,
  Container,
  AreaInput,
  Input,
  SubmitButton,
  SubmitText,
} from '../Signin/styles';
import { AuthContext } from '../../contexts/auth';

export default function SignUp(): JSX.Element {
  const context = useContext(AuthContext);
  const [nome, setNome] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  if (!context) {
    return <ActivityIndicator size="large" />;
  }

  const { signUp, loadingAuth } = context;

  async function handleSignUp(): Promise<void> {
    if (nome === '' || email === '' || password === '') {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    await signUp(email, password, nome);
  }

  return (
    <Background>
      <Container
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        enabled
      >
        <AreaInput>
          <Input
            placeholder="Nome"
            value={nome}
            onChangeText={(text) => setNome(text)}
          />
        </AreaInput>

        <AreaInput>
          <Input
            placeholder="Seu email"
            value={email}
            onChangeText={(text) => setEmail(text)}
          />
        </AreaInput>

        <AreaInput>
          <Input
            placeholder="Sua senha"
            value={password}
            onChangeText={(text) => setPassword(text)}
            secureTextEntry={true}
          />
        </AreaInput>

        <SubmitButton onPress={handleSignUp}>
          {loadingAuth ? (
            <ActivityIndicator size={20} color="#FFF" />
          ) : (
            <SubmitText>Cadastrar</SubmitText>
          )}
        </SubmitButton>
      </Container>
    </Background>
  );
}