import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { commonStyles } from '../../styles/commonStyle';
import HeaderContainer from '../../commonComponent/headingContainer';
import color from '../../themes/appColors';
import { CancelFareData } from '../../data/cancelFare';
import { external } from '../../styles/externalStyle';
import { styles } from './style';
import CancelRender from './cancelRenderItem';
import CommonModal from '../../commonComponent/commonModel';
import Button from '../../commonComponent/button';
import { windowWidth } from '../../themes/appConstant';
import { useValues } from '../../../App';
import { t } from 'i18next';

const CancelFare: React.FC = () => {
  const [selected, setSelected] = useState(false);
  const renderItem = ({ item }) => <CancelRender item={item} />;
  const { bgFullStyle, linearColorStyle, textColorStyle, viewRTLStyle } = useValues();

  return (
    <View style={[commonStyles.flexContainer, { backgroundColor: linearColorStyle }]}>
      <View style={[styles.headerContainer, { backgroundColor: bgFullStyle }]}>
        <HeaderContainer
          show={true}
          onPressIcon={() => setSelected(true)}
          icon={
            <Text style={[commonStyles.mediumText23, { color: color.buttonBg }]}>
              {t('driverDetails.cancelFare')}
            </Text>
          }
        />
      </View>
      <View style={[external.mt_10, external.mh_15]}>
        <FlatList renderItem={renderItem} data={CancelFareData} />
      </View>
      <CommonModal
        isVisible={selected}
        onPress={() => setSelected(false)}
        value={
          <View >
            <View style={{ alignSelf: 'center', width: windowWidth(260) }}>
              <Text style={[commonStyles.mediumText23, external.ti_center, { color: textColorStyle }]}>
                {'Are you sure you want to cancel ?'}
              </Text>
            </View>
            <View
              style={[
                external.ai_center,
                external.js_space,
                external.mt_25,
                { flexDirection: viewRTLStyle }
              ]}>
              <Button
                width={'47%'}
                backgroundColor={color.lightGray}
                title={'Yes, Cancel'}
                textColor={color.primaryText}
                onPress={() => setSelected(false)}
              />

              <Button
                width={'47%'}
                title={'No'}
                onPress={() => setSelected(false)}
              />
            </View>
          </View>
        }
      />
    </View>
  );
};

export default CancelFare;
