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
  Button,
  ScrollView,
} from 'react-native';
import Toast from 'react-native-toast-message';
import {useAppContext} from '@/providers/context/context';
import DatePicker from 'react-native-date-picker';
import {COLORS, height, width} from '@/theme/theme.ts';
import CustomSelect from '@/components/CustomSelect.tsx';
import {
  useAcceptApplicationMutation,
  useAddCardMutation,
  useAddEventMutation,
  useEditCardMutation,
  useEditEventMutation,
  useGetEventIdQuery,
  useLazyFindProviderClientQuery,
  useRemoveEventMutation,
} from '@/services/slices/servicePorvider.ts';
import InputMask from '@/components/InputMask/InputMask.tsx';
import InputCardMask from '@/components/InputMask/InputCardMask.tsx';
import logoImage from '@/assets/image/Tuyona_logo_gold.png';

const CardListItem = ({cardData}) => {
  return (
    <Pressable
      onPress={event => {
        event.stopPropagation();
      }}
      style={styles.modalContainer}>
      <View
        style={{
          flexDirection: 'row',
          width: width - 110,
          justifyContent: 'space-between',
        }}>
        <Text style={styles.input}>{cardData.title}</Text>
        <Image
          source={logoImage}
          style={{
            width: 50,
            aspectRatio: 1,
          }}
        />
      </View>
      <View style={styles.wrapper}>
        <Text
          style={{fontSize: 26, color: COLORS.mainColor, textAlign: 'center'}}>
          {cardData.card_number}
        </Text>
      </View>
    </Pressable>
  );
};

export default CardListItem;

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
    justifyContent: 'space-between',
    overflow: 'hidden',
    marginVertical: 5,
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
    justifyContent: "center",
    paddingHorizontal: 8,
    marginBottom: 10,
  },
});
