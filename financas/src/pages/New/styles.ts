import styled from 'styled-components/native';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';

export const Background = styled(View)`
  flex: 1;
  background-color: #F0F4FF;
`;

export const Input = styled(TextInput).attrs({
  placeholderTextColor: '#999',
})`
  height: 50px;
  width: 90%;
  background-color: #FFF;
  font-size: 17px;
  padding: 0 8px;
  margin-bottom: 14px;
  border-radius: 4px;
`;

export const SubmitButton = styled(TouchableOpacity)`
  width: 90%;
  height: 50px;
  align-items: center;
  justify-content: center;
  background-color: #00b94a;
  border-radius: 4px;
`;

export const SubmitText = styled(Text)`
  color: #FFF;
  font-size: 21px;
  font-weight: bold;
`;