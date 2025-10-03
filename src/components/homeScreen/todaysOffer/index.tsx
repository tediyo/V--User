import React from 'react';
import { FlatList, View } from 'react-native';
import { offerData } from '../../../data/homeScreenData/offerData/index';
import { external } from '../../../styles/externalStyle';
import TitleContainer from '../../../commonComponent/titleContainer/index';
import { styles } from './styles';
import TodayRenderItem from './todayRenderItem';
import { useValues } from '../../../../App';

const TodayOfferContainer: React.FC = () => {
  const itemSeparator = () => {
    return <View style={styles.itemSeparator} />;
  };
  const renderItem = ({ item }) => <TodayRenderItem item={item} />;
  const { t } = useValues();
  return (
    <View>
      <View style={[external.mh_20, external.mt_12, external.mb_10]}>
        <TitleContainer title={t('home.today’sOffer')} />
      </View>
      <FlatList
        ItemSeparatorComponent={itemSeparator}
        data={offerData}
        renderItem={renderItem}
        contentContainerStyle={[external.mh_15]}
      />
    </View>
  );
};

export default TodayOfferContainer;
