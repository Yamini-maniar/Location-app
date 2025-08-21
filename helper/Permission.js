import Geolocation from '@react-native-community/geolocation';
import {Platform} from 'react-native';
import {PERMISSIONS, request} from 'react-native-permissions';

const getCameraPermission = () => {
  return new Promise((resolve, reject) => {
    request(
      Platform.select({
        android: PERMISSIONS.ANDROID.CAMERA,
        ios: PERMISSIONS.IOS.CAMERA,
      }),
    )
      .then(response => {
        console.log('response', response);

        if (response === 'granted') {
          resolve(true);
        } else {
          resolve(false);
        }
      })
      .catch(() => resolve(false));
  });
};

const Permissions = {
  getCameraPermission,
};

export default Permissions;
