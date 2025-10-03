import React,{ ReactNode } from 'react';
import { ViewStyle } from 'react-native';


export interface InputTextProps {
  title: string;
  placeholder: string;
  icon?: ReactNode;
  show?: boolean;
  styles?:string;
  marginVertical?: number;
  backgroundColor?: string;
  placeholderTextColor?: string;
  rightIcon?: ReactNode;
  onPress?: () => void;
  keyboard?: string | any;
  // onChangeText?:(input:string)=>void;
  value?:string,
  additionalInput?: any, // New prop for additional input like country code
  titleStyle?: ViewStyle,
  placeholderStyle?: ViewStyle,
  onChange?:(input:string)=>void
  onChangeText?:(input:string)=>void
}
