import React from 'react';
import { View, FlatList } from 'react-native';
import { choosePackageData } from '../../../../../../data/selectRide';
import { external } from '../../../../../../styles/externalStyle';
import PackageItem from './packageItem';

const KmDetails: React.FC = ({ onPress }) => {
  const renderItem = ({ item }) => <PackageItem item={item} onPress={onPress} />

  return (
    <View style={external.mv_15}>
      <FlatList
        horizontal={true}
        renderItem={renderItem}
        data={choosePackageData}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={external.mh_5}
      />
    </View>
  );
};

export default KmDetails;