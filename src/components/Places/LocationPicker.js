import {StyleSheet, Text, View} from 'react-native';
import OutLinedButton from '../UI/OutLinedButton';
import {Colors} from '../../../helper/Colors';
import Geolocation from '@react-native-community/geolocation';

import {WebView} from 'react-native-webview';
import {useEffect, useState} from 'react';
import {useNavigation, useRoute, useIsFocused} from '@react-navigation/native';

const LocationPicker = ({onPickLocation}) => {
  const [pickedLocation, setPickedLocation] = useState(null);

  const [isMapCheck, setIsMapChecked] = useState(true);
  const navigation = useNavigation();
  const route = useRoute();
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused && route.params) {
      const mapPickedLocation = {
        lat: route?.params?.pickedLat,
        lng: route?.params?.pickedLng,
      };
      setPickedLocation(mapPickedLocation);
    }
  }, [route, isFocused]);

  useEffect(() => {
    onPickLocation(pickedLocation);
  }, [pickedLocation, onPickLocation]);

  const getLocationHandler = () => {
    Geolocation.getCurrentPosition(info => {
      setPickedLocation({
        lng: info.coords.longitude,
        lat: info.coords.latitude,
      });

      setIsMapChecked(true);
    });
  };

  const pickOnMapHandler = () => {
    navigation.navigate('Map');
  };

  const locationPreView = () => {
    return (
      <>
        {isMapCheck && pickedLocation ? (
          <View style={{flex: 1}}>
            <WebView
              style={styles.image}
              source={{
                html: `<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14769.164996863625!2d${pickedLocation.lng}!3d${pickedLocation.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1707475603919!5m2!1sen!2sin" width="1000" height="1000" style="border:0;" allowfullscreen="true" loading="fast"></iframe>`,
              }}
              onError={syntheticEvent => {
                const {nativeEvent} = syntheticEvent;
                console.warn('WebView error: ', nativeEvent);
              }}
            />
          </View>
        ) : (
          <View>
            <Text>No location set yet.</Text>
          </View>
        )}
      </>
    );
  };

  return (
    <View style={{flex: 1}}>
      <View style={styles.mapPreview}>{locationPreView()}</View>
      <View style={styles.actions}>
        <OutLinedButton
          icon={require('../../assets/Images/location.png')}
          onPress={getLocationHandler}>
          Locate User
        </OutLinedButton>
        <OutLinedButton
          icon={require('../../assets/Images/maps.png')}
          onPress={pickOnMapHandler}>
          Pick on Map
        </OutLinedButton>
      </View>
    </View>
  );
};

export default LocationPicker;

const styles = StyleSheet.create({
  mapPreview: {
    width: '100%',
    height: 200,
    marginVertical: 8,
    backgroundColor: Colors.primary100,
    borderRadius: 4,
    overflow: 'hidden',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
