import {NativeStackNavigationProp} from '@react-navigation/native-stack';

export type RootNavigationStack = {
  Splash: undefined;
  Tab: undefined;
  Login: undefined;
  Register: undefined;
  MainProvider: undefined;
};

export type TabNavigationStack = {
  Main: undefined;
  Reminder: undefined;
  Calendar: undefined;
  ProfileStack: undefined;
  Cart: undefined;
  Map: undefined;
  Feedback: undefined;
};

export type MainNavigationStack = {
  MainProvider: undefined;
  ServiceList: undefined;
  Info: undefined;
  InfoList: {
    id: number;
  };
  Provider: {
    id: number;
  };
  ServicePrice: {
    id: number;
  };
  Search: undefined;
  Calendar: undefined;
};

export type ProfileNavigationStack = {
  Profile: undefined;
  Language: undefined;
  Settings: undefined;
  Cards: undefined;
  Edit: undefined;
};

export type ProfileNavigationProp = NativeStackNavigationProp<
  RootNavigationStack,
  'Register'
>;

export type RegisterNavigationProp = NativeStackNavigationProp<
  RootNavigationStack,
  'Tab'
>;
export type InfoNavigationProp = NativeStackNavigationProp<
  MainNavigationStack,
  'InfoList'
>;

export type ServiceProviderNavigationProp = NativeStackNavigationProp<
  MainNavigationStack,
  'Provider',
  'Login'
>;

export type ServiceListNavigationProp = NativeStackNavigationProp<
  MainNavigationStack,
  'ServiceList'
>;

export type EditNavigationProp = NativeStackNavigationProp<
  ProfileNavigationStack,
  'Edit'
>;

export type LoginNavigationProp = NativeStackNavigationProp<
  RootNavigationStack,
  'Login'
>;

export type SettingsNavigationProp = NativeStackNavigationProp<
  ProfileNavigationStack,
  'Language',
  'Settings'
>;
