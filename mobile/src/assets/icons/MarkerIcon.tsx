import {Image, ImageBackground, StyleSheet, View} from 'react-native';
import React, {memo, useEffect, useState} from 'react';
import Svg, {Path} from 'react-native-svg';
import {COLORS} from '@/theme/theme';

const MarkerIcon = ({url, loading}: {url?: string; loading: boolean}) => {
  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        width: 100,
        height: 100,
      }}>
      {/* <Image
        source={{uri: url}}
        width={60}
        height={60}
        progressiveRenderingEnabled
        style={{
          borderRadius: 100,
          borderWidth: 3,
          borderColor: COLORS.redColor,
          resizeMode: 'cover',
        }}
      /> */}

      <View style={{zIndex: 10, marginTop: -10}}>
        <Svg width="28" height="34" viewBox="0 0 28 34" fill="none">
          <Path
            d="M14 24C19.5228 24 24 19.5228 24 14C24 8.47715 19.5228 4 14 4C8.47715 4 4 8.47715 4 14C4 19.5228 8.47715 24 14 24Z"
            fill="white"
          />
          <Path
            d="M14.0003 18.1997C16.3198 18.1997 18.2001 16.3194 18.2001 14C18.2001 11.6805 16.3198 9.80019 14.0003 9.80019C11.6808 9.80019 9.80054 11.6805 9.80054 14C9.80054 16.3194 11.6808 18.1997 14.0003 18.1997Z"
            fill="#FF524D"
          />
          <Path
            d="M14 0C10.2883 0.00428217 6.72982 1.48065 4.10523 4.10523C1.48065 6.72982 0.00428217 10.2883 0 14C0 21.3964 11.7603 31.5468 13.0951 32.6805L14 33.4456L14.9049 32.6805C16.2397 31.5468 28 21.3952 28 14C27.9957 10.2883 26.5193 6.72982 23.8948 4.10523C21.2702 1.48065 17.7117 0.00428217 14 0ZM14 20.9988C12.6155 20.9988 11.2622 20.5883 10.111 19.8191C8.95986 19.05 8.06266 17.9567 7.53284 16.6776C7.00303 15.3985 6.86441 13.9911 7.1345 12.6332C7.4046 11.2753 8.07129 10.0281 9.05025 9.0491C10.0292 8.07013 11.2765 7.40344 12.6344 7.13335C13.9922 6.86325 15.3997 7.00187 16.6788 7.53169C17.9579 8.0615 19.0511 8.95871 19.8203 10.1099C20.5895 11.261 21 12.6144 21 13.9988C21 15.8554 20.2625 17.6358 18.9497 18.9486C17.637 20.2613 15.8565 20.9988 14 20.9988Z"
            fill="#00AF9E"
          />
        </Svg>
      </View>
    </View>
  );
};

export default memo(MarkerIcon);

const styles = StyleSheet.create({});
