import {createNativeStackNavigator} from '@react-navigation/native-stack';
import FavoriteScreen from '@/screens/FavoriteScreen/FavoriteScreen';
import ProviderScreen from '@/screens/ProviderScreen/ProviderScreen';

const Stack = createNativeStackNavigator();

const Favorites = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="WishList" component={FavoriteScreen} />
      <Stack.Screen name="InfoList" component={ProviderScreen} />
    </Stack.Navigator>
  );
};

export default Favorites;
