import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Image, StatusBar, StyleSheet} from 'react-native';
import AllPlaces from './src/screens/AllPlaces';
import AddPlace from './src/screens/AddPlace';
import IconButton from './src/components/UI/IconButton';
import {Colors} from './helper/Colors';
import Map from './src/screens/Map';
import {useEffect, useState} from 'react';
import {init} from './src/util/DataBase';
import PlaceDetails from './src/screens/PlaceDetails';

const Stack = createNativeStackNavigator();

const App = () => {
  const [dbInitialized, setDbInitialized] = useState(false);

  useEffect(() => {
    init()
      .then(() => {
        setDbInitialized(true);
      })
      .catch(error => {
        console.log('error', error);
      });
  });

  //loader put here
  return (
    <>
      <StatusBar barStyle={'dark-content'} />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {backgroundColor: Colors.primary500},
            headerTintColor: Colors.gray700,
            contentStyle: {backgroundColor: Colors.gray700},
          }}>
          <Stack.Screen
            name="AllPlaces"
            component={AllPlaces}
            options={({navigation}) => ({
              headerRight: () => (
                <IconButton onPress={() => navigation.navigate('AddPlace')} />
              ),
            })}
          />
          <Stack.Screen
            name="AddPlace"
            component={AddPlace}
            options={{title: 'Add a new places'}}
          />
          <Stack.Screen name="Map" component={Map} />
          <Stack.Screen
            name="PlaceDetails"
            component={PlaceDetails}
            options={{title: 'Loading Places...'}}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
};

export default App;
