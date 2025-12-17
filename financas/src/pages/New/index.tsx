import React, { useState, useEffect, JSX } from 'react';
import {
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  SafeAreaView,
  View,
} from 'react-native';
import { useNavigation, useRoute, NavigationProp, RouteProp } from '@react-navigation/native';
import { format } from 'date-fns';
import { Background, Input, SubmitButton, SubmitText } from '../New/styles';
import Header from '../../components/Header';
import RegisterTypes from '../../components/RegisterTypes';
import api from '../../services/api';
import { AppDrawerParamList } from '../../routes/app.routes';
import { Movement } from '../../@types';

type NewNavigationProp = NavigationProp<AppDrawerParamList, 'Registrar'>;
type NewRouteProp = RouteProp<{ Registrar: { receive?: Movement } }, 'Registrar'>;

export default function New(): JSX.Element {
  const navigation = useNavigation<NewNavigationProp>();
  const route = useRoute<NewRouteProp>();
  const [labelInput, setLabelInput] = useState<string>('');
  const [valueInput, setValueInput] = useState<string>('');
  const [type, setType] = useState<'receita' | 'despesa'>('receita');
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    // Se passou uma movimentação para editar
    if (route.params?.receive) {
      const { receive } = route.params;
      console.log('📝 Carregando para edição:', receive);
      setLabelInput(receive.description);
      setValueInput(receive.value.toString());
      setType(receive.type as 'receita' | 'despesa');
      setEditingId(receive.id);
    } else {
      console.log('✨ Página Registrar aberta em modo CREATE');
      // Limpar campos ao abrir em modo create
      setLabelInput('');
      setValueInput('');
      setType('receita');
      setEditingId(null);
    }
  }, [route.params?.receive]);

  function handleSubmit(): void {
    console.log('🖱️ Botão Registrar clicado');
    console.log('📝 Descrição:', labelInput);
    console.log('💰 Valor:', valueInput);
    console.log('🏷️ Tipo:', type);
    
    Keyboard.dismiss();

    // Validar se há descrição
    if (!labelInput || labelInput.trim() === '') {
      console.log('❌ Validação falhou: descrição vazia');
      Alert.alert('Erro', 'Preencha a descrição');
      return;
    }

    // Validar se há valor válido
    const parsedValue = parseFloat(valueInput);
    console.log('🔢 Valor parseado:', parsedValue, 'isNaN:', isNaN(parsedValue));
    
    if (!valueInput || isNaN(parsedValue) || parsedValue <= 0) {
      console.log('❌ Validação falhou: valor inválido');
      Alert.alert('Erro', 'Insira um valor válido e maior que 0');
      return;
    }

    console.log('✅ Validações passaram, chamando handleAdd() diretamente');
    handleAdd();
  }

  async function handleAdd(): Promise<void> {
    console.log('🔄 handleAdd() iniciado');
    Keyboard.dismiss();

    try {
      const payload = {
        description: labelInput,
        value: Number(valueInput),
        type: type,
        date: format(new Date(), 'dd/MM/yyyy'),
      };

      console.log('📦 Payload pronto:', JSON.stringify(payload, null, 2));
      console.log('📤 Iniciando requisição POST para /receive...');

      const response = await api.post('/receive', payload);
      
      console.log('✅ SUCESSO! Resposta POST recebida:');
      console.log('ID:', response.data.id);
      console.log('Status:', response.status);
      console.log('Dados completos:', response.data);
      
      Alert.alert('Sucesso', 'Movimentação registrada com sucesso!');

      setLabelInput('');
      setValueInput('');
      setType('receita');
      setEditingId(null);
      
      console.log('✨ Navegando para Home...');
      navigation.navigate('Home');
    } catch (err: any) {
      console.error('❌ ERRO NA REQUISIÇÃO');
      console.error('Tipo de erro:', err.constructor.name);
      console.error('Mensagem:', err.message);
      
      if (err.response) {
        console.error('Status HTTP:', err.response.status);
        console.error('Headers:', err.response.headers);
        console.error('Dados do erro:', err.response.data);
      } else if (err.request) {
        console.error('Requisição enviada mas sem resposta:', err.request);
      } else {
        console.error('Erro ao preparar requisição:', err.message);
      }
      
      console.error('Config:', err.config);
      
      const errorMessage = err.response?.data?.message || err.message || 'Não foi possível processar o registro';
      Alert.alert('Erro', errorMessage);
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <Background>
        <Header title={editingId ? 'Editando' : 'Registrando'} />

        <SafeAreaView style={{ marginTop: 14, alignItems: 'center' }}>
          <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
            <View style={{ width: '100%', alignItems: 'center' }}>
              <Input
                placeholder="Descrição desse registro"
                value={labelInput}
                onChangeText={(text: string) => setLabelInput(text)}
              />

              <Input
                placeholder="Valor desejado"
                keyboardType="numeric"
                value={valueInput}
                onChangeText={(text: string) => setValueInput(text)}
              />

              <RegisterTypes
                type={type}
                sendTypeChanged={(item: 'receita' | 'despesa') => setType(item)}
              />
            </View>
          </TouchableWithoutFeedback>

          <SubmitButton onPress={handleSubmit} activeOpacity={0.7}>
            <SubmitText>Registrar</SubmitText>
          </SubmitButton>
        </SafeAreaView>
      </Background>
    </View>
  );
}