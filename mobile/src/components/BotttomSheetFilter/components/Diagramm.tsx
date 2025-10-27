import {FC} from 'react';
import {View} from 'react-native';
import {Text} from 'react-native';
import {COLORS} from '@/theme/theme';

interface Props {
  interval: number[];
}

const Diagramm: FC<Props> = ({interval}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        alignSelf: 'center',
        paddingHorizontal: 10,
        alignItems: 'flex-end',
        marginTop: 10,
      }}>
      {interval?.map(item => {
        return (
          <View
            style={{
              backgroundColor: item === 0 ? COLORS.grayColor : COLORS.blueColor,
              height: 6 + item,
              width: 6,
              borderRadius: 10,
            }}
          />
        );
      })}
    </View>
  );
};

export default Diagramm;
