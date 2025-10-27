import {StyleSheet, Text, View} from 'react-native';
import React, {FC, memo, useCallback} from 'react';
import {COLORS, width} from '@/theme/theme';
import {Banner} from '@/types/types';

interface ISlideDots {
  data: Banner[];
  activeSlideIndex: number;
}

const SlideDots: FC<ISlideDots> = ({data, activeSlideIndex}) => {
  const dotItem = (index: number) => {
    return (
      <View
        key={index}
        style={[
          styles.dots,
          {
            backgroundColor:
              index === activeSlideIndex ? COLORS.redColor : COLORS.mainColor,
          },
        ]}
      />
    );
  };

  return (
    <View style={styles.slidePagination}>
      {data && data?.map((_, index) => dotItem(index))}
    </View>
  );
};

export default memo(SlideDots);

const styles = StyleSheet.create({
  slidePagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: 6,
    marginLeft: 112,
    marginRight: 5
  },
  dots: {
    flex: 1,
    height: 5,
    backgroundColor: COLORS.redColor,
    borderRadius: 5,
  },
});
