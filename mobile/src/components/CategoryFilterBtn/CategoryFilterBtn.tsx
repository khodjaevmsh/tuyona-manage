import {FlatList, Pressable, StyleSheet, Text, View} from 'react-native';
import React, {Dispatch, FC} from 'react';
import {COLORS} from '@/theme/theme';

interface Props {
  active: string;
  items: {category: string; page: string}[];
  setAction: Dispatch<React.SetStateAction<string>>;
  handleTabChange: (item: string) => void;
}

const CategoryFilterBtn: FC<Props> = ({
  active,
  items,
  setAction,
  handleTabChange,
}) => {
  return (
    <>
      <FlatList
        data={items || []}
        horizontal
        contentContainerStyle={{
          paddingHorizontal: 8,
          width: '100%',
          justifyContent: 'space-between',
          paddingBottom: 12,
        }}
        showsHorizontalScrollIndicator={false}
        renderItem={({item}) => {
          return (
            <Pressable
              onPress={() => {
                setAction(item.page);
                handleTabChange(item.page);
              }}
              style={[
                {
                  paddingHorizontal: 20,
                  paddingVertical: 10,
                  borderWidth: 1,
                  borderColor: COLORS.redColor,
                  marginRight: 10,
                  borderRadius: 30,
                  backgroundColor:
                    item.page === active ? COLORS.redColor : COLORS.mainColor,
                },
              ]}>
              <Text
                style={{
                  color:
                    item.page === active ? COLORS.mainColor : COLORS.blackColor,
                }}>
                {item.category}
              </Text>
            </Pressable>
          );
        }}
      />
    </>
  );
};

export default CategoryFilterBtn;

const styles = StyleSheet.create({});
