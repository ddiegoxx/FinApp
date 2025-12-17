import React, {JSX} from 'react';
import { TouchableWithoutFeedback, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation, NavigationProp } from '@react-navigation/native';
const Icon = MaterialIcons;
import { Container, Tipo, TipoText, IconView, ValorText } from '../HistoricoList/styels';
import { Movement } from '../../@types';
import { AppDrawerParamList } from '../../routes/app.routes';

interface HistoricoListProps {
  data: Movement;
  deleteItem: (id: string) => Promise<void>;
}

type HistoricoNavigationProp = NavigationProp<AppDrawerParamList, 'Registrar'>;

export default function HistoricoList({
  data,
  deleteItem,
}: HistoricoListProps): JSX.Element {
  const navigation = useNavigation<HistoricoNavigationProp>();

  function handleDeleteItem(): void {
    Alert.alert(
      'Atenção',
      'Você tem certeza que deseja deletar esse registro?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Continuar',
          onPress: () => deleteItem(data.id),
        },
      ]
    );
  }

  function handleEditItem(): void {
    navigation.navigate('Registrar', { receive: data });
  }

  return (
    <TouchableWithoutFeedback onPress={handleEditItem} onLongPress={handleDeleteItem}>
      <Container>
        <Tipo>
          <IconView tipo={data.type}>
            <Icon
              name={data.type === 'despesa' ? 'arrow-downward' : 'arrow-upward'}
              size={20}
              color="#FFF"
            />
            <TipoText>{data.type}</TipoText>
          </IconView>
        </Tipo>

        <ValorText>R$ {data.value}</ValorText>
      </Container>
    </TouchableWithoutFeedback>
  );
}