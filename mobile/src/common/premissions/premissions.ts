import { useTranslation } from 'react-i18next';
import {PermissionsAndroid, Platform} from 'react-native';

//GALLERY PERMISSION
export const galleryPermission = async () => {
  const {t} = useTranslation();
  let granted;
  try {
    if (Platform.OS === 'ios') {
      granted = true; // iOS permissions are requested in Info.plist
    } else {
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
        {
          title: t('galleryPermission'),
          message: t('getGalleryPermission'),
          buttonNeutral: t('notNow'),
          buttonNegative: t('calcel'),
          buttonPositive: 'Ok',
        },
      );
      granted = PermissionsAndroid.RESULTS.GRANTED;
    }

    return granted;
  } catch (err) {
    console.warn(err);
  }
};

//LOCATION PERMISSION
export const requestLocationPermission = async () => {
  let granted;
  try {
    if (Platform.OS === 'ios') {
      granted = true; // iOS permissions are requested in Info.plist
    } else {
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'This app requires access to your location.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      granted = PermissionsAndroid.RESULTS.GRANTED;
    }
    return granted;
  } catch (err) {
    console.warn(err);
  }
};
