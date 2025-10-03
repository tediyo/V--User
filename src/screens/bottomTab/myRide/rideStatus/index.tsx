import {FlatList, Pressable, Text, View} from 'react-native';
import React, {useState} from 'react';
import {rideStatusData} from '../../../../data/rideStatus';
import color from '../../../../themes/appColors';
import {styles} from './styles';
import {commonStyles} from '../../../../styles/commonStyle';
import ActiveRide from './activeRide';
import PendingRide from './pendingRide';
import CompletedRide from './completedRide';
import CancelRide from './cancelRide';
import {useValues} from '../../../../../App';

const RideStatus: React.FC = () => {
  const {t, isRTL, isDark} = useValues();
  const [selected, setSelected] = useState(0);

  const renderItem = ({item}: any) => {
    return (
      <View
        style={[{backgroundColor: isDark ? color.bgDark : color.whiteColor}]}>
        <Pressable
          onPress={() => setSelected(item.id)}
          style={[
            styles.container,
            item.id === selected
              ? {backgroundColor: isDark ? color.darkGrey1 : color.whiteColor}
              : {backgroundColor: color.lightRed},
          ]}>
          <Text
            style={[
              item.id === selected
                ? {color: isDark ? color.whiteColor : color.lightRed}
                : {color: color.whiteColor},
            ]}>
            {t(item.title)}
          </Text>
        </Pressable>
      </View>
    );
  };

  return (
    <View style={[{backgroundColor: isDark ? color.bgDark : color.whiteColor}]}>
      <FlatList
        showsHorizontalScrollIndicator={false}
        horizontal
        renderItem={renderItem}
        data={rideStatusData}
        inverted={isRTL ? true : false}
      />
      {selected === 0 && <CompletedRide />}
      {selected === 1 && <ActiveRide />}
      {selected === 2 && <PendingRide />}
      {selected === 3 && <CancelRide />}
    </View>
  );
};

export default RideStatus;
