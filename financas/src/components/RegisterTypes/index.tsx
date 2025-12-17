import React, { useState, JSX } from 'react';
import { Feather } from '@expo/vector-icons';

import {
  RegisterContainer,
  RegisterTypeButton,
  RegisterLabel,
} from '../RegisterTypes/styles';

interface RegisterTypesProps {
  type: 'receita' | 'despesa';
  sendTypeChanged: (type: 'receita' | 'despesa') => void;
}

export default function RegisterTypes({
  type,
  sendTypeChanged,
}: RegisterTypesProps): JSX.Element {
  const [typeChecked, setTypeChecked] = useState<'receita' | 'despesa'>(type);

  function changeType(name: 'receita' | 'despesa'): void {
    setTypeChecked(name);
    sendTypeChanged(name);
  }

  return (
    <RegisterContainer>
      <RegisterTypeButton
        checked={typeChecked === 'receita'}
        onPress={() => changeType('receita')}
      >
        <Feather name="arrow-up" size={25} color="#121212" />
        <RegisterLabel>Receita</RegisterLabel>
      </RegisterTypeButton>

      <RegisterTypeButton
        checked={typeChecked === 'despesa'}
        onPress={() => changeType('despesa')}
      >
        <Feather name="arrow-down" size={25} color="#121212" />
        <RegisterLabel>Despesa</RegisterLabel>
      </RegisterTypeButton>
    </RegisterContainer>
  );
}