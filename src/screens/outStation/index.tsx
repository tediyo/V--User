import React, { useState } from 'react';
import { View, Text, FlatList, ScrollView } from 'react-native';
import Header from '../../commonComponent/header';
import { commonStyles } from '../../styles/commonStyle';
import { external } from '../../styles/externalStyle';
import { selectOption } from '../../data/deliveryOption';
import { windowHeight, windowWidth } from '../../themes/appConstant';
import SharedRide from './sharedRide';
import OutStationDetails from '../../components/outStationDetails/index';
import Freight from './Freight';
import Parcel from './Parcel';
import { styles } from './style';
import { Driving } from '../../utils/icons/index';
import OutStationRender from './renderItem/index';
import { useValues } from '../../../App';

const OutStation: React.FC = () => {
  const [selected, setSelected] = useState<number | null>(null);
  const itemSeparator = () => {
    return <View style={{ width: windowWidth(27), height: windowHeight(9) }} />;
  };
  const renderItem = ({ item }) => (
    <OutStationRender item={item} onPress={() => setSelected(item.id)} />
  );
  const { textColorStyle, textRTLStyle, t } = useValues();
  return (
    <View style={[commonStyles.flexContainer]}>
      <Header
        value={'Out Station'}
        container={
          <ScrollView
            contentContainerStyle={[external.Pb_80]}
            showsVerticalScrollIndicator={false}>
            <View style={styles.viewContainer}>
              <Driving />
              <Text style={styles.fareStyle}>{t('outStation.note')}</Text>
            </View>
            <View style={[external.mh_20]}>
              <Text
                style={[
                  commonStyles.mediumText23,
                  external.mt_15,
                  { color: textColorStyle },
                  { textAlign: textRTLStyle },
                ]}>
                {t('outStation.selectOption')}
              </Text>
              <View>
                <FlatList
                  data={selectOption}
                  renderItem={renderItem}
                  horizontal
                  ItemSeparatorComponent={itemSeparator}
                />
                {selected === 0 && <SharedRide />}
                {selected === 1 && <Parcel />}
                {selected === 2 && <Freight />}
              </View>
              {selected !== 0 && selected !== 1 && selected !== 2 && (
                <OutStationDetails />
              )}
            </View>
          </ScrollView>
        }
      />
    </View>
  );
};

export default OutStation;
