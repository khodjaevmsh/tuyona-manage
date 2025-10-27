import { useTranslation } from 'react-i18next';
import React, {Alert, Linking} from 'react-native';

export const photoPermissionIos = () => {
  const {t} = useTranslation()
  Alert.alert(
    t('permissionNotGiven'),
    t('getPhotoPermission'),
    [
      {
        text: t('powerOnPermission'),
        onPress: async () => {
          Linking.openSettings();
        },
      },
      {
        text: t('calcel'),
        onPress: () => {
          console.log('Cancel Pressed');
        },
        style: 'cancel',
      },
    ],
    {cancelable: true},
  );
};
