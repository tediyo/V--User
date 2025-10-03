import { DimensionValue, Dimensions, PixelRatio, Platform } from 'react-native';

export const SCREEN_HEIGHT = Dimensions.get('window').height;
export const SCREEN_WIDTH = Dimensions.get('window').width;

export const IsIOS = Platform.OS === 'ios';
export const IsIPAD = IsIOS && SCREEN_HEIGHT / SCREEN_WIDTH < 1.6;
export const IsHaveNotch = SCREEN_HEIGHT > 750;

export const IsTablet = SCREEN_WIDTH >= 600; // Consider tablets with width over 600
export const IsSmallPhone = SCREEN_HEIGHT <= 667; // iPhone 6, 7, 8 and similar devices
export const IsLargePhone = SCREEN_HEIGHT > 667 && SCREEN_HEIGHT < 896; // Standard phones like iPhone X, iPhone 11



export const windowHeight = (height: DimensionValue): number => {
  if (!height) {
    return 0;
  }

  // Adjust the scaling for different screen types
  let baseHeight = IsTablet ? 920 : 896; // Use 1024 for tablets, 896 for regular devices
  let tempHeight = SCREEN_HEIGHT * (parseFloat(height.toString()) / baseHeight);
  return PixelRatio.roundToNearestPixel(tempHeight);
};

export const windowWidth = (width: DimensionValue): number => {
  if (!width) {
    return 0;
  }

  // Adjust the scaling for different screen types
  let baseWidth = IsTablet ? 768 : 414; // Use 768 for tablets, 414 for regular devices
  let tempWidth = SCREEN_WIDTH * (parseFloat(width.toString()) / baseWidth);
  return PixelRatio.roundToNearestPixel(tempWidth);
};

export const fontSizes = {
  FONT6: windowWidth(6),
  FONT7: windowWidth(7),
  FONT8: windowWidth(8),
  FONT9: windowWidth(9),
  FONT10: windowWidth(10),
  FONT11: windowWidth(11),
  FONT12: windowWidth(12),
  FONT13: windowWidth(13),
  FONT14: windowWidth(14),
  FONT15: windowWidth(15),
  FONT16: windowWidth(16),
  FONT17: windowWidth(17),
  FONT18: windowWidth(18),
  FONT19: windowWidth(19),
  FONT20: windowWidth(20),
  FONT21: windowWidth(21),
  FONT22: windowWidth(22),
  FONT23: windowWidth(23),
  FONT24: windowWidth(24),
  FONT25: windowWidth(25),
  FONT26: windowWidth(26),
  FONT27: windowWidth(27),
  FONT28: windowWidth(28),
  FONT30: windowWidth(30),
  FONT31: windowWidth(31),
  FONT32: windowWidth(32),
};

type FontWeight= {
  WEIGHT100: string | number,
  WEIGHT200: string | number,
  WEIGHT300: string | number,
  WEIGHT400: string | number,
  WEIGHT500: string | number,
  WEIGHT600: string | number,
  WEIGHT700: string | number,
  WEIGHT800: string | number,
  WEIGHT900: string | number,
  BOLD: string  | number,

  
}

export const fontWeights:FontWeight = {

  WEIGHT100: '100',
  WEIGHT200: '200',
  WEIGHT300: '300',
  WEIGHT400: '400',
  WEIGHT500: '500',
  WEIGHT600: '600',
  WEIGHT700: '700',
  WEIGHT800: '800',
  WEIGHT900: '900',
  BOLD:      'bold'
  
}
