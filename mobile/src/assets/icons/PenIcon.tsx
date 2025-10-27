import {View} from 'react-native';
import React from 'react';
import Svg, {Path} from 'react-native-svg';

const PenIcon = ({width = 20, height = 20}) => {
  return (
    <View>
      <Svg width={width} height={height} viewBox="0 0 11 12" fill="none">
        <Path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M7.41578 1.15457C8.19683 0.373524 9.46316 0.373525 10.2442 1.15457L10.2783 1.18867C11.0594 1.96972 11.0594 3.23605 10.2783 4.0171L5.25183 9.04358L2.3893 6.18105L7.41578 1.15457ZM2.03148 6.53886L4.894 9.40139L2.15372 10.3148C1.85951 10.4129 1.53514 10.3363 1.31584 10.117C1.09655 9.89773 1.01998 9.57336 1.11805 9.27915L2.03148 6.53886ZM0.737631 10.0755L0.242424 11.1905L1.35739 10.6953L0.737631 10.0755Z"
          fill="white"
        />
      </Svg>
    </View>
  );
};

export default PenIcon;
