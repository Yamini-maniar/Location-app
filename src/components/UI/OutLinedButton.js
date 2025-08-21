import {Image, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {Colors} from '../../../helper/Colors';

const OutLinedButton = ({onPress, children, icon}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      //   style={pressed => [styles.button, pressed && styles.pressed]}
      style={styles.button}>
      <Image source={icon} style={styles.icon} />
      <Text style={styles.text}>{children}</Text>
    </TouchableOpacity>
  );
};

export default OutLinedButton;

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    margin: 4,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary500,
  },
  pressed: {
    opacity: 0.7,
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  text: {
    color: Colors.primary500,
  },
});
