import {StyleSheet, Text, View} from 'react-native';
import React, {FC} from 'react';
import {Rating} from '@kolking/react-native-rating';
import {COLORS} from '@/theme/theme';

type Props = {
  isDisabled: boolean;
  count: number | undefined;
  max: number;
};

const ReviewCount: FC<Props> = ({count, max = 5, isDisabled}) => {
  return (
    <View style={{flexDirection: 'row', gap: 10, alignItems: 'center'}}>
      <Rating
        size={10}
        rating={count}
        fillColor={!isDisabled ? COLORS.redColor : COLORS.lightGray}
        style={{marginTop: 2}}
        baseColor={!isDisabled ? COLORS.redColor : COLORS.lightGray}
        maxRating={max}
        disabled
      />
      <View
        style={{
          flex: 1,
          height: 3,
          backgroundColor: !isDisabled ? COLORS.redColor : COLORS.lightGray,
          borderRadius: 4,
          marginTop: 2,
        }}
      />
      <Text style={{color: !isDisabled ? COLORS.darkGrey : COLORS.lightGray, fontSize: 10, marginTop: 2}}>
        {count}
      </Text>
    </View>
  );
};

export default ReviewCount;
