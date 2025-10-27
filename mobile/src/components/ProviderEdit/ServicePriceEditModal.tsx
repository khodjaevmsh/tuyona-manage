import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  ScrollView,
  ActivityIndicator, Dimensions,
} from 'react-native';
import {COLORS} from '@/theme/theme.ts';

import {useGetServiceQuery} from '@/services/slices/servicePorvider.ts';
import {useAppContext} from '@/providers/context/context.tsx';
import CityPriceEdit from './CityPriceEdit.tsx';
import { useTranslation } from 'react-i18next';
import {X} from "react-native-feather";
import Modal from 'react-native-modal';

interface ModalFormProps {
  visible: boolean;
  onClose: () => void;
  serviceId: number;
  providerId: number | string | null;
}

const {height} = Dimensions.get('window')

const ServicePriceEditModal: React.FC<ModalFormProps> = ({
  visible,
  onClose,
  serviceId,
  providerId,
}) => {
  const {accessToken} = useAppContext();
  const {t} = useTranslation();
  const {
    data: service,
    isLoading,
    isFetching,
  } = useGetServiceQuery({
    id: serviceId,
    token: accessToken,
  });

  if (isFetching) {
    return <ActivityIndicator size={16} color={COLORS.mainColor} />;
  }
  return (
    <View>
      <Modal isVisible={visible} onBackdropPress={onClose} onSwipeComplete={onClose} swipeDirection='down' style={styles.modal}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeaderContainer}>
              <X width={32} height={32} color={'#fff'}/>
              <Text style={[styles.title, {color: '#000'}]}>{t('priceToCity')}</Text>
              <Pressable onPress={onClose}>
                <X width={32} height={32}/>
              </Pressable>
            </View>
        <ScrollView contentContainerStyle={{paddingBottom: 24}}>
            {isLoading ? (
              ''
            ) : (
              <View>
                <View style={{gap: 10}}>
                  {service?.cities?.map((city: any) => (
                    <View style={styles.formContainer} key={city.id}>
                      <CityPriceEdit
                        cityName={city?.city_obj?.name_ru}
                        cityPriceId={city.id}
                        price={(+city.price).toString()}
                        providerId={providerId}
                        currency={city.currency}
                        promotion={city.promotion}
                        onClose={onClose}
                      />
                    </View>
                  ))}
                </View>
              </View>
            )}
             </ScrollView>
           </View>
         </Modal>
       </View>
  );
};

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    margin: 0,
    justifyContent: 'flex-end'
  },
  modalContent: {
    height: height * 0.8,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20
  },
  modalHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.mainColor,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.redColor,
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  inputLabel: {
    color: COLORS.greenColor,
  },
  photoButton: {
    backgroundColor: '#fff',
    aspectRatio: 1,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 10,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginBottom: 10,
  },
  submitButton: {
    flex: 1,
    backgroundColor: COLORS.redColor,
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 16,
  },
});

export default ServicePriceEditModal;
