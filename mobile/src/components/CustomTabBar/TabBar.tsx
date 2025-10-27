import {StyleSheet, Text, View, Pressable} from 'react-native';
import React, {FC, ReactNode} from 'react';

import {COLORS, SIZES} from '@/theme/theme';

const TabBar: FC<{
  label: string | undefined;
  onPress: () => void;
  focused: boolean;
  tabBarIcon: (
    focused: boolean,
    color?: string | undefined,
    size?: number | undefined,
  ) => ReactNode;
  badge?: number; // Новый проп для бейджа
  badgeColor: string; // Новый проп для бейджа
  badgeDot: boolean;
}> = ({label, onPress, focused, tabBarIcon, badge, badgeColor = COLORS.redColor, badgeDot = false}) => {
  return (
    <Pressable onPress={onPress} style={styles.tabBarButton}>
      <View style={styles.iconContainer}>
        {tabBarIcon && tabBarIcon(focused)}

        {/* Бейдж */}
        {badge && badge > 0 ? (
          <View style={[styles.badgeContainer, {backgroundColor: badgeColor}]}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        ) : null}
        {badgeDot ? <View style={[styles.badgeDotContainer, {backgroundColor: badgeColor}]}></View> : null}
      </View>

      <Text
        style={[
          styles.label,
          {color: focused ? COLORS.blueColor : COLORS.blackColor},
        ]}>
        {label}
      </Text>
    </Pressable>
  );
};

export default TabBar;

const styles = StyleSheet.create({
  tabBarButton: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 20,
  },
  iconContainer: {
    position: 'relative',
  },
  badgeContainer: {
    position: 'absolute',
    top: -5,
    right: -10,
    backgroundColor: 'red',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeDotContainer: {
    position: 'absolute',
    top: -5,
    right: -10,
    backgroundColor: 'red',
    borderRadius: 5,
    minWidth: 9,
    height: 9,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  label: {
    fontSize: SIZES.xsmall,
    fontWeight: '300',
    marginTop: 6,
  },
});
