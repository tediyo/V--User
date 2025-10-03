import {View} from 'react-native';
import React from 'react';
import {styles} from './styles';
import {VerticalLineType} from './types';

const VerticalLine: React.FC<VerticalLineType> = ({dynamicHeight, color}) => {
  return (
    <View
      style={[
        styles.verticalLine,
        {height: dynamicHeight || '100%'},
        {backgroundColor: color || '#DD1748'},
      ]}
    />
  );
};

export default VerticalLine;
