import { ScrollView, View } from 'react-native';
import React, { useState } from 'react';
import { commonStyles } from '../../../../styles/commonStyle';
import InputText from '../../../../commonComponent/inputText';
import { external } from '../../../../styles/externalStyle';
import Button from '../../../../commonComponent/button';
import Header from '../../../../commonComponent/header';
import { styles } from './style';
import ToggleMenu from '../../../../commonComponent/toogleMenu';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { useValues } from '../../../../../App';

type BankDetailProps = NativeStackNavigationProp<RootStackParamList>;
const BankDetail: React.FC = () => {
  const {
    bgFullStyle,
    textColorStyle,
    linearColorStyle,
    t
  } = useValues();
  const { goBack } = useNavigation<BankDetailProps>();

  const [selectedGender, setSelectedGender] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleSelectGender = gender => {
    setSelectedGender(gender);
    setIsMenuOpen(false);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <View
      style={[commonStyles.flexContainer, { backgroundColor: linearColorStyle }]}>
      <Header
        value={t('bankDetail.title')}
        container={
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={[external.mh_20]}
            contentContainerStyle={{ paddingBottom: '50%' }}>
            <InputText
              title={t('bankDetail.bankName')}
              placeholder={t('bankDetail.enterBank')}
              backgroundColor={bgFullStyle}
              placeholderTextColor={textColorStyle}
            />
            <InputText
              title={t('bankDetail.holderName')}
              placeholder={t('bankDetail.enterName')}
              backgroundColor={bgFullStyle}
              placeholderTextColor={textColorStyle}
            />
            <InputText
              title={t('bankDetail.accountNo')}
              placeholder={t('bankDetail.enterAccount')}
              backgroundColor={bgFullStyle}
              placeholderTextColor={textColorStyle}
            />
            <ToggleMenu
              title={t('bankDetail.branchName')}
              initialPlaceholder={t('bankDetail.enterBranch')}
              options={[
                t('bankDetail.country1'),
                t('bankDetail.country2'),
                t('bankDetail.country3'),
              ]}
              onSelect={handleSelectGender}
              onCloseMenu={handleCloseMenu}
              position={true}
            />
            <InputText
              title={t('bankDetail.ifscCode')}
              placeholder={t('bankDetail.enterIFSC')}
              backgroundColor={bgFullStyle}
              placeholderTextColor={textColorStyle}
            />
            <InputText
              title={t('bankDetail.swiftCode')}
              placeholder={t('bankDetail.enterSwift')}
              backgroundColor={bgFullStyle}
              placeholderTextColor={textColorStyle}
            />
          </ScrollView>
        }
      />
      <View style={styles.container}>
        <Button title={t('common.update')} onPress={() => goBack()} />
      </View>
    </View>
  );
};

export default BankDetail;
