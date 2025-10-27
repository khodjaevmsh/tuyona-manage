import {StyleSheet, View, PermissionsAndroid, Appearance} from 'react-native';
import React, {useCallback, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';
import {store} from './src/providers/redux/store';
import {AppContextProvider} from './src/providers/context/context';
import {Provider} from 'react-redux';
import {BottomSheetModalProvider} from '@gorhom/bottom-sheet';
import RootNavigation from './src/navigation/RootNavigation';
import messaging from '@react-native-firebase/messaging';
import {PortalProvider} from "./src/providers/context/portal";
const App = () => {
  Appearance.setColorScheme('light');
  const getToken = async () => {
    try {
      const token = await messaging().getToken();
    } catch (error) {
      console.log(error);
    }
  };
  const requestUserPermission = useCallback(async () => {
    await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
    await messaging().requestPermission();
    await getToken();
  }, []);
  useEffect(() => {
    requestUserPermission();
  }, []);
  return (
      <PortalProvider>
        <Provider store={store}>
          <AppContextProvider>
            <NavigationContainer>
              <GestureHandlerRootView style={styles.gesture}>
                <SafeAreaProvider>
                  <BottomSheetModalProvider>
                    <View style={styles.app}>
                      {/* <DrawerNavigation /> */}
                      <RootNavigation />
                      <Toast />
                    </View>
                  </BottomSheetModalProvider>
                </SafeAreaProvider>
              </GestureHandlerRootView>
            </NavigationContainer>
          </AppContextProvider>
        </Provider>
      </PortalProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  gesture: {
    flex: 1,
  },
  app: {
    flex: 1,
  },
});
