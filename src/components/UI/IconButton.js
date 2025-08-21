import {Image, StyleSheet, TouchableOpacity} from 'react-native';

const IconButton = ({onPress}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.addView}>
      <Image
        source={require('../../assets/Images/plus.png')}
        style={styles.addBtn}
      />
    </TouchableOpacity>
  );
};

export default IconButton;

const styles = StyleSheet.create({
  addView: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 20,
    height: 20,
    padding: 10,
  },
  addBtn: {
    width: 18,
    height: 18,
  },
});
