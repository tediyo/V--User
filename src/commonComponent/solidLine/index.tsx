import React from 'react';
import {View, ViewStyle} from 'react-native';
import {solidLineProps} from './types';
import colors from '../../themes/appColors';

const SolidLine: React.FC<solidLineProps> = props => {
  const {width, height, color, marginVertical} = props;

  const containerStyle: ViewStyle = {
    width: typeof width === 'number' ? width : '100%',
    height: height || 1,
    backgroundColor: color || colors.lightRed,
    marginVertical: marginVertical || 5,
  };

  return <View style={containerStyle} />;
};

export default SolidLine;
