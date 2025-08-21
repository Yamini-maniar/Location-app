import {useNavigation} from '@react-navigation/native';
import {useCallback, useLayoutEffect, useState} from 'react';
import {Alert, StyleSheet} from 'react-native';
import MapView, {Marker} from 'react-native-maps';

import OutLinedButton from '../components/UI/OutLinedButton';

const Map = ({route}) => {
  const navigation = useNavigation();

  const initialLocation = route.params
    ? {
        lat: route.params.initialLat,
        lng: route.params.initialLng,
      }
    : null;

  const [selectedLocation, setSelectedLocation] = useState(initialLocation);

  const region = {
    latitude: initialLocation ? initialLocation.lat : 22.26325,
    longitude: initialLocation ? initialLocation.lng : 70.7855,
    latitudeDelta: 0.0943,
    longitudeDelta: 0.0434,
  };

  const selectLocationHandler = event => {
    if (initialLocation) {
      return;
    }
    const lat = event?.nativeEvent?.coordinate?.latitude;
    const lng = event?.nativeEvent?.coordinate?.longitude;

    setSelectedLocation({lat: lat, lng: lng});
  };

  const savePickedLocationHandler = useCallback(() => {
    if (!selectedLocation) {
      Alert.alert(
        'No location picked',
        'You have to pick a location(by tapping on the map) first',
      );
      return;
    }
    navigation.navigate('AddPlace', {
      pickedLat: selectedLocation.lat,
      pickedLng: selectedLocation.lng,
    });
  }, [navigation, selectedLocation]);

  useLayoutEffect(() => {
    if (initialLocation) {
      return;
    }
    navigation.setOptions({
      headerRight: () => (
        <OutLinedButton
          icon={require('../assets/Images/save.png')}
          onPress={savePickedLocationHandler}
        />
      ),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <MapView
      initialRegion={region}
      style={styles.map}
      onPress={selectLocationHandler}>
      {selectedLocation && (
        <Marker
          title="Picked location"
          coordinate={{
            latitude: selectedLocation?.lat,
            longitude: selectedLocation?.lng,
          }}
        />
      )}
    </MapView>
  );
};

export default Map;

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
