import {StyleSheet, Image, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import useRefreshAccessToken from '@/common/hooks/useRefreshAccessToken';
import '@/common/services/i18next';
import {RegisterNavigationProp} from '@/navigation/types';
import {SVGs} from "@shared/SVGs.tsx";
import {COLORS, height, width} from '@/theme/theme';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSpring,
} from 'react-native-reanimated';
import {useAppSelector} from '@/providers/redux/type';
import messaging from '@react-native-firebase/messaging';
import {useAppContext} from '@/providers/context/context';
import GoldBackground from "@/assets/animations/GoldBackground.tsx";

interface NavigationProp {
  navigation: RegisterNavigationProp;
}

const SplashScreen = ({navigation}: NavigationProp) => {
  const {setProviderId} = useAppContext();
  const {isReady, isDone, banners} = useRefreshAccessToken();
  const rotation = useSharedValue(0);
  const [url, setUrl] = useState('');
  const {user} = useAppSelector(state => state.user);
  useEffect(() => {
    const getUrlAsync = async () => {
      const message = await messaging().getInitialNotification();
      if (message?.data && message?.data !== undefined && message?.data?.id) {
        if (message?.data.type === 'event') {
          setUrl(`event/${message?.data.id}/${message?.data.status}`);
        }
        if (message?.data.type === 'application') {
          setUrl(`application/${message?.data.id}/${message?.data.status}`);
        }
        if (message?.data.provider_id) {
          setProviderId(message?.data.provider_id);
        }
      }
    };

    getUrlAsync();
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotate: `${rotation.value}deg`, // Преобразование значения в угол поворота
        },
      ],
    };
  });
  //
  useEffect(() => {
    rotation.value = withRepeat(
      withSpring(360, {
        stiffness: 40,
        damping: 20,
      }),
      -1, // Бесконечный цикл
      false,
    );
  }, []);
  //Splash timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        if (!user) {
          navigation.navigate('Login');
          return;
        }
        if (url.includes('event')) {
          const pieces = url.split('/');
          const params = {
            id: pieces[1],
            status: pieces[2],
          };
          navigation.navigate('Tab', {
            screen: 'Calendar',
            initial: false,
            params: params,
          });
        } else if (url.includes('application')) {
          const pieces = url.split('/');
          const params = {
            id: pieces[1],
            status: pieces[2],
          };
          navigation.navigate('Tab', {
            screen: 'Application',
            initial: false,
            params: params,
          });
        } else {
          navigation.replace('MainProvider');
        }
      } catch (e) {
        console.log('error navigate', e);
      }
    }, 2600);

    return () => {
      return clearTimeout(timer);
    };
  }, [isReady, isDone, banners]);

  return (
    <View style={styles.splash}>
      <View style={{
        position: 'absolute',
        height: height,
        width: width,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <GoldBackground/>
      </View>
      <View style={{
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <Animated.View style={logoAnimatedStyle}>
          <SVGs.Logo />
        </Animated.View>

        <View style={styles.title}>
          <Animated.View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <SVGs.Title />
          </Animated.View>
        </View>
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.blackColor,
  },
  title: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    width: width,
    marginTop: 20,
  },
});
