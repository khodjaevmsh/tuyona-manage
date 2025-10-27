import {Text, View} from 'react-native';
import {COLORS} from '@/theme/theme';

export const ErrorMessageComponent = message => {
  return (
    <View>
      <Text
        style={{
          color: COLORS.redColor,
        }}>
        {message.message}
      </Text>
    </View>
  );
};
