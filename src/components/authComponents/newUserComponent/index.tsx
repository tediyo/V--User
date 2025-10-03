import {Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {commonStyles} from '../../../styles/commonStyle';
import styles from './style';
import {NewUserTextProps} from './types';
import {useValues} from '../../../../App';

const NewUserComponent: React.FC<NewUserTextProps> = ({
  title,
  subtitle,
  onPress,
}) => {
  const {textColorStyle, viewRTLStyle, t} = useValues();

  return (
    <View style={[styles.newUserContainer, {flexDirection: viewRTLStyle}]}>
      <Text style={[styles.newUserText]}>{title}</Text>
      <TouchableOpacity onPress={onPress}>
        <Text style={[styles.signUpText]}>
          {subtitle}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default NewUserComponent;
