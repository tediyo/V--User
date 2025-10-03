import { createNavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from './src/navigation/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';


type navigation = NativeStackNavigationProp<RootStackParamList>;
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export function navigate<RouteName extends keyof RootStackParamList>(name: RouteName, params?: RootStackParamList[RouteName]) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name,params);
  }
}
