import {Image, View, Text} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {external} from '../../../styles/externalStyle';
import color from '../../../themes/appColors';
import Images from '../../../utils/images/index';
import {styles} from './styles';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../navigation/types';
import {getData, removeData} from '../../../utils/asyncStorage';
import NetInfo from '@react-native-community/netinfo';
import {Animated} from 'react-native';
import fonts from '../../../themes/appFonts';
import {useGoogleApiKey} from '../../../utils/GoogleApiKeyContext';
import {useEffect, useState} from 'react';
import {useValues} from '../../../../App';

type SplashProps = NativeStackNavigationProp<RootStackParamList>;

const Splash: React.FC = () => {
  const {navigate} = useNavigation<SplashProps>();
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [progress, setProgress] = useState(new Animated.Value(0));
  const {googleApiKey} = useGoogleApiKey();
  const {isDark} = useValues();

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });

    const checkUserInfo = async () => {
      setTimeout(async () => {
        const userInfo = await getData('user');
        const tripType = await getData('rideDetail');

        if (isConnected && googleApiKey) {
          if (userInfo) {
            if (!tripType) {
              navigate('Drawer');
            }
          } else {
            navigate('SignIn');
          }
        }
      }, 2000);
    };

    Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 900,
        useNativeDriver: false,
      }),
    ).start();

    checkUserInfo();

    return () => {
      unsubscribe();
    };
  }, [isConnected, navigate, progress, googleApiKey]);

  const lineWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['10%', '100%'],
  });

  return (
    <View
      style={[
        external.fx_1,
        {backgroundColor: isDark ? color.bgDark : color.whiteColor},
      ]}>
      <View style={[external.ai_center, external.js_center, external.fx_1]}>
        <Image style={[styles.img]} source={Images.splash} />

        {/* {isConnected === false && (
          <Text
            style={{
              color: color.red,
              marginTop: 20,
              top: 266,
              fontFamily: fonts.regular,
            }}>
            No internet connection. Please check your network.
          </Text>
        )} */}

        {/* Show "Weak connection" message if googleApiKey is missing */}
        {isConnected && !googleApiKey && (
          <Text
            style={{
              color: color.red,
              marginTop: 20,
              top: 266,
              fontFamily: fonts.regular,
            }}>
            connecting...
          </Text>
        )}

        {/* Loading line for searching connection */}
        <View style={[styles.loadingContainer, {marginTop: 20}]}>
          <Animated.View
            style={[
              styles.brokenLine,
              {
                width: lineWidth,
                backgroundColor: isConnected === false ? color.red : color.red,
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
};

export default Splash;
