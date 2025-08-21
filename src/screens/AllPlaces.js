import {useIsFocused} from '@react-navigation/native';
import PlacesList from '../components/Places/PlacesList';
import {useEffect, useState} from 'react';
import {fetchPlaces} from '../util/DataBase';

const AllPlaces = ({route}) => {
  const [loadedPlaces, setLoadedPlaces] = useState([]);

  const isFocused = useIsFocused();

  const loadPlaces = async () => {
    const places = await fetchPlaces();
    setLoadedPlaces(places);
  };

  useEffect(() => {
    if (isFocused) {
      loadPlaces();
      // setLoadedPlaces(curPlaces => [...curPlaces, route?.params?.place]);
    }
  }, [isFocused]);
  return <PlacesList places={loadedPlaces} />;
};

export default AllPlaces;
