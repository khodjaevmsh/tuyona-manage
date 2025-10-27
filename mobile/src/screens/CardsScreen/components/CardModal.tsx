import React, {useEffect, useState} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Pressable,
  Button, ScrollView,
} from 'react-native';
import Toast from 'react-native-toast-message';
import {useAppContext} from '@/providers/context/context';
import DatePicker from 'react-native-date-picker';
import {COLORS, height, width} from '@/theme/theme.ts';
import CustomSelect from '@/components/CustomSelect.tsx';
import {
  useAcceptApplicationMutation, useAddCardMutation,
  useAddEventMutation, useEditCardMutation,
  useEditEventMutation,
  useGetEventIdQuery,
  useLazyFindProviderClientQuery,
  useRemoveEventMutation,
} from '@/services/slices/servicePorvider.ts';
import InputMask from "@/components/InputMask/InputMask.tsx";
import InputCardMask from "@/components/InputMask/InputCardMask.tsx";
import logoImage from '@/assets/image/Tuyona_logo_gold.png'
import { useTranslation } from 'react-i18next';

const cardModal = (
  {
    providerId,
    cardData,
    isModalVisible,
    setModalVisible,
  }
) => {
  const [isContentVisible, setIsContentVisible] = useState(false);
  const {accessToken} = useAppContext();
  const {t} = useTranslation();
  const [cardNumber, setCardNumber] = useState('');
  const [cardTitle, setCardTitle] = useState(t('myCard'))

  const [addCard, {}] = useAddCardMutation();
  const [editCard, {}] = useEditCardMutation();

  useEffect(() => {
    setCardNumber(cardData?.card_number)
  }, [cardData]);

  const closeModal = () => {
    setCardNumber('');
    setModalVisible(false);
  };

  const addCardHandler = async () => {
    if (!accessToken) {
      Toast.show({
        type: 'info',
        text1: t('logIn'),
        text2: t('youNotAuthorized'),
      });
      return;
    }
    if (cardData) {
      try {
        await editCard({
          body: {
            title: cardTitle,
            card_number: cardNumber,
            service_provider: providerId,
          },
          id: cardData?.id,
          token: accessToken,
        }).unwrap();

        Toast.show({
          type: 'success',
          text1: t('Successfully'),
          text2: t('requestSuccessfullySubmitted'),
        });

        setModalVisible(false);
      } catch (error) {
        console.error(JSON.stringify(error, 2));
        Toast.show({
          type: 'error',
          text1: t('error'),
          text2: t('failedSendRequest'),
        });
      }
      return;
    }
    try {
      await addCard({
        body: {
          title: cardTitle,
          card_number: cardNumber,
          service_provider: providerId,
        },
        token: accessToken,
      }).unwrap();

      Toast.show({
        type: 'success',
        text1: t('Successfully'),
        text2: t('requestSuccessfullySubmitted'),
      });

      setModalVisible(false);
    } catch (error) {
      console.error(JSON.stringify(error, 2));
      Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('failedSendRequest'),
      });
    }
    return;
  };
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isModalVisible}
      onRequestClose={closeModal}>
      <Pressable
        style={styles.modalBackground}
        onPress={closeModal} // Закрытие модального окна
      >
        <ScrollView contentContainerStyle={{
          gap: 10,
          justifyContent: 'center',
          alignItems: 'center',
          paddingVertical: 50,
          paddingHorizontal: 30
        }}>
          <Pressable
            onPress={event => {
              event.stopPropagation();
            }}
            style={styles.modalContainer}>
            {/*<View style={{*/}
            {/*  position: 'absolute',*/}
            {/*  backgroundColor: COLORS.mainColor,*/}
            {/*  height: 200,*/}
            {/*  transform: "rotate(20deg)",*/}
            {/*  width: width*/}
            {/*}}></View>*/}
            {/* Услуга */}
            <View style={{
              flexDirection: 'row',
              width: width - 110,
              justifyContent: 'space-between'
            }}>
              <TextInput
                style={[styles.input]}
                placeholder={t('cardName')}
                value={cardTitle}
                onChangeText={setCardTitle}
              />
              <Image source={logoImage} style={{
                width: 50,
                aspectRatio: 1
              }} />
            </View>
            <View style={styles.wrapper}>
              <InputCardMask setCardNumber={setCardNumber}
                         defaultValue={cardData?.card_number}/>
            </View>
          </Pressable>
          <View style={{flexDirection: 'row', width: '100%', gap: 10}}>
            <TouchableOpacity
              style={styles.button}
              onPress={addCardHandler}>
              <Text style={{color: COLORS.mainColor}}>{t('edit')}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </Pressable>
    </Modal>
  );
};

export default cardModal;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  modalContainer: {
    flexDirection: 'column',
    width: '100%',
    backgroundColor: COLORS.redColor,
    borderRadius: 16,
    padding: 20,
    minHeight: 220,
    justifyContent: "space-between",
    overflow: 'hidden'
  },
  modalHeaderContainer: {
    width: '100%',
    minHeight: 150,
    backgroundColor: 'white',
    borderRadius: 16,
  },
  header: {
    height: 64,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00AF9E',
    borderTopEndRadius: 16,
    borderTopStartRadius: 16,
  },
  headerText: {
    fontSize: 20,
    textAlign: 'center',
    color: '#fff',
  },
  serviceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 10,
  },
  serviceDetails: {
    flex: 1,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  servicePrice: {
    fontSize: 16,
    color: '#FF0000',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  inputGroup: {
    flex: 1,
    marginRight: 10,
  },
  label: {
    fontSize: 14,
    marginBottom: 5,
    color: COLORS.redColor,
  },
  input: {
    borderWidth: 0,
    borderColor: COLORS.redColor,
    color: COLORS.mainColor,
    borderRadius: 12,
    padding: 10,
    fontSize: 18,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  commentSection: {
    marginTop: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#00AF9E',
    flex: 1,
    display: 'flex',
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  wrapper: {
    marginBottom: 10,
  },
});
