import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useAppSelector} from '@/providers/redux/type.ts';
import {useAppContext} from '@/providers/context/context.tsx';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {Providers} from '@/types/types.ts';

import {COLORS, height, width} from '@/theme/theme.ts';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/core';
import Ionicons from 'react-native-vector-icons/Ionicons';
import useUserProfileScreen from '@/common/hooks/useUserProfileScreen.tsx';
import {useTranslation} from "react-i18next";
import {ConfirmModal} from "@/components/Modals/ConfirmModal.component.tsx";
import {getUsersProviders} from "@/store/apis/provider/GET";

const ProviderMainLogin = () => {
  const {user} = useAppSelector(state => state.user);
  const {accessToken, language, setProviderId} = useAppContext();
  const navigation = useNavigation<any>();
  const {t} = useTranslation()

  const [providers, setProviders] = useState<Providers[]>([]);
  const [loading, setLoading] = useState(true);
  const {logout} = useUserProfileScreen();

  const [showModal, setShowModal] = useState<boolean>(false);

  const logOutProvider = () => {
    setShowModal(true);
  };

  useEffect(() => {
    (async () => {
      const result: Response | undefined = await getUsersProviders({user, language, accessToken})
      if (result!.status !== 200) {
        Toast.show({
          type: 'error',
          text1: t('error'),
          text2: t('throwNewError'),
        });
        return;
      }
      const res = await result!.json();
      setProviders(res);
      setLoading(false);
    })();
  }, [user?.id, accessToken, language]);
  const providerScreenNavigation = (id: string) => {
    setProviderId(id);
    navigation.navigate('Tab');
  };

  if (loading) {
    return (
      <View>
        <ActivityIndicator size={18} color={COLORS.blueColor} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {showModal && <ConfirmModal deleteAcc={logout} text={t('delAcc')} cancel={setShowModal} />}
      <Image
        style={{
          width: 500,
          height: 200,
          resizeMode: 'contain',
          marginBottom: 30,
        }}
        source={require('@assets/image/Tuyona_logo_gold.png')}
      />
      <ScrollView
        contentContainerStyle={{
          gap: 10,
        }}>
        {providers?.map(provider => {
          return (
            <TouchableOpacity
              key={provider.id}
              onPress={() => providerScreenNavigation(provider.id)}
              style={styles.btn}>
              <Image
                source={{uri: provider.logo}}
                width={100}
                height={100}
                resizeMethod="resize"
                style={styles.img}
              />
              <Text style={styles.name}>{provider.name_ru}</Text>
            </TouchableOpacity>
          );
        })}
        <TouchableOpacity
          onPress={logOutProvider}
          style={[
            styles.btn,
            {
              width: undefined,
              paddingHorizontal: 12,
              paddingVertical: 12,
              justifyContent: 'space-between',
            },
          ]}>
          <Ionicons name="log-out" size={22} color={COLORS.blueColor} />
          <Text style={[styles.name, {fontSize: 16, color: COLORS.blueColor}]}>
            {t('exit')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProviderMainLogin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 30,
  },
  btn: {
    backgroundColor: COLORS.mainColor,
    borderRadius: 18,
    alignItems: 'center',
    flexDirection: 'row',
    padding: 10,
  },
  img: {maxWidth: 100, height: 100, borderRadius: 12},
  name: {
    color: COLORS.blackColor,
    width: width * 0.9 - 130,
    fontSize: 20,
    marginLeft: 20,
  },
});
