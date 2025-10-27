import {Image, StyleSheet, View, FlatList} from 'react-native';
import React, {FC} from 'react';
import {COLORS, SIZES, width} from '@/theme/theme';
import MainTitle from '../MainTitle/MainTitle';
import {ICategory} from '@/types/types';

import Card from '../Card/Card';
import ScrollBar from '../ScrollBar/ScrollBar';
import useScrollProgress from '@/common/hooks/useScrollProgress';
import useCard from '@/common/hooks/useCard';
import {useProvidersListQuery} from '@/providers/redux/slices/categoriesListSlice';
import {useAppContext} from '@/providers/context/context';

const CategoryCard: FC<ICategory> = ({category, index, length}) => {
  const {accessToken, language} = useAppContext();
  const {scrollLength, handleScrollEvents} = useScrollProgress();
  const {addToWishListItems} = useCard();

  const {data: providers} = useProvidersListQuery<any>({
    id: category.id,
    language,
    token: accessToken,
    isHome: true,
  });

  return (
    <View
      style={{
        marginBottom: length && index === length - 1 ? 220 : 0,
        zIndex: 0,
      }}>
      <MainTitle title={category?.title} id={category.id} />
      <FlatList
        data={providers?.results || []}
        horizontal
        showsHorizontalScrollIndicator={false}
        bounces={false}
        renderItem={({item, index}) => {
          return (
            <Card key={item.id} item={item} onPress={addToWishListItems} />
          );
        }}
        onScroll={handleScrollEvents}
      />
      {/* ScrollBar */}
      {/* <ScrollBar scrollLength={scrollLength} /> */}
      {/* ADV */}
      {index === 0 ? (
        <View style={styles.adv}>
          <Image
            style={{
              width: width - 16,
              height: 95,
              resizeMode: 'contain',
              borderRadius: 20,
            }}
            source={require('@/assets/image/banner.jpg')}
          />
        </View>
      ) : null}
    </View>
  );
};

export default CategoryCard;

const styles = StyleSheet.create({
  adv: {
    width: width - 16,

    borderRadius: 10,
    marginTop: 10,
    marginHorizontal: 8,
  },
  advTextContainer: {
    width: width / 1.5,
  },
  advTitle: {
    fontSize: SIZES.large,
    fontWeight: '400',
    color: COLORS.blackColor,
  },
  advDesc: {
    fontSize: SIZES.small,
    fontWeight: '200',
    color: COLORS.blackColor,
    marginTop: 6,
  },
});
