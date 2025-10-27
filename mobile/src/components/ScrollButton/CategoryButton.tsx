import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React, {FC, memo} from 'react';
import {COLORS} from '@/theme/theme';

import {Category} from '@/types/types';

import {SVGs} from "@shared/SVGs.tsx";

import {useNavigation} from '@react-navigation/native';
interface ICategoryProps {
  index: number;
  category: Category;
}

const CategoryButton: FC<ICategoryProps> = ({category, index}) => {
  const navigation = useNavigation();

  const getCategoryProvider = (id: number, title: string) => {
    navigation.navigate('ServiceList', {title, filterId: id});
  };

  return (
    <View style={[styles.btn, (index + 1) % 2 === 0 && {marginRight: 0}]}>
      <Pressable
        style={[
          styles.imageWrapper,
          (index + 1) % 2 > 0
            ? {alignItems: 'flex-end'}
            : {alignItems: 'flex-start'},
        ]}
        onPress={() => getCategoryProvider(category.id, category.title)}>
        <View
          style={[
            styles.back,
            (index + 1) % 2 > 0 ? styles.leftRadius : styles.rightRadius,
          ]}>
          {category.photo && (
            <View
              style={
                (styles.image,
                (index + 1) % 2 > 0
                  ? {right: 5, bottom: 4}
                  : {left: 5, bottom: 4})
              }>
              <Image
                source={{uri: category?.photo}}
                style={[
                  {width: 80, height: 80},
                  (index + 1) % 2 > 0 ? styles.leftRadius : styles.rightRadius,
                ]}
              />
            </View>
          )}
        </View>
        {(index + 1) % 2 > 0 ? <SVGs.BackgroundBtn /> : <SVGs.BackgroundBtnL />}
      </Pressable>
      <Text style={styles.title}>{category.title}</Text>
    </View>
  );
};

export default memo(CategoryButton);

const styles = StyleSheet.create({
  btn: {
    marginRight: -1,
    width: 90,
    height: 160,
  },
  imageWrapper: {},
  title: {
    fontSize: 12,
    fontWeight: '300',
    textAlign: 'center',
    marginTop: 6,
  },
  back: {
    width: 70,
    height: 70,
    backgroundColor: COLORS.mainColor,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    padding: 4,
  },
  leftRadius: {
    borderTopRightRadius: 40,
    borderBottomRightRadius: 40,
    borderBottomLeftRadius: 40,
    borderTopLeftRadius: 5,
    right: 3,
    bottom: 2,
  },
  rightRadius: {
    borderTopLeftRadius: 40,
    borderBottomRightRadius: 40,
    borderBottomLeftRadius: 40,
    borderTopRightRadius: 5,
    left: 3,
    bottom: 2,
  },

  image: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

//FILTER
// const filter = (
//   id: number,
//   cb: React.Dispatch<React.SetStateAction<boolean>>,
// ) => {
//   cb(prevState => !prevState);
//   setSelectedIds(prevIds => {
//     const updatedIds = prevIds.includes(id)
//       ? prevIds.filter(item => item !== id)
//       : [...prevIds, id];

//     // Update filterCategory based on selectedIds
//     const updatedFilterCategory =
//       updatedIds.length === 0
//         ? oldCategory
//         : oldCategory.filter(category => updatedIds.includes(category.id));

//     setFilterCategory(updatedFilterCategory);

//     return updatedIds;
//   });
// };
