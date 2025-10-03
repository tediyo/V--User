import {View} from 'react-native';
import React from 'react';
import HeaderContainer from '../../commonComponent/headingContainer';
import MessageContainer from '../../components/notificationContainer/messageContainer';
import {commonStyles} from '../../styles/commonStyle';
import {useValues} from '../../../App';
import color from '../../themes/appColors';

const Notifications: React.FC = () => {
  const {isDark,t} = useValues();

  return (
    <View
      style={[
        commonStyles.flexContainer,
        {backgroundColor: isDark ? color.bgDark : color.whiteColor},
      ]}>
      <HeaderContainer value={t("menu.Notification")} />
      <MessageContainer />
    </View>
  );
};

export default Notifications;
