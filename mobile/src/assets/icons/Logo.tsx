import {Image, Text} from 'react-native';
import {View} from 'react-native';
import logoIcon from '@/assets/image/logo-icon.png'


const Logo = () => {
  return (
    <View>
      <Image source={logoIcon} style={{
        height: 140,
        width: 140
      }} />
    </View>
  );
};

export default Logo;
