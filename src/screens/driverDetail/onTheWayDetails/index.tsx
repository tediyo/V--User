import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import MapView from 'react-native-maps';
import { external } from '../../../styles/externalStyle';
import DetailScreen from './detailScreen';
import HeaderContainer from '../../../commonComponent/headingContainer';
import { commonStyles } from '../../../styles/commonStyle';
import color from '../../../themes/appColors';
import { windowHeight } from '../../../themes/appConstant';
import CommonModal from '../../../commonComponent/commonModel';
import { BackArrow } from '../../../utils/icons';
import { cancelReason } from '../../../data/cancelData';
import VerticalLine from '../../../commonComponent/verticalLine';

const OnTheWayDetails: React.FC = ({ height }) => {
  const [selected, setSelected] = useState(true);
  const renderItem = ({ item }) => {
    return (
      <View
        style={{
          backgroundColor: color.lightGray,
          marginTop: 10,
          height: 46,
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 10,
        }}>
        <BackArrow />
        <VerticalLine dynamicHeight={'50%'} />
        <Text style={[commonStyles.mediumTextBlack12]}>{item.title}</Text>
      </View>
    );
  };
  return (
    <View style={[external.fx_1]}>
      <MapView
        style={StyleSheet.absoluteFillObject}
        region={{
          latitude: 37.78825,
          longitude: -122.4324,
          latitudeDelta: 0.015,
          longitudeDelta: 0.0121,
        }}
      />
      <HeaderContainer
        show={true}
        icon={
          <Text style={[commonStyles.mediumText23, { color: color.buttonBg }]}>
            Cancel
          </Text>
        }
        onPressIcon={() => setSelected(!selected)}
      />
      <View
        style={{
          width: '90%',
          height: windowHeight(45),
          backgroundColor: color.buttonBg,
          alignSelf: 'center',
          borderRadius: windowHeight(6),
          marginTop: windowHeight(14),
          paddingVertical: 10,
          paddingHorizontal: 15,
        }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={[commonStyles.mediumTextBlack, { color: 'white' }]}>
            The driver’s on the way
          </Text>
          <Text style={[commonStyles.extraBold, { color: 'white' }]}>6 min</Text>
        </View>
        <Text
          style={[commonStyles.regularText, external.mt_3, { color: '#8CCBBA' }]}>
          Please don’t be late
        </Text>
      </View>
      <DetailScreen />
      <CommonModal
        isVisible={selected}
        onPress={() => setSelected(false)}
        value={
          <TouchableOpacity onPress={() => setSelected(!selected)}>
            <Text style={[commonStyles.mediumTextBlack, external.ti_center]}>
              Why do you want to cancel?
            </Text>
            <FlatList
              renderItem={renderItem}
              data={cancelReason}
              contentContainerStyle={{ marginTop: 20 }}
            />
          </TouchableOpacity>
        }
      />
    </View>
  );
};

export default OnTheWayDetails;
