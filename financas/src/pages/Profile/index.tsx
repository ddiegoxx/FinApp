import React, { useContext, JSX } from 'react';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import {
  Container,
  Message,
  Name,
  NewLink,
  NewText,
  LogoutButton,
  LogoutText,
} from '../Profile/styles';
import Header from '../../components/Header';
import { AuthContext } from '../../contexts/auth';
import { AppDrawerParamList } from '../../routes/app.routes';

type ProfileNavigationProp = NavigationProp<AppDrawerParamList, 'Perfil'>;

export default function Profile(): JSX.Element {
  const context = useContext(AuthContext);
  const navigation = useNavigation<ProfileNavigationProp>();

  if (!context) {
    return <Message>Erro ao carregar perfil</Message>;
  }

  const { user, signOut } = context;

  async function handleSignOut(): Promise<void> {
    await signOut();
  }

  return (
    <Container>
      <Header title="Meu perfil" />

      <Message>Hey, bem vindo de volta!</Message>

      <Name numberOfLines={1}>{user && user.name}</Name>

      <NewLink onPress={() => navigation.navigate('Registrar')}>
        <NewText>Fazer registro</NewText>
      </NewLink>

      <LogoutButton onPress={handleSignOut}>
        <LogoutText>Sair</LogoutText>
      </LogoutButton>
    </Container>
  );
}