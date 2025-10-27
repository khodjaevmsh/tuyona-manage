import {
  Image,
  Linking,
  Pressable,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {FC, memo, useEffect, useState} from 'react';
import {Rating} from '@kolking/react-native-rating';
import {COLORS, height, width} from '@/theme/theme';
import {useNavigation} from '@react-navigation/native';
import {Service} from '@/types/types';
import {
  InfoNavigationProp,
  ServiceProviderNavigationProp,
} from '@/navigation/types';
import Charactiristick from '../Charactiristick/Characteristic';
import {useAddToWishListMutation} from '@/providers/redux/slices/userWishList';
import {useAppContext} from '@/providers/context/context';
import Toast from 'react-native-toast-message';
import {SVGs} from "@shared/SVGs.tsx";
import {useTranslation} from 'react-i18next';

type Card = {
  item: Service;
  isFavorite?: boolean;
  isShortInfo?: boolean;
  onPress: (id: string) => void;
};

const Card: FC<Card> = memo(({item, isFavorite}) => {
  const navigation = useNavigation<
    ServiceProviderNavigationProp | InfoNavigationProp
  >();
  const {accessToken} = useAppContext();
  const [inWishlist, setInWishlist] = useState<boolean>();
  const {t} = useTranslation();

  useEffect(() => {
    setInWishlist(item?.in_wishlist);
  }, [item]);

  const [addToWishList, {isLoading, isError, data, error: wishListError}] =
    useAddToWishListMutation();

  const infoNavigationScreen = (id: number) => {
    if (isFavorite) {
      navigation.navigate('InfoList', {id});
      return;
    }
    navigation.navigate('Provider', {id});
  };

  const openLinkUrl = async (url: string) => {
    if (!url) {
      return;
    }
    await Linking.openURL(url);
  };

  const socialNavigationHandler = async (url: string, type: string) => {
    if (type === 'PHONE_NUMBER') {
      await openLinkUrl(`tel:${url}`);
    } else if (type === 'LOCATION') {
      const result = await Share.share({
        message: `${t('visitThisPlace')}: ${url}`,
      });
    } else {
      openLinkUrl(url);
    }
  };

  const addToWishListItem = async (itemId: number) => {
    if (isLoading) {
      return;
    }
    if (!accessToken) {
      Toast.show({
        type: 'info',
        text1: t('logIn'),
        text2: t('youNotAuthorized'),
      });
      return;
    }
    setInWishlist(prev => !prev);
    await addToWishList({
      id: itemId.toString(),
      token: accessToken,
    }).unwrap();
  };
  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.favorite}
        hitSlop={{top: 16, bottom: 16, right: 16, left: 16}}
        onPress={() => addToWishListItem(item.id)}>
        {isFavorite || inWishlist ? <SVGs.ActiveStar /> : <SVGs.InactiveStar />}
      </TouchableOpacity>
      {/* IMAGES */}
      <Pressable
        style={styles.wrapper}
        onPress={() => infoNavigationScreen(item?.id)}>
        {item?.is_new && (
          <View style={styles.label}>
            <Image source={require('@/assets/image/carLabelIcon.png')} />
          </View>
        )}
        <View>
          <Image source={{uri: item?.photos[0]?.photo}} style={styles.image} />
          {/* <View style={styles.icons}>
            <Image source={require('@/assets/image/burn.png')} />
            <Image source={require('@/assets/image/topIcon.png')} />
          </View> */}
        </View>

        {/* INFO */}
        <Text style={styles.name}>{item?.name}</Text>
        <View style={styles.social}>
          <View style={styles.social}>
            {item?.contacts?.map((social: any) => {
              return (
                <TouchableOpacity
                  key={social.link}
                  onPress={() =>
                    socialNavigationHandler(social?.link, social?.contact_type)
                  }>
                  <Image
                    source={{uri: social.logo}}
                    style={{width: 30, aspectRatio: 1}}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* characteristics */}
        <View style={styles.characteristic}>
          {item &&
            item?.characteristics &&
            item?.characteristics
              .map((c: any, index: number) => (
                <Charactiristick
                  key={c.id}
                  serviceProvider={c}
                  index={index}
                  length={10}
                  isShortInfo
                />
              ))
              .slice(0, 3)}
        </View>
        {item?.avg_rating! > 0 ? (
          <>
            <Rating
              size={16}
              rating={item?.avg_rating}
              stars-outline
              fillColor={COLORS.blueColor}
              // style={{marginTop: 5}}
              baseColor={COLORS.lightGray}
              disabled
            />
          </>
        ) : (
          <Text
            style={{
              fontSize: 12,
              marginLeft: 8,
              marginBottom: 6,
              fontWeight: '200',
            }}>
            {t('noFeedBack')}
          </Text>
        )}
      </Pressable>
    </View>
  );
});

export default Card;

const styles = StyleSheet.create({
  card: {
    width: width / 2,

    padding: 6,
    borderRadius: 10,
  },
  favorite: {
    position: 'absolute',
    right: 6,
    top: 6,
    zIndex: 2,
  },
  wrapper: {
    backgroundColor: COLORS.mainColor,
    padding: 6,
    borderTopRightRadius: 90,
    borderTopLeftRadius: 18,
    borderBottomLeftRadius: 18,
    minHeight: height / 2.75,
  },
  label: {
    position: 'absolute',
    zIndex: 1,
  },
  image: {
    width: '100%',
    height: 140,
    resizeMode: 'cover',
    borderTopRightRadius: 90,
    borderTopLeftRadius: 18,
    borderBottomLeftRadius: 18,
  },
  icons: {
    position: 'absolute',
    bottom: -6,
    right: 6,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 4,
  },

  name: {
    fontSize: 14,
    color: COLORS.blackColor,
    marginVertical: 10,
    fontWeight: '400',
  },
  social: {
    flexDirection: 'row',
    columnGap: 6,
  },
  characteristic: {marginVertical: 8},
});
