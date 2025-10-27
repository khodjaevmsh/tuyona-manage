import {
  ActivityIndicator,
  Dimensions,
  Image,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import React, {FC, useEffect, useMemo, useRef, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {Switch} from 'react-native-switch';
import LottieView from 'lottie-react-native';
import LinearGradient from 'react-native-linear-gradient';

import {COLORS} from '@/theme/theme';

import {InfoNavigationProp} from '@/navigation/types';

import MainTitle from '@/components/MainTitle/MainTitle';
import {Rating} from '@kolking/react-native-rating';
import Icon from 'react-native-vector-icons/FontAwesome6';
import AntDesign from 'react-native-vector-icons/AntDesign';

import ServiceCard from '@/components/ServiceCard/ServiceCard';

import {SVGs} from "@shared/SVGs.tsx";

import {BottomSheetModal, BottomSheetView} from '@gorhom/bottom-sheet';
import {useAppContext} from '@/providers/context/context';
import {useTranslation} from 'react-i18next';
import ReviewCount from './components/ReviewCount';
import CustomBackdrop from './components/CustomBackDrop';
import {KeyboardAvoidingView} from 'react-native';
import Charactiristick from '@/components/Charactiristick/Characteristic';
import SlideDots from '@/components/SlideDots/SlideDots';
import ProviderPhotosModalForm from '@/components/ProviderEdit/ProviderPhotosModal.tsx';
import ProviderLogoModalForm from '@/components/ProviderEdit/ProviderLogoModal.tsx';
import ProviderContactModalForm from '@/components/ProviderEdit/ProviderContactModal.tsx';
import ProviderCharacteristicModal from '@/components/ProviderEdit/ProviderCharacteristicModal.tsx';
import ProviderServiceModal from '@/components/ProviderEdit/ProviderServiceModal.tsx';
import {serviceProvidersApiUtils, useGetServiceProvidersIdQuery} from '@/services/slices/servicePorvider.ts';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import ProviderName from '@/components/ProviderEdit/ProviderName.tsx';
import ProviderDescription from '@/components/ProviderEdit/ProviderDescription.tsx';
import ProviderCategoryEditModal from '@/components/ProviderEdit/ProviderCategoryEditModal.tsx';
import ServicePriceEditModal from '@/components/ProviderEdit/ServicePriceEditModal.tsx';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ProviderSettings from '@/components/ProviderEdit/ProviderSettings.tsx';
import Toast from 'react-native-toast-message';
import i18next from "i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {EditModeButton} from "@/screens/ProviderScreen/components/EditModeButton.tsx";
import {LanguageSwitcherButton} from "@/screens/ProviderScreen/components/LanguageSwitcherButton.tsx";
import PhotoCarousel from '@/screens/ProviderScreen/components/PhotoCarousel';
import UserInfoSection from '@/screens/ProviderScreen/components/UserInfoSection';
import RatingSection from '@/screens/ProviderScreen/components/RatingSection';
import CharacteristicsSection from '@/screens/ProviderScreen/components/CharacteristicsSection';
import DescriptionSection from '@/screens/ProviderScreen/components/DescriptionSection';
import ServicesSection from '@/screens/ProviderScreen/components/ServicesSection';

const {width, height} = Dimensions.get('window');

const ProviderScreen: FC = () => {
  const {t} = useTranslation();
  const insets = useSafeAreaInsets();

  const {accessToken, providerId, language, setLanguage} = useAppContext();
  const scrollCarouselRef = useRef<ScrollView | null>(null);

  const [activeService, setActiveService] = useState();
  const [activeCategoryId, setActiveCategoryId] = useState();

  const navigation = useNavigation<InfoNavigationProp | any>();
  const {data: serviceProvider, isLoading: loading, isError} =
      useGetServiceProvidersIdQuery({id: providerId, token: accessToken, language});

  useEffect(() => {
    serviceProvidersApiUtils?.invalidateTags('serviceProviders')
  }, [language]);

  useEffect(() => {
    console.log(isError);
  }, [serviceProvider]);

  const [isModalOpened, setIsModalOpened] = useState(false);
  const [active, setActive] = useState(0);
  const [langBoolean, setLangBoolean] = useState(false)

  const [nameModalOpen, setNameModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [descriptionModalOpen, setDescriptionModalOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [logoModalOpen, setLogoModalOpen] = useState(false);
  const [photoModalData, setPhotoModalData] = useState<any>({});
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactModalData, setContactModalData] = useState(null);
  const [characteristicModalOpen, setCharacteristicModalOpen] = useState(false);
  const [characteristicModalData, setCharacteristicModalData] = useState(null);
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [serviceCitiesPriceModal, setServiceCitiesPriceModal] = useState(false);
  const [serviceModalData, setServiceModalData] = useState(null);
  const [disabled, setDisabled] = useState(false);

  const [categoryModal, setCategoryModal] = useState(false);
  const [categoryForEdit, setCategoryForEdit] = useState();

  function mixWithWhite(hex: any, mixRatio = 0.7) {
    let num = parseInt(hex.slice(1), 16),
        r = num >> 16,
        g = (num >> 8) & 0x00ff,
        b = num & 0x0000ff;

    r = Math.round(r + (255 - r) * mixRatio);
    g = Math.round(g + (255 - g) * mixRatio);
    b = Math.round(b + (255 - b) * mixRatio);

    return `#${((1 << 24) | (r << 16) | (g << 8) | b)
        .toString(16)
        .slice(1)
        .toUpperCase()}`;
  }

  useEffect(() => {
    setActive(0);
    if (serviceProvider) {
      setActiveCategoryId(serviceProvider?.services_by_category[0]?.id);
    }
  }, [serviceProvider]);

  useEffect(() => {
    setLangBoolean(language  === 'ru')
  }, []);

  useEffect(() => {
    (async () => {
      const lang = langBoolean ? 'ru' : 'uz'
      await AsyncStorage.setItem('currentLanguage', lang);
      i18next.changeLanguage(lang);
      await setLanguage(lang)
    })()
  }, [langBoolean]);

  const goBackHandler = () => {
    navigation.goBack();
  };

  const shareUrlHandler = async () => {
    await Share.share({
      message: `https://tuyonaevent.uz/partner/${serviceProvider?.id}`,
    });
  };

  const openLinkUrl = async (url: string) => {
    if (!url) return;

    await Linking.openURL(url);
  };

  const socialNavigationHandler = async (url: string, type: string) => {
    if (type === 'PHONE_NUMBER') {
      await openLinkUrl(`tel:${url}`);
    } else {
      await openLinkUrl(url);
    }
    // else if (type === 'LOCATION') {
    //   const result = await Share.share({
    //     message: `Посетите это место: ${url}`,
    //   });
    // }
  };

  if (loading) {
    return (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator color={COLORS.blueColor} size={20} />
        </View>
    );
  }
  return (
      <KeyboardAvoidingView behavior="position">
        <ScrollView
            style={styles.container}
            contentContainerStyle={{paddingBottom: 100}}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            scrollEnabled={!isModalOpened}>
          {loading ? (
              <View
                  style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                <ActivityIndicator color={COLORS.blueColor} size={20} />
              </View>
          ) : (
              <>
                <EditModeButton insets={insets} disabled={disabled} setDisabled={setDisabled} />
                <LanguageSwitcherButton insets={insets} langBoolean={langBoolean} setLangBoolean={setLangBoolean} />
                <Image
                    style={{...StyleSheet.absoluteFillObject}}
                    source={require('@/assets/image/Bg.png')}
                />
                <PhotoCarousel
                    photos={serviceProvider?.photos || []}
                    active={active}
                    setActive={setActive}
                    disabled={disabled}
                    setPhotoModalOpen={setPhotoModalOpen}
                    setPhotoModalData={setPhotoModalData}
                    insets={insets}
                    goBackHandler={goBackHandler}
                    setSettingsModalOpen={setSettingsModalOpen}
                    serviceProvider={serviceProvider}
                    setContactModalData={setContactModalData}
                    setContactModalOpen={setContactModalOpen}
                    socialNavigationHandler={socialNavigationHandler}
                />
                <UserInfoSection
                    serviceProvider={serviceProvider}
                    disabled={disabled}
                    setLogoModalOpen={setLogoModalOpen}
                    setNameModalOpen={setNameModalOpen}
                />
                <RatingSection
                    serviceProvider={serviceProvider}
                    disabled={disabled}
                    navigation={navigation}
                />
                <TouchableOpacity
                    onPress={shareUrlHandler}
                    disabled={disabled}
                    style={{
                      backgroundColor: disabled ? COLORS.lightGray : COLORS.redColor,
                      marginVertical: 10,
                      marginHorizontal: 8,
                      paddingVertical: 10,
                      borderRadius: 10,
                      flexDirection: 'row',
                      paddingHorizontal: 12,
                      justifyContent: 'space-between',
                    }}>
                  <AntDesign name="link" size={20} color={COLORS.mainColor} />
                  <Text style={{color: COLORS.mainColor}}>{t('sharePage')}</Text>
                  <View style={{width: 20}} />
                </TouchableOpacity>
                <CharacteristicsSection
                    serviceProvider={serviceProvider}
                    disabled={disabled}
                    setCharacteristicModalOpen={setCharacteristicModalOpen}
                    setCharacteristicModalData={setCharacteristicModalData}
                />
                <DescriptionSection
                    serviceProvider={serviceProvider}
                    disabled={disabled}
                    setDescriptionModalOpen={setDescriptionModalOpen}
                />
                <ServicesSection
                    serviceProvider={serviceProvider}
                    activeCategoryId={activeCategoryId}
                    setActiveCategoryId={setActiveCategoryId}
                    disabled={disabled}
                    setCategoryModal={setCategoryModal}
                    setCategoryForEdit={setCategoryForEdit}
                    setServiceModalOpen={setServiceModalOpen}
                    setServiceModalData={setServiceModalData}
                    onPriceChangeButton={(service) => {
                      navigation.navigate('ServicePrice', {
                        id: service?.id
                      });
                    }}
                    setActiveService={setActiveService}
                />

                <ProviderName
                    nameModalOpen={nameModalOpen}
                    setNameModalOpen={setNameModalOpen}
                    nameRu={serviceProvider.name_ru}
                    nameUz={serviceProvider.name_uz}
                    providerId={serviceProvider?.id}
                />

                <ProviderSettings
                    visible={settingsModalOpen}
                    onClose={() => setSettingsModalOpen(false)}
                    serviceProvider={serviceProvider}
                />

                <ProviderDescription
                    visible={descriptionModalOpen}
                    onClose={() => setDescriptionModalOpen(false)}
                    // photoInstance={photoModalData}
                    descRu={serviceProvider.description_ru}
                    descUz={serviceProvider.description_uz}
                    providerId={serviceProvider?.id}
                />


                <ProviderPhotosModalForm
                    visible={photoModalOpen}
                    onClose={() => setPhotoModalOpen(false)}
                    photoInstance={photoModalData}
                    providerId={serviceProvider?.id}
                />


                <ProviderLogoModalForm
                    visible={logoModalOpen}
                    onClose={() => setLogoModalOpen(false)}
                    logo={serviceProvider?.logo}
                    providerId={serviceProvider?.id}
                />

                <ProviderContactModalForm
                    visible={contactModalOpen}
                    onClose={() => setContactModalOpen(false)}
                    contact={contactModalData}
                    providerId={serviceProvider?.id}
                />

                <ProviderCategoryEditModal
                    visible={categoryModal}
                    onClose={() => setCategoryModal(false)}
                    category={categoryForEdit}
                    providerId={providerId}
                />


                <ProviderCharacteristicModal
                    visible={characteristicModalOpen}
                    onClose={() => setCharacteristicModalOpen(false)}
                    characteristic={characteristicModalData}
                    providerId={serviceProvider?.id}
                />

                <ProviderServiceModal
                    visible={serviceModalOpen}
                    onClose={() => setServiceModalOpen(false)}
                    service={serviceModalData}
                    categoryId={activeCategoryId}
                    providerId={serviceProvider.id}
                />

                <ServicePriceEditModal
                    visible={serviceCitiesPriceModal}
                    onClose={() => setServiceCitiesPriceModal(false)}
                    serviceId={serviceModalData?.id}
                    providerId={providerId}
                />
              </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
  );
};

export default ProviderScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FDFDFD',
  }
});
