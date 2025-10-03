import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import styles from './style';
import { external } from '../../../styles/externalStyle';
import { SocialButtonProps } from './types';
import { useValues } from '../../../../App';
import { useNavigation } from '@react-navigation/native';

const SocialButton: React.FC<SocialButtonProps> = ({ value, title }) => {
  const { navigate } = useNavigation();

  const { textColorStyle, bgFullLayout } = useValues();



  return (
    <TouchableOpacity onPress={() => navigate('Payment')}
      style={[styles.container, { backgroundColor: bgFullLayout }]}>
      <View style={[external.fd_row, external.ai_center]}>
        {value}
        <Text style={[styles.title, { color: textColorStyle }]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default SocialButton;
