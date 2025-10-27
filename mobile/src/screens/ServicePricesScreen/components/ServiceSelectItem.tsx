import {Image, StyleSheet, Text, View} from "react-native";
import {COLORS, height, width} from "@/theme/theme.ts";
import React from "react";
import {useTranslation} from "react-i18next";


function serviceSelectItem({service}) {
  const {t} = useTranslation();
  return (
    <View style={styles.container}>
      <View style={{
        width: 12,
        height: 70,
        borderRadius: 6,
        backgroundColor: service?.color ? service?.color : COLORS.redColor
      }}>
      </View>
      <View style={styles.user}>
        <Image style={styles.userImage} source={{uri: service?.main_photo}}/>
      </View>
      <View
        style={{
          position: 'absolute',
          left: 43,
          top: 48,
        }}>
        <Image
          style={styles.subImg}
          source={{uri: service?.service_provider?.logo}}
        />
      </View>
      <View style={{
        justifyContent: 'space-between'
      }}>
        <Text style={styles.name}>
          {service?.title_ru}
        </Text>
        <Text style={styles.price}>
          {service?.price} {service?.currency === 'USD' ? '$' : t('sum')}
        </Text>
      </View>
    </View>
  )
}

export default serviceSelectItem

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 5,
    gap: 6,
  },
  sliderImage: {
    width: width,
    height: height / 3,
    resizeMode: 'cover',
  },
  top: {
    position: 'absolute',
    top: height / 6,
    left: width / 40,
    height: height / 14,
    justifyContent: 'space-between',
  },
  favoriteBlock: {
    position: 'absolute',
    right: 0,
    bottom: 60,
  },
  social: {
    flexDirection: 'row',
    columnGap: 10,
    position: 'absolute',
    bottom: 15,
    right: width / 40,
  },
  characteristic: {marginVertical: 8, paddingHorizontal: 8},
  userWrapper: {
    position: 'absolute',
    top: -50,
    left: 8,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  userContainer: {
    paddingHorizontal: 8,
  },
  user: {
    width: 70,
    aspectRatio: 1,
    backgroundColor: COLORS.mainColor,
    borderRadius: 20,
    borderBottomLeftRadius: 0,
  },
  userImage: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
  },
  subImg: {
    width: 30,
    height: 30,
    bottom: 0,
    right: 0,
    borderRadius: 5,
    borderBottomLeftRadius: 0,
  },
  name: {
    width: width - 215,
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.blackColor,
  },
  price: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.redColor,
  },
  short: {
    fontSize: 12,
    fontWeight: '300',
    color: COLORS.blueColor,
    marginBottom: 2,
  },
  descContainer: {
    marginTop: 60,
    paddingHorizontal: 8,
  },

  ratingContainer: {
    marginTop: 60,
    backgroundColor: COLORS.mainColor,
    borderRadius: 10,
    borderBottomRightRadius: 0,
    marginHorizontal: 8,
    flexDirection: 'row',
    gap: 8,
  },

  btnContainer: {flexDirection: 'row', justifyContent: 'space-between'},
  textBtn: {fontSize: 16, fontWeight: '300', color: COLORS.lightGray},
  desc: {
    fontSize: 16,
    fontWeight: '300',
    color: COLORS.blackColor,
  },
  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    flexWrap: 'wrap',
  },
});
