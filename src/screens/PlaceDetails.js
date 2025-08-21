import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import OutLinedButton from '../components/UI/OutLinedButton';
import {Colors} from '../../helper/Colors';
import {useEffect, useState} from 'react';
import {fetchPlaceDetails} from '../util/DataBase';
import {useNavigation} from '@react-navigation/native';

const PlaceDetails = ({route}) => {
  const navigation = useNavigation();
  const [fetchedPlace, setFetchedPlace] = useState();

  const showOnMapHandler = () => {
    navigation.navigate('Map', {
      initialLat: fetchedPlace.lat,
      initialLng: fetchedPlace.lng,
    });
  };

  const selectedPlaceId = route.params.placeId;

  useEffect(() => {
    const loadPlaceData = async () => {
      const place = await fetchPlaceDetails(selectedPlaceId);
      setFetchedPlace(place);
      navigation.setOptions({
        title: place?.title,
      });
    };
    loadPlaceData();
  }, [navigation, selectedPlaceId]);

  if (!fetchedPlace) {
    return (
      <View style={styles.fallback}>
        <Text>Loading place data...</Text>
      </View>
    );
  }

  return (
    <ScrollView>
      <Image style={styles.image} source={{uri: fetchedPlace.imageUri}} />
      <View style={styles.locationContainer}>
        <View style={styles.addressContainer}>
          <Text style={styles.address}>{fetchedPlace.lat}</Text>
          <Text style={styles.address}>{fetchedPlace.lng}</Text>
        </View>
        <OutLinedButton
          icon={require('../assets/Images/maps.png')}
          onPress={showOnMapHandler}>
          View on map
        </OutLinedButton>
      </View>
    </ScrollView>
  );
};

export default PlaceDetails;

const styles = StyleSheet.create({
  fallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    height: '35%',
    minHeight: 300,
    width: '100%',
  },
  locationContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  addressContainer: {
    padding: 20,
  },
  address: {
    color: Colors.primary500,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
