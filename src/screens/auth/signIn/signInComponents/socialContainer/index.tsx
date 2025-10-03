import { View } from 'react-native';
import React from 'react';
import { external } from '../../../../../styles/externalStyle';
import { Apple, Google } from '../../../../../utils/icons';
import SocialButton from '../../../../../components/authComponents/socialButton/index';
import { useValues } from '../../../../../../App';

const SocialContainer: React.FC = () => {
  const { bgFullStyle, t } = useValues();
  return (
    <View>
      <View style={[external.mb_10]}>
        <SocialButton value={<Google />} title={t('auth.googleId')} />
      </View>
      <SocialButton
        value={<Apple color={bgFullStyle} />}
        title={t('auth.appleId')}
      />
    </View>
  );
};

export default SocialContainer;