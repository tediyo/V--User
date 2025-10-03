import { Text, View, FlatList, TouchableOpacity, TextInput } from 'react-native';
import React, { useState } from 'react';
import { commonStyles } from '../../styles/commonStyle';
import { external } from '../../styles/externalStyle';
import { VehicleData } from '../../data/vehicalTypeData/index';
import MapView from 'react-native-maps';
import InputText from '../../commonComponent/inputText/index';
import Button from '../../commonComponent/button/index';
import CommonModal from '../../commonComponent/commonModel/index';
import { styles } from './styles';
import BookRideItem from './bookRideItem/index';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import ModalContainers from './modalContainer/index';
import ToggleMenu from '../../commonComponent/toogleMenu/index';
import { useValues } from '../../../App';
import darkMapStyle from '../darkMapStyle'
import { Back, Coin } from '../../utils/icons/index'
import color from '../../themes/appColors';

type OutStationProps = NativeStackNavigationProp<RootStackParamList>;
type headingProp = NativeStackNavigationProp<RootStackParamList>;

const BookRide: React.FC = () => {
  const { navigate } = useNavigation<OutStationProps>();
  const { textColorStyle, bgContainer, textRTLStyle, linearColorStyle, isDark, t } = useValues();
  const [visible, setModelVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const { goBack } = useNavigation<headingProp>();


  const renderItem = ({ item }) => (
    <BookRideItem
      item={item}
      onPress={() => setSelectedItem(item.id)}
      isSelected={selectedItem === item.id}
      onPressAlternate={() => setModelVisible(true)}
    />
  );

  const [selectedGender, setSelectedGender] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleSelectGender = gender => {
    setSelectedGender(gender);
    setIsMenuOpen(false);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  const mapCustomStyle = isDark ? darkMapStyle : '';


  return (
    <View style={[external.fx_1]}>
      <View style={[commonStyles.flexContainer]}>
        <TouchableOpacity style={styles.backBtn} onPress={goBack}>
          <Back />
        </TouchableOpacity>
        <MapView
          style={[commonStyles.flexContainer]}
          region={{
            latitude: 37.78825,
            longitude: -122.4324,
            latitudeDelta: 0.015,
            longitudeDelta: 0.0121,
          }}
          showsUserLocation={true}
          customMapStyle={mapCustomStyle}
        />
      </View>
      <View style={{ backgroundColor: linearColorStyle }}>
        <Text style={[styles.carType, { color: textColorStyle, textAlign: textRTLStyle }]}>{t('selectRide.vehicletype')}</Text>
        <FlatList
          horizontal
          data={VehicleData}
          renderItem={renderItem}
          contentContainerStyle={{ backgroundColor: linearColorStyle }}
        />
        <View style={[external.mh_10, external.mb_15]}>

          <Text style={styles.title}>{t('selectRide.offerYourFare')}</Text>
          <View style={styles.inputcontainer}>
            <View style={styles.coin}>
              <Coin />
            </View>
            <TextInput style={styles.textInput}
              placeholder={t('selectRide.enterFareAmount')}
              backgroundColor={bgContainer}
              keyboard={'number-pad'}
              placeholderTextColor={color.regularText} />
          </View>
        </View>
        <View style={[external.mh_10]}>
          <ToggleMenu
            title={t('selectRide.selectPaymentMethod')}
            initialPlaceholder={'Cash'}
            options={[t('selectRide.cash'), t('selectRide.qrPayment'), t('selectRide.upi')]}
            onSelect={handleSelectGender}
            onCloseMenu={handleCloseMenu}
            position={true}

          />
          <View style={[external.mv_13]}>
            <Button title={t('common.bookRide')} onPress={() => navigate('CancelFare')} />
          </View>
        </View>
        <CommonModal
          isVisible={visible}
          value={<ModalContainers onPress={() => setModelVisible(false)} />}
          onPress={() => setModelVisible(false)}
        />
      </View>
    </View>
  );
};

export default BookRide;
