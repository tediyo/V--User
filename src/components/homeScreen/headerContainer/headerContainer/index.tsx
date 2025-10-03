import {View, Image} from 'react-native';
import React from 'react';
import {external} from '../../../../styles/externalStyle';
import {Chat, Notification} from '../../../../utils/icons';
import IconBackground from '../../../../commonComponent/iconBackground';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../navigation/types';
import {useNavigation} from '@react-navigation/native';
import {styles} from './style';
import {useValues} from '../../../../../App';
import color from '../../../../themes/appColors';
import Images from '../../../../utils/images/index';

type ProfileScreenProps = NativeStackNavigationProp<RootStackParamList>;

const HeaderComponent = () => {
  const {navigate} = useNavigation<ProfileScreenProps>();
  const {viewRTLStyle} = useValues();
  return (
    <View>
      <View
        style={[
          external.fd_row,
          external.js_end,
          external.ai_center,
          {flexDirection: viewRTLStyle},
        ]}>
        {/* <Image source={Images.splash} style={styles.logo} /> */}
        <View style={[external.fd_row, external.ai_center]}>
          <IconBackground
            icon={<Notification />}
            borderColor={color.categoryTitle}
            onPress={() => navigate('EmptyNotification')}
          />
          {/* <View style={[external.mh_8]}>
            <IconBackground
              icon={<Chat color={color.whiteColor} />}
              borderColor={color.categoryTitle}
              onPress={() => navigate('ChatScreen')}
            />
          </View> */}
          {/* <IconBackground icon={<Wallet />} borderColor={color.categoryTitle} /> */}
        </View>
      </View>
    </View>
  );
};

export default HeaderComponent;
