import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Svg, {Path} from 'react-native-svg';

const BackgroundBtn = () => {
  return (
    <View style={{opacity: 0.2}}>
      <Svg width="34" height="121" viewBox="0 0 34 121" fill="none">
        <Path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M33.3388 93.2595V120.847H6.32559C19.372 117.085 29.6523 106.586 33.3388 93.2595Z"
          fill="#535B5B"
        />
        <Path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M0.578073 32.9777L33.3389 0.149506V61.0731C33.3389 61.0731 27.27 50.047 22.6105 45.3778C16.3808 39.1353 8.75029 35.3101 0.578073 32.9777Z"
          fill="#535B5B"
        />
      </Svg>
    </View>
  );
};

export default BackgroundBtn;

const styles = StyleSheet.create({});
