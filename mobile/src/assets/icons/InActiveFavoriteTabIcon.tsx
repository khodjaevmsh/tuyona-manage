import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Svg, {Path} from 'react-native-svg';

const InActiveFavoriteTabIcon = () => {
  return (
    <View>
      <Svg width="18" height="17" viewBox="0 0 18 17" fill="none">
        <Path
          d="M13.1236 0C12.2793 0.0140502 11.4535 0.267324 10.7295 0.73424C10.0054 1.20116 9.40886 1.86518 9 2.65923C8.59114 1.86518 7.99456 1.20116 7.27053 0.73424C6.54651 0.267324 5.72066 0.0140502 4.87642 0C3.53067 0.0628728 2.26277 0.6957 1.34974 1.76022C0.436708 2.82474 -0.0472366 4.23441 0.00364152 5.68125C0.00364152 9.34681 3.59143 13.3472 6.60088 16.0605C7.27282 16.6673 8.12235 17 9 17C9.87765 17 10.7272 16.6673 11.3991 16.0605C14.4086 13.3472 17.9964 9.3453 17.9964 5.68125C18.0472 4.23441 17.5633 2.82474 16.6503 1.76022C15.7372 0.6957 14.4693 0.0628728 13.1236 0Z"
          fill="#CDCDCD"
        />
      </Svg>
    </View>
  );
};

export default InActiveFavoriteTabIcon;

const styles = StyleSheet.create({});
