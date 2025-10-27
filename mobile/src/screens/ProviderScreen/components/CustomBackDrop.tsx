import React from 'react';
import {StyleSheet, Pressable, View, Text} from 'react-native';
import {BottomSheetBackdrop} from '@gorhom/bottom-sheet';
import {SVGs} from "@shared/SVGs.tsx";
import {COLORS, height, width} from '@/theme/theme';

const CustomBackdrop = (props: any) => {
  return (
    <BottomSheetBackdrop
      {...props}
      opacity={0.8}
      disappearsOnIndex={-1}
      appearsOnIndex={0}>
      <View style={styles.close}>
        <View
          style={{
            position: 'absolute',
            flexDirection: 'row',
            gap: 20,
            top: height / 2.9,
            alignSelf: 'center',
          }}>
          <SVGs.DownCloseIcon />

          <Text style={styles.text}>{t('close')}</Text>

          <SVGs.DownCloseIcon />
        </View>
      </View>
    </BottomSheetBackdrop>
  );
};

export default CustomBackdrop;

const styles = StyleSheet.create({
  close: {
    width: width,
    height: height,
    zIndex: 200,
  },
  text: {
    fontSize: 18,
    color: COLORS.mainColor,
    fontWeight: '800',
    zIndex: 200,
  },
});
