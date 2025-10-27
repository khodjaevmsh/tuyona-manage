import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Svg, {Path} from 'react-native-svg';

const BackgroundBtnL = () => {
  return (
    <View style={{opacity: 0.2}}>
      <Svg width="34" height="121" viewBox="0 0 34 121" fill="none">
        <Path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M0.338969 93.2595V120.847H27.3522C14.3057 117.085 4.02547 106.586 0.338969 93.2595Z"
          fill="#535B5B"
        />
        <Path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M33.0997 32.9777L0.338867 0.149506V61.0731C0.338867 61.0731 6.40772 50.047 11.0673 45.3778C17.297 39.1353 24.9274 35.3101 33.0997 32.9777Z"
          fill="#535B5B"
        />
      </Svg>
    </View>
  );
};

export default BackgroundBtnL;

const styles = StyleSheet.create({});
