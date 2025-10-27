import React, {useEffect} from "react";
import { View, StyleSheet } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Animated, {useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing} from "react-native-reanimated";
import {COLORS, height, width} from "@/theme/theme.ts";

const SQUARES_COUNT = 50; // Количество квадратиков

// Функция для генерации случайного числа в диапазоне
const getRandomValue = (min: number, max: number) => Math.random() * (max - min) + min;



// Компонент анимированного квадратика
const AnimatedSquare = ({index}) => {
  const translateX = useSharedValue(getRandomValue(-width / 2, width / 2));
  const translateY = useSharedValue(getRandomValue(0, height));
  const rotate = useSharedValue(getRandomValue(0, 360));

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(getRandomValue(-width / 4, width / 4), {
        duration: getRandomValue(9000, 20000), // Разная скорость
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );

    translateY.value = withRepeat(
      withTiming(getRandomValue(0, height), {
        duration: getRandomValue(9000, 20000), // Разная скорость
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
    rotate.value = withRepeat(
      withTiming(getRandomValue(0, 50), {
        duration: getRandomValue(9000, 20000) * 100, // Разная скорость
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: `${rotate.value.toFixed(2)} deg` },
    ],
  }));

  return <Animated.View style={[styles.square, {backgroundColor: index % 2 == 1 ? COLORS.redColor: COLORS.greenColor}, animatedStyle]} />;
};

const GoldBackground = () => {
  const translateX = useSharedValue(0);

  React.useEffect(() => {
    translateX.value = withRepeat(withTiming(200, { duration: 4000 }), -1, true);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={styles.container}>
      {Array.from({ length: SQUARES_COUNT }).map((_, index) => (
        <AnimatedSquare key={index} index={index} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width,
    backgroundColor: "#000", // Чёрный фон для контраста
    justifyContent: "center",
    alignItems: "center",
  },
  square: {
    width: 100,
    height: 100,
    backgroundColor: '#fff',
    borderWidth: 5,
    borderRadius: 50,
    borderBottomLeftRadius: 0
  },
});

export default GoldBackground;
