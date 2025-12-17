import React, { useMemo, JSX } from 'react';
import { Container, Label, Balance } from '../Balaceltem/styles';
import { Balance as BalanceType } from '../../@types';

interface BalanceItemProps {
  data: BalanceType;
}

interface LabelInfo {
  label: string;
  color: string;
}

export default function BalanceItem({ data }: BalanceItemProps): JSX.Element {
  const labelName = useMemo((): LabelInfo => {
    switch (data.tag) {
      case 'saldo':
        return {
          label: 'Saldo atual',
          color: '3b3dbf',
        };
      case 'receita':
        return {
          label: 'Entradas de hoje',
          color: '00b94a',
        };
      case 'despesa':
        return {
          label: 'Saidas de hoje',
          color: 'EF463a',
        };
      default:
        return {
          label: 'Saldo',
          color: '3b3dbf',
        };
    }
  }, [data]);

  return (
    <Container bg={labelName.color}>
      <Label>{labelName.label}</Label>
      <Balance>R$ {data.saldo}</Balance>
    </Container>
  );
}