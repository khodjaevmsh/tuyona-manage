import {Image, View} from 'react-native';
import Svg, {Path} from 'react-native-svg';
import logoText from "../image/logo-text.png";

const Title = () => {
  return (
    <View>
      <Image source={logoText} style={{
        width: 200,
        height: 60,
        objectFit: 'cover'
      }} />
    </View>
  );
};

export default Title;
