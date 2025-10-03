import { View } from 'react-native';
import React, { useState } from 'react';
import MinimumPrice from '../../../components/minimumPrice/index';
import { external } from '../../../styles/externalStyle';
import InputText from '../../../commonComponent/inputText';
import Button from '../../../commonComponent/button';
import PickUpDetails from '../../../components/pickUpDetails';
import ToggleMenu from '../../../commonComponent/toogleMenu';
import { Calender } from '../../../utils/icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { useValues } from '../../../../App';
import CommonModal from '../../../commonComponent/commonModel/index';
import Calander from '../../../screens/dateTimeSchedule';

type OutStationProps = NativeStackNavigationProp<RootStackParamList>;
const Parcel: React.FC = () => {
  const { navigate } = useNavigation<OutStationProps>();
  const [selected, setSelected] = useState(false);
  const [selectedGender, setSelectedGender] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSelectGender = gender => {
    setSelectedGender(gender);
    setIsMenuOpen(false);
  };
  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  const closeModal = () => {
    setSelected(false)
  }

  const { bgFullLayout, t } = useValues();

  return (
    <View>
      <MinimumPrice />
      <PickUpDetails bgColor={bgFullLayout} />
      <InputText
        title={t('outStation.dateAndTime')}
        backgroundColor={bgFullLayout}
        placeholder={t('outStation.selectDate&Time')}
        rightIcon={<Calender />}
        onPress={() => setSelected(true)}

      />
      <InputText
        title={t('outStation.NumberOfPassenger')}
        backgroundColor={bgFullLayout}
        placeholder={t('outStation.enterPassengerNo')}
      />
      <InputText
        title={t('outStation.enterRate')}
        backgroundColor={bgFullLayout}
        placeholder={t('outStation.enterAmount')}
      />
      <InputText
        title={t('outStation.comments')}
        backgroundColor={bgFullLayout}
        placeholder={t('outStation.enterComments')}
      />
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
              <Button title={t('common.continue')} onPress={() => setSelected(false)} />
            </View>
          </View>
        }
      />
    </View>
  );
};

export default Parcel;
