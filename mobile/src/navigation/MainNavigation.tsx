import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react-native';
import InfoScreen from '@/screens/InfoScreen/InfoScreen';
import {MainNavigationStack} from './types';
import ProviderScreen from '@/screens/ProviderScreen/ProviderScreen';
import ServicePriceScreen from "@/screens/ServicePricesScreen/ServicePriceScreen.tsx";

const Stack = createNativeStackNavigator<MainNavigationStack>();

const MainNavigation = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Provider" component={ProviderScreen} />
      <Stack.Screen name="ServicePrice" component={ServicePriceScreen} />
      {/* <Stack.Screen name="Main" component={MainScreen} /> */}
      {/* <Stack.Screen name="ServiceList" component={ServiceListScreen} /> */}
      <Stack.Screen name="Info" component={InfoScreen} />

      {/* <Stack.Screen name="Search" component={SearchScreen} /> */}
    </Stack.Navigator>
  );
};

export default MainNavigation;
