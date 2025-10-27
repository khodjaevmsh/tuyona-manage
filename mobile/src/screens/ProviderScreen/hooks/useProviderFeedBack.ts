import AsyncStorage from '@react-native-async-storage/async-storage';
import {useAppContext} from '@/providers/context/context';
import {useNavigation} from '@react-navigation/native';
import {UserFeedBack} from '../types';

const useProviderFeedBack = () => {
  const {accessToken} = useAppContext();
  const navigation = useNavigation<any>();

  const checkUserAuth = async (userFeedback: UserFeedBack) => {
    const {comment, providerId, rating} = userFeedback;
    let isUser;
    if (accessToken) {
      isUser = true;
    } else if (
      !accessToken &&
      comment.trim().length > 0 &&
      providerId &&
      rating
    ) {
      await AsyncStorage.setItem('@comment', JSON.stringify(userFeedback));
      isUser = false;
    }
    return isUser;
  };

  return {checkUserAuth};
};

export default useProviderFeedBack;
