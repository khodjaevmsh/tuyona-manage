import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Svg, {Circle, Path} from 'react-native-svg';

const InActiveSearchTabIcon = () => {
  return (
    <View>
      <Svg width="19" height="19" viewBox="0 0 19 19" fill="none">
        <Circle cx="8.5" cy="8.5" r="8.5" fill="#CDCDCD" />
        <Circle
          cx="8.49992"
          cy="8.50016"
          r="4.66667"
          fill="#7D7D7D"
          stroke="white"
          stroke-width="2"
        />
        <Path
          d="M8.5 5.6666C8.5 5.6666 9.67768 5.5976 10.54 6.45992C11.2449 7.16483 11.3333 8.49993 11.3333 8.49993"
          stroke="white"
          stroke-width="1.5"
          stroke-linecap="round"
        />
        <Path
          d="M14.1667 14.1665L16.9072 16.9069"
          stroke="#CDCDCD"
          stroke-width="3"
          stroke-linecap="round"
        />
      </Svg>
    </View>
  );
};

export default InActiveSearchTabIcon;

const styles = StyleSheet.create({});
