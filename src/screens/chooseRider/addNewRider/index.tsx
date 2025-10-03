import { Text, View } from 'react-native';
import React from 'react';
import Header from '../../../commonComponent/header/index';
import { commonStyles } from '../../../styles/commonStyle';
import { external } from '../../../styles/externalStyle';
import InputText from '../../../commonComponent/inputText';
import CountryCodeContainer from '../../auth/signIn/signInComponents/countryCodeContainer';
import Button from '../../../commonComponent/button';
import { styles } from './styles';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { useValues } from '../../../../App';


type AddNewRiderProps = NativeStackNavigationProp<RootStackParamList>;

const AddNewRider: React.FC = () => {
  const { navigate } = useNavigation<AddNewRiderProps>();
  const { bgFullStyle, linearColorStyle, t } = useValues();

  return (
    <View style={[external.fx_1]}>
      <View style={[commonStyles.flexContainer]}>
        <Header
          value={t('addNewRider.title')}
          container={
            <View>
              <Text style={styles.textContainer}>{t('addNewRider.subTitle')}</Text>
              <View style={[styles.inputContainer, { backgroundColor: bgFullStyle }]}>
                <InputText
                  title={t('addNewRider.firstName')}
                  placeholder={t('addNewRider.enterFirstName')}
                  backgroundColor={linearColorStyle}
                />
                <InputText
                  title={t('addNewRider.lastName')}
                  placeholder={t('addNewRider.enterLastName')}
                  backgroundColor={linearColorStyle}
                />
                <View style={[external.mt_10]}>
                  <CountryCodeContainer width={'74%'} />
                </View>
              </View>
            </View>
          }
        />
      </View>
      <View style={styles.viewContainer}>
        <Button title={t('addNewRider.addRider')} onPress={() => navigate('BookRide')} />
      </View>
    </View>
  );
};

export default AddNewRider;
