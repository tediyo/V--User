import { View } from 'react-native';
import React from 'react';
import NewUserComponent from '../../../../../components/authComponents/newUserComponent';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { useValues } from '../../../../../../App';


type ForgotScreenProps = NativeStackNavigationProp<RootStackParamList>;

const NewUserContainer: React.FC = () => {
  const { navigate } = useNavigation<ForgotScreenProps>();
  const { t } = useValues();

  return (
    <View>
      <NewUserComponent
        title={t('auth.newUser')}
        subtitle={t('auth.signUp')}
        onPress={() => navigate('SignUp')}
      />
    </View>
  );
};

export default NewUserContainer;
