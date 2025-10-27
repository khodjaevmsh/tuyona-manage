import React, {FC} from 'react';
import {ScrollView, StyleSheet, Text, View, Pressable} from 'react-native';
import ServiceCard from '@/components/ServiceCard/ServiceCard';
import {COLORS, width} from '@/theme/theme';
import Icon from 'react-native-vector-icons/FontAwesome6';
import Toast from 'react-native-toast-message';
import {useTranslation} from "react-i18next";
import MainTitle from "@/components/MainTitle/MainTitle.tsx";
import LottieView from "lottie-react-native";
import {useNavigation} from "@react-navigation/native";

interface ServicesSectionProps {
  serviceProvider: any;
  activeCategoryId: number | undefined;
  setActiveCategoryId: any;
  disabled: boolean;
  setCategoryModal: (open: boolean) => void;
  setCategoryForEdit: (data: any) => void;
  setServiceModalOpen: (open: boolean) => void;
  setServiceModalData: (data: any) => void;
  onPriceChangeButton: (service: any) => void;
  setActiveService: any
}

const ServicesSection: FC<ServicesSectionProps> = ({
                                                     serviceProvider,
                                                     activeCategoryId,
                                                     setActiveCategoryId,
                                                     disabled,
                                                     setCategoryModal,
                                                     setCategoryForEdit,
                                                     setServiceModalOpen,
                                                     setServiceModalData,
                                                     onPriceChangeButton,
                                                     setActiveService,
                                                   }) => {
  const {t} = useTranslation();
  const navigation = useNavigation();

  return (
    <>
      <MainTitle title={`${t('providerServices')}`}/>
      <ScrollView
        horizontal
        contentContainerStyle={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          paddingHorizontal: 10,
          paddingVertical: 5,
          gap: 5,
        }}>
        {serviceProvider?.services_by_category?.map((category: any, index: number) => (
          <Pressable
            key={index}
            onPress={() => {
              if (category?.id === activeCategoryId && disabled) {
                setCategoryModal(true);
                setCategoryForEdit(category);
              } else setActiveCategoryId(category?.id);
            }}
            style={[
              category?.id === activeCategoryId ? styles.activeCategory : styles.category,
              {borderColor: category.color + '55'},
              category?.id === activeCategoryId && {backgroundColor: category.color},
            ]}>
            <Text
              style={
                category?.id === activeCategoryId ? styles.activeCategoryText : styles.categoryText
              }>
              {category?.title}
            </Text>
          </Pressable>
        ))}
        {disabled && (
          <Pressable
            onPress={() => {
              setCategoryModal(true);
              setCategoryForEdit(undefined);
            }}
            style={styles.activeCategory}>
            <Text style={styles.activeCategoryText}>+</Text>
          </Pressable>
        )}
      </ScrollView>
      <View style={styles.cardContainer}>
        {serviceProvider?.services_by_category?.length
          ? serviceProvider?.services_by_category
            ?.find((item: any) => item.id === activeCategoryId)
            ?.services?.map((serviceItem: any, index: number) => (
              <View style={{marginBottom: 10}} key={serviceItem.id}>
                <ServiceCard
                  key={index}
                  service={serviceItem}
                  isService
                  disabled={disabled}
                  setActiveService={setActiveService}
                  handlePresentModalPress={() => {
                    if (disabled) {
                      setServiceModalData(serviceItem);
                      setServiceModalOpen(true);
                    }
                  }}
                />
                {disabled && (
                  <Pressable
                    onPress={() => {
                      onPriceChangeButton(serviceItem)
                    }}
                    style={{
                      padding: 10,
                      backgroundColor: COLORS.redColor,
                      justifyContent: 'center',
                      alignItems: 'center',
                      display: 'flex',
                      borderRadius: 5,
                      marginTop: 'auto'
                    }}>
                    <Text style={{color: COLORS.mainColor}}>{t('cityPrices')}</Text>
                  </Pressable>
                )}
              </View>
            ))
          : null}
        {!disabled &&
          serviceProvider?.services_by_category?.find(
            (item: any) => item.id === activeCategoryId,
          )?.services?.length <= 0 && (
            <View style={styles.animationWrapper}>
              <LottieView
                source={require('@/assets/animations/filters-anim.json')}
                autoPlay
                loop
                style={styles.serviceAnimation}
              />
              <View style={styles.empty}>
                <Text>{t('filterEmpty')}</Text>
              </View>
            </View>
          )}
        {disabled && (
          <ServiceCard
            key={'new_1'}
            isService
            disabled={disabled}
            setActiveService={setActiveService}
            handlePresentModalPress={() => {
              if (!activeCategoryId) {
                Toast.show({
                  type: 'info',
                  text1: t('firstAddCategory'),
                });
              } else {
                setServiceModalData(null);
                setServiceModalOpen(true);
              }
            }}
          />
        )}
      </View>
    </>
  );
};

export default ServicesSection;

const styles = StyleSheet.create({
  activeCategory: {
    backgroundColor: COLORS.redColor,
    borderColor: COLORS.redColor,
    borderWidth: 2,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  activeCategoryText: {
    color: COLORS.mainColor,
  },
  category: {
    backgroundColor: COLORS.mainColor,
    borderColor: COLORS.redColor,
    borderWidth: 2,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  categoryText: {
    color: COLORS.redColor,
  },
  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    flexWrap: 'wrap',
  },
  animationWrapper: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceAnimation: {
    width: '80%',
    height: 200,
    marginBottom: 20,
    color: COLORS.blackColor,
  },
  empty: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
