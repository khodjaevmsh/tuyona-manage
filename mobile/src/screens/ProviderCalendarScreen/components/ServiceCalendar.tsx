import {Pressable, View} from 'react-native';
import {Text} from 'react-native';
import {COLORS} from '@/theme/theme';
import {FC} from 'react';

interface Props {
  name: string;
  color: string;
  start: string;
  end: string;
  onPress: () => void;
}

const ServiceCalendar: FC<Props> = ({name, color, start, end, onPress = () => {}}) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: 'row',
        paddingHorizontal: 8,
        alignItems: 'center',
      }}>
      <View
        style={{
          width: 4,
          height: 24,
          backgroundColor: color || COLORS.redColor,
          marginRight: 4,
          borderRadius: 2
        }}
      />
      <Text style={{fontSize: 16, color: COLORS.blackColor}}>{name || ''}</Text>
      <Text style={{marginLeft: 'auto'}}>{start?.slice(0, 5)}</Text>
    </Pressable>
  );
};

export default ServiceCalendar;
