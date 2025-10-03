import {DimensionValue} from 'react-native';

export interface ButtonProps {
  title?: string;
  onPress?: (() => void) | React.Dispatch<React.SetStateAction<any>>;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  height?: any;
  borderWidth?: any;
  fontSize?: any;
  width?: any;
  borderRadius?: any;
  style?: any;
  fontWeight?:any;
  image?:any
}
