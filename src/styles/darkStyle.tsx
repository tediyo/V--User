import color from '../themes/appColors';

export const bgFullStyle = (value: boolean): string => {
  var direction = value ? color.darkHeader : color.whiteColor;
  return direction;
};
export const bgFullLayout = (value: boolean): string => {
  var direction = value ? color.darkHeader : color.lightGray;
  return direction;
};
export const bgContainer = (value: boolean): string => {
  var direction = value ? '#343434' : color.whiteColor;
  return direction;
};
export const lineContainer = (value: boolean): string => {
  var direction = value ? 'red' : color.lightGray;
  return direction;
};
export const ShadowContainer = (value: boolean): string => {
  var direction = value ? '#474747' : '#E9E9E9';
  return direction;
};
export const textColorStyle = (value: boolean): string => {
  var direction = value ? color.whiteColor : color.primaryText;
  return direction;
};
export const iconColorStyle = (value: boolean): string => {
  var direction = value ? color.whiteColor : '#1F1F1F';
  return direction;
};
export const linearColorStyle = (value: boolean): string => {
  var direction = value ? '#1F1F1F' : color.lightGray;
  return direction;
};
export const linearColorStyleTwo = (value: boolean): string => {
  var direction = value ? '#1F1F1F' : '#FFFFFF';
  return direction;
};
