import React, {JSX} from 'react';
import { MaterialIcons } from '@expo/vector-icons';
const Icon = MaterialIcons;
import { useNavigation } from '@react-navigation/native';
import { Container, Title, ButtonMenu } from '../Header/styles';

interface HeaderProps {
  title?: string;
}

export default function Header({ title }: HeaderProps): JSX.Element {
  const navigation = useNavigation();

  return (
    <Container>
      <ButtonMenu
        onPress={() => {
          if (navigation.canGoBack()) {
            navigation.openDrawer?.();
          }
        }}
      >
        <Icon name="menu" size={35} color="#121212" />
      </ButtonMenu>

      {title && <Title>{title}</Title>}
    </Container>
  );
}