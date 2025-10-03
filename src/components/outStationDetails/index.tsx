import { View } from 'react-native';
import React, { useState } from 'react';
import InputText from '../../commonComponent/inputText/index';
import { external } from '../../styles/externalStyle';
import Button from '../../commonComponent/button/index';
import PickUpDetails from '../pickUpDetails';
import { Calender, LocationFill } from '../../utils/icons/index';
import CommonModal from '../../commonComponent/commonModel/index';
import ToggleMenu from '../../commonComponent/toogleMenu/index';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { useValues } from '../../../App';
import Calander from '../../screens/dateTimeSchedule/index';
import { FillClock } from '../../utils/icons/index'

type OutStationProps = NativeStackNavigationProp<RootStackParamList>;

const OutStationDetails: React.FC = ({ onPress }) => {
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

  const closemenu = () => {
    setSelected(false)
  }

  const { bgFullLayout, bgContainer } = useValues();
  return (
    <View>
      <PickUpDetails bgColor={bgFullLayout} />
      <InputText
        title={'Date and time'}
        backgroundColor={bgContainer}
        placeholder="Select date & time"
        rightIcon={<Calender />}
        onPress={() => setSelected(true)}
      />
      <ToggleMenu
        title={'Select Bank'}
        initialPlaceholder={'Saving Account'}
        options={['Saving Account', 'Current Account', 'Credit Account']}
        onSelect={handleSelectGender}
        onCloseMenu={handleCloseMenu}

      />
      <InputText
        title={'Enter your offer rate'}
        backgroundColor={bgContainer}
        placeholder="Enter fare amount"
        keyboard={'number-pad'}
      />
      <InputText
        title={'Comments'}
        backgroundColor={bgContainer}
        placeholder="Enter your comments"
      />
      <ToggleMenu
        title={'Select Payment Method'}
        initialPlaceholder={'Cash'}
        options={['Cash', 'QR-Payment', 'UPI']}
        onSelect={handleSelectGender}
        onCloseMenu={handleCloseMenu}
        position={true}
        iconShow={true}

      />
      <View style={[external.mv_15, external.mt_25]}>
        <Button title={'Book Ride'} onPress={() => navigate('FindingDriver', { isOutstation: true })} />
      </View>
      <CommonModal
        isVisible={selected}
        onPress={() => setSelected(false)}
        value={
          <View>
            <Calander onPress={closemenu} />
            <View style={{ marginVertical: 20, }}>
              <Button title='Continue' onPress={() => setSelected(false)} />
            </View>
          </View>
        }
      />
    </View>
  );
};

export default OutStationDetails;
