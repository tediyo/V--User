import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './styles';

const MultiStop: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Multiple stops, top drivers, affordable{'\n'} fares and more with rido
        rentals.
      </Text>
    </View>
  );
};

export default MultiStop;
