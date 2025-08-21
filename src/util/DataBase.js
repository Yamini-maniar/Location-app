import {openDatabase} from 'react-native-sqlite-storage';
import {Place} from '../models/place';

const database = openDatabase({name: 'places'});

export const init = () => {
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS places (
            id INTEGER PRIMARY KEY NOT NULL,
            title TEXT NOT NULL,
            imageUri TEXT NOT NULL,
            lat REAL NOT NULL,
            lng REAL NOT NULL
        )`,
        [],
        () => {
          resolve();
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });
  return promise;
};

export const insertPlace = place => {
  const promise = new Promise((resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        'INSERT INTO places (title,imageUri,lat,lng) VALUES (?,?,?,?)',
        [place.title, place.imageUri, place.location.lat, place.location.lng],
        (_, result) => {
          resolve(result);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });
  return promise;
};

export const fetchPlaces = () => {
  const promise = new Promise(async (resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM places',
        [],
        (_, result) => {
          let places = [];

          let len = result.rows.length;

          for (let i = 0; i < len; i++) {
            let row = result.rows.item(i);
            places.push(row);
          }

          resolve(places);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });
  return promise;
};

export const fetchPlaceDetails = id => {
  const promise = new Promise(async (resolve, reject) => {
    database.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM places WHERE id=?',
        [id],
        (_, result) => {
          console.log('result', result);
          let places = [];

          let len = result.rows.length;

          for (let i = 0; i < len; i++) {
            let row = result.rows.item(i);
            places.push(row);
          }

          resolve(places[0]);
        },
        (_, error) => {
          reject(error);
        },
      );
    });
  });
  return promise;
};
