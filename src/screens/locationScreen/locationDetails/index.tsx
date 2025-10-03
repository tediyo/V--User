import { Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import SolidLine from '../../../commonComponent/solidLine';
import { Location } from '../../../utils/icons';
import Button from '../../../commonComponent/button';
import { external } from '../../../styles/externalStyle';
import { styles } from './style';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import { useValues } from '../../../../App';
import { Back } from '../../../utils/icons/index'
import { windowHeight, windowWidth } from '../../../themes/appConstant';

type LocationProps = NativeStackNavigationProp<RootStackParamList>;
type headingProp = NativeStackNavigationProp<RootStackParamList>;

const LocationDetails = () => {
  const { navigate } = useNavigation<LocationProps>();
  const { bgFullStyle, textColorStyle, linearColorStyleTwo, textRTLStyle, viewRTLStyle } = useValues();
  const { t } = useValues();
  const { goBack } = useNavigation<headingProp>();



  return (
    <View>
      <TouchableOpacity style={styles.backButton} onPress={goBack}>
        <Back />
      </TouchableOpacity>
      <View
        style={[
          external.fx_1,
          external.js_end,
          external.mh_20,
          external.mb_30,
        ]}>
        <View style={[styles.popupContainer, { backgroundColor: bgFullStyle }]}>
          <View style={[styles.popupHeader, { flexDirection: viewRTLStyle }]}>
            <Text style={[styles.popupHeaderText, { color: textColorStyle }]}>
              {'Select service location'}
            </Text>
            <TouchableOpacity>
              <Text style={styles.changeText}>{'Change'}</Text>
            </TouchableOpacity>
          </View>
          <SolidLine marginVertical={1} color={linearColorStyleTwo} />
          <View style={[styles.locationContainer, { flexDirection: viewRTLStyle }]}>
            <View style={styles.locationIconContainer}>
              <Location />
            </View>
            <View style={styles.locationTextContainer}>
              <Text style={[styles.locationTitle, { color: textColorStyle, textAlign: textRTLStyle }]}>
                {'Mesa street'}
              </Text>
              <Text style={[styles.locationAddress, { textAlign: textRTLStyle }]}>{'4517 Washington Ave. Manchester, Kentucky 39495'}</Text>
            </View>
          </View>
        </View>
        <View style={styles.confirmButtonContainer}>
          <Button
            title={'Confirm Location'}
            onPress={() => navigate('AddNewLocation')}
          />
        </View>
      </View>
    </View>
  );
};

export default LocationDetails;
