import { View } from 'react-native';
import React, { useState } from 'react';
import MinimumPrice from '../../../components/minimumPrice';
import InputText from '../../../commonComponent/inputText/index';
import { external } from '../../../styles/externalStyle';
import Button from '../../../commonComponent/button';
import DescriptionText from './descriptionText';
import { Calender } from '../../../utils/icons';
import ToggleMenu from '../../../commonComponent/toogleMenu';
import PictureCargo from './pictureCargo/index';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import { useValues } from '../../../../App';
import CommonModal from '../../../commonComponent/commonModel/index';
import Calander from '../../../screens/dateTimeSchedule/index';

type FreightProps = NativeStackNavigationProp<RootStackParamList>;

const Freight: React.FC = () => {
  const { navigate } = useNavigation<FreightProps>();
  const [selected, setSelected] = useState(false);

  const [selectedGender, setSelectedGender] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleSelectGender = (gender: string) => {
    setSelectedGender(gender);
    setIsMenuOpen(false);
  };
  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  const closeModal = () => {
    setSelected(false)
  }

  const { t, bgContainer } = useValues();

  return (
    <View>
      <MinimumPrice />
      <InputText
        title={t('outStation.dateAndTime')}
        backgroundColor={bgContainer}
        placeholder={t('outStation.selectDate&Time')}
        rightIcon={<Calender />}
        onPress={() => setSelected(true)}
      />
      <ToggleMenu
        title={t('selectRide.vehicletype')}
        initialPlaceholder={'Select vehicle'}
        options={['Bike', 'Taxi', 'Auto']}
        onSelect={handleSelectGender}
        onCloseMenu={handleCloseMenu}
        position={true}
      />
      <DescriptionText />
      <InputText
        title={t('outStation.enterRate')}
        placeholder={t('outStation.enterAmount')}
        backgroundColor={bgContainer}
      />
      <PictureCargo />
      <ToggleMenu
        title={t('outStation.paymentMethod')}
        initialPlaceholder={'Cash'}
        options={['Cash', 'UPI', 'QR-Code']}
        onSelect={handleSelectGender}
        onCloseMenu={handleCloseMenu}
        position={true}
      />
      <View style={[external.mv_15]}>
        <Button title={t('common.bookRide')} onPress={() => navigate('FindingDriver')} />
      </View>
      <CommonModal
        isVisible={selected}
        onPress={() => setSelected(false)}

        value={
          <View>
            <Calander onPress={closeModal} />
            <View style={{ marginVertical: 20, }}>
              <Button title={t('common.Continue')} onPress={() => setSelected(false)} />
            </View>
          </View>
        }
      />
    </View>
  );
};

export default Freight;
