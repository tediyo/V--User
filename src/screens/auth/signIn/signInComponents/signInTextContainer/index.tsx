import { View } from 'react-native';
import React from 'react';
import AuthText from '../../../../../components/authComponents/authText';
import { useValues } from '../../../../../../App';

const SignInTextContainer: React.FC = () => {
  const { t } = useValues();
  return (
    <View>
      <AuthText title={t('auth.title')} subtitle={t('auth.description')} />
    </View>
  );
};

export default SignInTextContainer;
