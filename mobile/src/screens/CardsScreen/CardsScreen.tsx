import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {useGetCardsQuery} from '@/services/slices/servicePorvider.ts';
import {useAppContext} from '@/providers/context/context.tsx';
import {COLORS, height} from '@/theme/theme.ts';
import CardModal from './components/CardModal.tsx';
import CardListItem from './components/CardListItem.tsx';
import { useTranslation } from 'react-i18next';

const CardsScreen = () => {
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [cardModalData, setCardModalData] = useState(null);
  const {t} = useTranslation();
  const {providerId, accessToken} = useAppContext();
  const {data: cards, isLoading} = useGetCardsQuery({
    token: accessToken,
    partnerId: providerId,
  });
  if (isLoading) {
    return '';
  }

  return (
    <View>
      <ScrollView style={{paddingBottom: 100}}>
        <View style={styles.container}>
          {cards?.map(card => (
            <View>
              <CardListItem key={card.id} cardData={card} />
            </View>
          ))}
        </View>
        <View>
          <Pressable
            onPress={() => {
              setCardModalOpen(true);
            }}
            style={styles.button}>
            <Text style={styles.buttonText}>{t('addCard')}</Text>
          </Pressable>
        </View>
        <CardModal
          isModalVisible={cardModalOpen}
          setModalVisible={setCardModalOpen}
          cardData={cardModalData}
          providerId={providerId}
        />
      </ScrollView>
    </View>
  );
};

export default CardsScreen;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    // height: height - 200,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  button: {
    backgroundColor: COLORS.greenColor,
    height: 50,
    margin: 10,
    borderRadius: 8,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.mainColor,
    textAlign: 'center',
  },
});
