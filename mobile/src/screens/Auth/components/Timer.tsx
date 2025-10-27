import {Text, View} from 'react-native';
import React, {FC} from 'react';
import {COLORS} from '@/theme/theme';

interface Props {
  count: number;
  requestSmsCode?: () => void;
  start: boolean;
}

const Timer: FC<Props> = ({count, start}) => {
  return (
    <View style={{marginVertical: 18}}>
      {start && (
        <Text style={{alignSelf: 'center', color: COLORS.darkGrey}}>
          00: {count < 10 ? '0' + count : count}
        </Text>
      )}
    </View>
  );
};

export default Timer;
