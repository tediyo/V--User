import Svg, {Line} from 'react-native-svg';
import React from 'react';

export function Remove({color}: {color?: string}) {
  return (
    <Svg width="16" height="20" viewBox="0 0 132.35 784.89" fill="black">
      <Line
        x1="-2000"
        y1="376.63"
        x2="961.76"
        y2="376.63"
        stroke={color || '#232e62'}
        strokeWidth="90"
        strokeLinecap="round"
        strokeMiterlimit="10"
      />
    </Svg>
  );
}
