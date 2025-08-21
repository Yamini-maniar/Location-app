import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {launchCamera} from 'react-native-image-picker';
import {Colors} from '../../../helper/Colors';

import Permissions from '../../../helper/Permission';
import {useState} from 'react';
import OutLinedButton from '../UI/OutLinedButton';

const ImagePicker = ({onTakeImage}) => {
  const [pickedImage, setPickedImage] = useState();
  const takeImageHandler = async () => {
    const isCameraOpen = await Permissions.getCameraPermission();

    if (isCameraOpen) {
      launchCamera({quality: 0.5}, response => {
        if (response.didCancel) {
          console.log('User cancelled camera');
        } else if (response.errorMessage) {
          console.log('Camera error', response.errorMessage);
        } else {
          let imgUri = response.uri || response.assets?.[0]?.uri;
          setPickedImage(imgUri);
          onTakeImage(imgUri);
        }
      });
    }
  };

  let imagePreview = <Text>No image taken yet.</Text>;

  if (pickedImage) {
    imagePreview = <Image source={{uri: pickedImage}} style={styles.image} />;
  }
  return (
    <View>
      <View style={styles.imagePreview}>{imagePreview}</View>
      <OutLinedButton
        icon={require('../../assets/Images/camera.png')}
        onPress={takeImageHandler}>
        Take Image
      </OutLinedButton>
    </View>
  );
};

export default ImagePicker;

const styles = StyleSheet.create({
  imgPick: {
    alignItems: 'center',
  },
  imgPickTxt: {
    color: Colors.primary400,
  },
  imagePreview: {
    width: '100%',
    height: 200,
    marginVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary100,
    borderRadius: 4,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
