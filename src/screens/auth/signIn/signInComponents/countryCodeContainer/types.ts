import {DimensionValue} from 'react-native';

export interface CountryCodeType {
  width?: any | DimensionValue;
  phoneNumber:string;
  isValid:boolean;
  handlePhoneInputChange:(phoneInput:string)=>void;
}
