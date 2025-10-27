import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Svg, {Path, Rect} from 'react-native-svg';

const PlusIcon = () => {
  return (
    <View>
      <Svg width="25" height="25" viewBox="0 0 50 50" fill="none">
        <Rect x="21.2266" width="7.54717" height="50" fill="white"/>
        <Rect y="28.7736" width="7.54717" height="50" transform="rotate(-90 0 28.7736)" fill="white"/>
      </Svg>

    </View>
  );
};

export default PlusIcon;

const styles = StyleSheet.create({});
