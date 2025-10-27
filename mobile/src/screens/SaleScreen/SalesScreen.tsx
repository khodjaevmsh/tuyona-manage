import {
  FlatList,
  SafeAreaView,
  Text,
  View,
  Pressable, KeyboardAvoidingView,
} from 'react-native';
import {useAppContext} from '@/providers/context/context';
import React, {useCallback, useState} from 'react';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {COLORS} from '@/theme/theme';
import {useGetPromotionsQuery, useRemovePromotionMutation} from '@/services/slices/servicePorvider.ts';
import SaleEditModal from './components/SaleEditModal.tsx';
import {useFocusEffect} from '@react-navigation/native';
import Ionicons from "react-native-vector-icons/Ionicons";
import { t } from 'i18next';
import {useTranslation} from "react-i18next";

const SalesScreen = () => {
  const {providerId, accessToken} = useAppContext();
  const {t, i18n} = useTranslation();
  const currentLang = i18n.language;

  const {
    data: promotions,
    refetch,
  } = useGetPromotionsQuery({
    token: accessToken,
    partnerId: providerId,
  });
  const [saleEditModal, setSaleEditModal] = useState(false);
  const [saleEditData, setSaleEditData] = useState();

  useFocusEffect(
    useCallback(() => {
      refetch();
      // Код, который выполняется при каждом фокусе на экран
    }, []),
  );

  const [removeSale] = useRemovePromotionMutation();

  const removeSaleHandler = async (sale: any) => {
    try {
      await removeSale({
        token: accessToken,
        id: sale.id
      }).unwrap();

      Toast.show({
        type: 'success',
        text1: t('Successfully'),
        text2: t('discountSuccessDeleted'),
      });
    } catch (error) {
      console.log(error);

      Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('failedSendRequest'),
      });
    }
  }

  return (
    <SafeAreaView style={{flex: 1}}>
      <KeyboardAvoidingView behavior="position">
      <Text style={{color: COLORS.redColor, fontSize: 24, marginLeft: 8}}>
        {t('discounts')}
      </Text>
      <FlatList
        style={{padding: 8}}
        data={promotions}
        renderItem={({item}) => {
          return (
            <Pressable onPress={() => {
              setSaleEditModal(true);
              setSaleEditData(item);
            }}
              style={{
                backgroundColor: COLORS.mainColor,
                marginBottom: 10,
                borderRadius: 20,
                padding: 10,
              }}
              key={`promotion-${item.id}`}>
                {console.log(item)}
              <View style={{display: 'flex', flexDirection: 'row', gap: 10, justifyContent: 'space-between'}}>
                <View>
                  <Text>{currentLang === 'ru' ? item.name_ru : item.name_uz}</Text>
                  <Text>{item.discount_amount} {item.discount_type === 'PERCENT' ? '%' : t('sum')}</Text>
                </View>
                <Pressable
                  style={{
                    width: 30,
                    height: 30,
                    backgroundColor: COLORS.redColor,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 18
                  }}
                  onPress={(e) => {
                    e.stopPropagation()
                    removeSaleHandler(item)
                  }}>
                  <Ionicons name={'trash'} size={18} color={COLORS.mainColor}/>
                </Pressable>
              </View>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <>
            <Text>{t('notDiscount')}</Text>
          </>
        }
        ListFooterComponent={
          <Pressable onPress={() => {
            setSaleEditModal(true);
            setSaleEditData(undefined);
          }}
                     style={{
                       backgroundColor: COLORS.greenColor,
                       marginBottom: 10,
                       borderRadius: 20,
                       padding: 10,
                     }}
                     key={`promotion-new`}>
            <Text style={{
              textAlign: 'center',
              color: COLORS.mainColor
            }}>{t('discountAdd')}</Text>
          </Pressable>
        }
      />

      <SaleEditModal
        setModalVisible={setSaleEditModal}
        isModalVisible={saleEditModal}
        sale={saleEditData}
        providerId={providerId}
      />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SalesScreen;

