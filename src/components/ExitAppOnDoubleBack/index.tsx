import {useEffect, useState} from 'react';
import {BackHandler, ToastAndroid, Platform} from 'react-native';
import {useNavigation} from '@react-navigation/native';

const ExitAppOnDoubleBack = () => {
  const [backPressCount, setBackPressCount] = useState(0);
  const navigation = useNavigation();

  useEffect(() => {
    const backAction = () => {
      if (backPressCount === 1) {
        BackHandler.exitApp();
        return true;
      } else {
        setBackPressCount(1);
        ToastAndroid.show('Press back again to exit', ToastAndroid.SHORT);
        setTimeout(() => {
          setBackPressCount(0);
        }, 2000);
        return true;
      }
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [backPressCount]);

  return null;
};

export default ExitAppOnDoubleBack;
