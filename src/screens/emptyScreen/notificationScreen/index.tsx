import { Image, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import HeaderContainer from '../../../commonComponent/headingContainer';
import images from '../../../utils/images';
import Button from '../../../commonComponent/button';
import { styles } from './style';
import { RootStackParamList } from '../../../navigation/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useValues } from '../../../../App';
import color from '../../../themes/appColors';
import {
  again_Amazing,
  click_To_Refresh,
  nothing_here,
  notifications,
  refresh,
} from '../../../constant';
type EmptyNotificationProps = NativeStackNavigationProp<RootStackParamList>;
const EmptyNotification: React.FC = () => {
  const { navigate } = useNavigation<EmptyNotificationProps>();
  useEffect(() => {
    const timeout = setTimeout(() => {
      handleRefresh();
    }, 3000);

    return () => {
      clearTimeout(timeout);
    };
  }, []);

  const handleRefresh = () => {
    navigate('Notifications');
  };
  const { textColorStyle, isDark } = useValues();
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? color.bgDark : color.notificationColor },
      ]}>
      <HeaderContainer value={notifications} />
      <View
        style={[
          styles.centerContainer,
          { backgroundColor: isDark ? color.bgDark : color.notificationColor },
        ]}>
        <Image style={styles.image} source={images.bellNotification} />
        <Text style={[styles.title, { color: textColorStyle }]}>
          {nothing_here}
        </Text>
        <Text style={[styles.text]}>
          {click_To_Refresh}
          {'\n'} {again_Amazing}
        </Text>
        <View style={styles.refreshButtonContainer}>
          <Button title={refresh} onPress={handleRefresh} />
        </View>
      </View>
    </View>
  );
};

export default EmptyNotification;
