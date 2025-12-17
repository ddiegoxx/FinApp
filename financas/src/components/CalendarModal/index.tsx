import React, { useState, JSX } from 'react';
import { TouchableWithoutFeedback, View } from 'react-native';
import { Calendar, LocaleConfig, DateData } from 'react-native-calendars';
import {
  Container,
  ButtonFilterText,
  ModalContent,
  ButtonFilter,
} from '../CalendarModal/styles';
import { ptBR } from '../CalendarModal/localeCalendar';

LocaleConfig.locales['pt-br'] = ptBR;
LocaleConfig.defaultLocale = 'pt-br';

interface CalendarModalProps {
  setVisible: () => void;
  handleFilter: (date: Date) => void;
}

interface MarkedDates {
  [date: string]: {
    selected: boolean;
    selectedColor: string;
    textColor: string;
  };
}

export default function CalendarModal({
  setVisible,
  handleFilter,
}: CalendarModalProps): JSX.Element {
  const [dateNow, setDateNow] = useState<Date>(new Date());
  const [markeddates, setMarkedDates] = useState<MarkedDates>({});

  function handleOnDayPress(date: DateData): void {
    setDateNow(new Date(date.dateString));

    const markedDay: MarkedDates = {
      [date.dateString]: {
        selected: true,
        selectedColor: '#3b3dbf',
        textColor: '#FFF',
      },
    };

    setMarkedDates(markedDay);
  }

  function handleFilterDate(): void {
    handleFilter(dateNow);
    setVisible();
  }

  return (
    <Container>
      <TouchableWithoutFeedback onPress={setVisible}>
        <View style={{ flex: 1 }} />
      </TouchableWithoutFeedback>

      <ModalContent>
        <Calendar
          onDayPress={handleOnDayPress}
          markedDates={markeddates}
          enableSwipeMonths={true}
          theme={{
            todayTextColor: '#FF0000',
            selectedDayBackgroundColor: '#00adf5',
            selectedDayTextColor: '#FFF',
          }}
        />

        <ButtonFilter onPress={handleFilterDate}>
          <ButtonFilterText>Filtrar</ButtonFilterText>
        </ButtonFilter>
      </ModalContent>
    </Container>
  );
}