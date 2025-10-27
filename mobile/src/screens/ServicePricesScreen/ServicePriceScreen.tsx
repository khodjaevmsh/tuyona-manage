import {
  FlatList,
  SafeAreaView,
  Text,
  View,
  Pressable, KeyboardAvoidingView, ActivityIndicator, ScrollView, StyleSheet,
} from 'react-native';
import {useAppContext} from '@/providers/context/context';
import React, {useCallback, useEffect, useState} from 'react';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {COLORS, height, width} from '@/theme/theme';
import {
  useGetPromotionsQuery,
  useGetServicePricesQuery,
  useRemovePromotionMutation
} from '@/services/slices/servicePorvider.ts';
import SaleEditModal from './components/SaleEditModal.tsx';
import {useFocusEffect, useNavigation, useRoute} from '@react-navigation/native';
import Ionicons from "react-native-vector-icons/Ionicons";
import {useTranslation} from "react-i18next";
import CityPriceEdit from "@/components/ProviderEdit/CityPriceEdit.tsx";
import GoBack from "@/components/GoBack/GoBack.tsx";
import {RegisterNavigationProp} from "@/navigation/types.ts";

const ServicePriceScreen = () => {
  const {providerId, accessToken, language} = useAppContext();
  const {t} = useTranslation();
  const route = useRoute();
  const {id: serviceId} = route.params;
  const navigation = useNavigation<RegisterNavigationProp>();

  const {
    data: promotions,
    isLoading: promotionsLoading,
    isFetching: promotionsFetching,
  } = useGetPromotionsQuery({
    token: accessToken,
    partnerId: providerId,
  });
  const {
    data: cities,
    isLoading: priceLoading,
    isFetching: priceFetching,
    refetch,
    isSuccess
  } = useGetServicePricesQuery({
    id: serviceId,
    token: accessToken,
  },
    {
      refetchOnMountOrArgChange: true,
      pollingInterval: 0,     // без автопуллинга
      skip: false,
    });
  const [saleEditModal, setSaleEditModal] = useState(false);
  const [saleEditData, setSaleEditData] = useState();

  useFocusEffect(
    useCallback(() => {
      refetch();
      // Код, который выполняется при каждом фокусе на экран
    }, [refetch]),
  );
  useEffect(() => {
    console.log(isSuccess);
  }, [isSuccess]);

  const [removeSale] = useRemovePromotionMutation();

  const removeSaleHandler = async (sale: any) => {
    try {
      let p = await removeSale({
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
  if (priceFetching && promotionsFetching) {
    return <ActivityIndicator size={16} color={COLORS.mainColor}/>;
  }

  return (
    <SafeAreaView style={{flex: 1}}>
      <KeyboardAvoidingView style={{flex: 1}} behavior="padding">

        <ScrollView horizontal={false}>
          <View style={styles.pageHeader}>
            <Pressable onPress={() => {
              navigation.goBack();
            }} style={{
              width: 50,
              height: 50,
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <Ionicons
                name="chevron-back-outline"
                size={20}
                color={COLORS.blueColor}
              />
            </Pressable>
            <Text style={{color: COLORS.greenColor, fontSize: 24, marginLeft: 8}}>
              {t('cityPrices')}
            </Text>
            <View style={{
              width: 50,
              height: 50,
            }}></View>
          </View>
          <View style={{gap: 10, marginBottom: 50}}>
            {cities?.map((city: any) => (
              <View style={styles.formContainer} key={city.id}>
                {console.log(city)}
                <CityPriceEdit
                  cityName={city?.city_obj[language === 'uz' ? 'name_uz' : 'name_ru']}
                  cityPriceId={city.id}
                  price={+city?.price}
                  providerId={providerId}
                  currency={city.currency}
                  promotion={city.promotion}
                  promotions={promotions}
                  onPriceChange={() => {
                    refetch()
                  }}
                />
              </View>
            ))}

          </View>
        </ScrollView>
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

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    margin: 0,
    justifyContent: 'flex-end'
  },
  pageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 50,
    width: '100%'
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
export default ServicePriceScreen;

