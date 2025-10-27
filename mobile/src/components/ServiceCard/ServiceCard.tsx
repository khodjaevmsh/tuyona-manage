import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {COLORS, height, SIZES, width} from '@/theme/theme';
import {useTranslation} from "react-i18next";

const ServiceCard = ({
  service,
  onPress,
  isService = false,
  setActiveService,
  handlePresentModalPress,
}: any) => {
  const {t} = useTranslation();
  return (
    <>
      {/* Top */}
      {service?.id ? (
        <TouchableOpacity
          style={service?.id ? styles.card : styles.emptyCard}
          activeOpacity={0.8}
          onPress={
            !isService
              ? () => {
                  onPress(service.service_provider.id);
                }
              : () => {
                  setActiveService(service);
                  handlePresentModalPress();
                }
          }>
          <View style={styles.images}>
            <View>
              <Image source={{uri: service?.main_photo}} style={styles.image} />
              {/* <Image
                source={require('@/assets/image/fireIcon.png')}
                style={styles.icon}
              /> */}
            </View>
          </View>
          <View style={{flex: 1, justifyContent: 'space-between'}}>
            <View style={styles.descContainer}>
              <Text style={styles.title}>{service?.title}</Text>
              <Text style={styles.descriptionText}>
                {service?.short_description}
              </Text>
            </View>
            {/* PRICE */}
            <View style={styles.priceContainer}>
              <Text style={styles.priceNum}>
                {Number(service?.price).toLocaleString('ru')}{' '}
                {service?.currency === 'USD' ? '$' : t('sum')}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={handlePresentModalPress}
          style={service?.id ? styles.card : styles.emptyCard}
          activeOpacity={0.8}>
          <Text style={{color: COLORS.mainColor, fontSize: 18}}>+</Text>
        </TouchableOpacity>
      )}
      {/* description */}
    </>
  );
};

export default ServiceCard;

const styles = StyleSheet.create({
  card: {
    width: width / 2 - 11,
    minHeight: height / 4,
    padding: 6,
    borderRadius: 20,
    borderBottomLeftRadius: 0,
    backgroundColor: COLORS.mainColor,
    marginBottom: 10,
  },
  emptyCard: {
    width: width / 2 - 10,
    minHeight: height / 4,
    padding: 6,
    borderRadius: 20,
    borderBottomLeftRadius: 0,
    backgroundColor: COLORS.redColor,
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  images: {
    width: '100%',
    height: width * 0.33,
  },
  label: {
    position: 'absolute',
    left: -1,
    top: -1,
  },
  icon: {
    position: 'absolute',
    bottom: -8,
    right: 6,
    width: 18,
    height: 20,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 20,
    borderBottomRightRadius: 0,
  },
  descContainer: {
    marginTop: 6,
  },

  title: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.blackColor,
  },
  descriptionText: {
    fontSize: SIZES.small,
    fontWeight: '200',
    marginVertical: 6,
    color: COLORS.blackColor,
  },
  priceContainer: {
    marginVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceNum: {
    color: COLORS.redColor,
    fontSize: SIZES.medium,
    fontWeight: '300',
  },
});
