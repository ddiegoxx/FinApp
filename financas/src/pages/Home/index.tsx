import React, { useContext, useEffect, useState, JSX } from 'react';
import { TouchableOpacity, Modal, FlatList, View } from 'react-native';
import { useIsFocused, useFocusEffect, useNavigation, NavigationProp } from '@react-navigation/native';
import { format } from 'date-fns';
import { MaterialIcons } from '@expo/vector-icons';
const Icon = MaterialIcons;
import { AuthContext } from '../../contexts/auth';
import Header from '../../components/Header';
import BalanceItem from '../../components/Balaceltem';
import HistoricoList from '../../components/HistoricoList';
import CalendarModal from '../../components/CalendarModal';
import api from '../../services/api';
import { Background, ListBalance, Area, Title, List } from './styles';
import { Balance, Movement } from '../../@types';
import { AppDrawerParamList } from '../../routes/app.routes';

type HomeNavigationProp = NavigationProp<AppDrawerParamList, 'Home'>;

export default function Home(): JSX.Element {
  const isFocused = useIsFocused();
  const navigation = useNavigation<HomeNavigationProp>();
  const [listBalance, setListBalance] = useState<Balance[]>([]);
  const [movements, setMovements] = useState<Movement[]>([]);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [dateMovements, setDateMovements] = useState<Date>(new Date());
  const [refreshKey, setRefreshKey] = useState<number>(0);

  // Usar useFocusEffect para garantir refresh quando a tela recebe foco
  useFocusEffect(
    React.useCallback(() => {
      console.log('🔄 Home recebeu foco - recarregando dados');
      setRefreshKey(prev => prev + 1);
    }, [])
  );

  useEffect(() => {
    let isActive = true;

    async function getMovements(): Promise<void> {
      const date = new Date(dateMovements);
      const onlyDate = date.valueOf() + date.getTimezoneOffset() * 60 * 1000;
      const dateFormated = format(onlyDate, 'dd/MM/yyyy');

      try {
        console.log(`📥 Buscando movimentações para ${dateFormated}...`);
        const [receivesRes, balanceRes] = await Promise.all([
          api.get<Movement[]>('/receives', {
            params: {
              date: dateFormated,
            },
          }),
          api.get<Balance[]>('/balance', {
            params: {
              date: dateFormated,
            },
          }),
        ]);

        if (isActive) {
          console.log(`✅ ${receivesRes.data.length} movimentações carregadas`);
          setMovements(receivesRes.data);
          setListBalance(balanceRes.data);
        }
      } catch (err) {
        console.log('Erro ao buscar movimentações', err);
      }
    }

    getMovements();

    return () => {
      isActive = false;
    };
  }, [isFocused, dateMovements, refreshKey]);

  async function handleDelete(id: string): Promise<void> {
    try {
      await api.delete('/receives/delete', {
        params: {
          item_id: id,
        },
      });

      setDateMovements(new Date());
    } catch (err) {
      console.log('Erro ao deletar', err);
    }
  }

  function filterDateMovements(dateSelected: Date): void {
    setDateMovements(dateSelected);
  }

  return (
    <Background>
      <Header title="Minhas movimentações" />

      <ListBalance
        data={listBalance}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item: Balance) => item.tag}
        renderItem={({ item }: { item: Balance }) => <BalanceItem data={item} />}
      />

      <Area>
        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <Icon name="event" color="#121212" size={30} />
        </TouchableOpacity>
        <Title>Ultimas movimentações</Title>
      </Area>

      <List
        data={movements}
        keyExtractor={(item: Movement) => item.id}
        renderItem={({ item }: { item: Movement }) => (
          <HistoricoList data={item} deleteItem={handleDelete} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      <Modal visible={modalVisible} animationType="fade" transparent={true}>
        <CalendarModal
          setVisible={() => setModalVisible(false)}
          handleFilter={filterDateMovements}
        />
      </Modal>

      <TouchableOpacity 
        style={{
          position: 'absolute',
          bottom: 30,
          right: 30,
          width: 60,
          height: 60,
          borderRadius: 30,
          backgroundColor: '#00b4d8',
          justifyContent: 'center',
          alignItems: 'center',
          elevation: 5,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
        }}
        onPress={() => navigation.navigate('Registrar')}
      >
        <Icon name="add" color="#FFF" size={32} />
      </TouchableOpacity>
    </Background>
  );
}