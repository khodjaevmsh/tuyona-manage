import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Svg, {Path} from 'react-native-svg';

const InactiveStar = () => {
  return (
    <View>
      <Svg width="17" height="17" viewBox="0 0 17 17" fill="none">
        <Path
          d="M8.58065 13.6996L12.4721 16.0596C13.2289 16.5185 14.1649 15.8405 13.9647 14.9784L12.9303 10.5229L16.3805 7.5197C17.0467 6.93979 16.6889 5.84406 15.8088 5.76904L11.2728 5.38236L9.50203 1.18434C9.1582 0.369212 8.00309 0.369213 7.65926 1.18434L5.88848 5.38236L1.35246 5.76904C0.472387 5.84406 0.114615 6.93979 0.780841 7.5197L4.23103 10.5229L3.19658 14.9784C2.99641 15.8405 3.93243 16.5185 4.68922 16.0596L8.58065 13.6996Z"
          fill="#00AF9E"
        />
      </Svg>
    </View>
  );
};

export default InactiveStar;

const styles = StyleSheet.create({});
