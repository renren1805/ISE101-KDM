import { Image, StyleSheet } from 'react-native';

export default function CampusBanner() {
  return (
    <Image
      source={require('../../assets/images/campus-seal.png')}
      style={styles.banner}
      accessibilityLabel="Campus Connect banner"
      resizeMode="contain"
    />
  );
}

const styles = StyleSheet.create({
  banner: {
    width: '100%',
    height: 130,
    marginTop: 12,
    backgroundColor: '#FFFFFF',
  },
});
