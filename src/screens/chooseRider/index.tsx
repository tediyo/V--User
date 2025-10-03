import { FlatList, Pressable, Text, View } from 'react-native';
import React, { useState } from 'react';
import { commonStyles } from '../../styles/commonStyle';
import HeaderContainer from '../../commonComponent/headingContainer';
import { Correct, ProfileSetting, UserPlus } from '../../utils/icons';
import { chooseRider } from '../../data/chooseRiderData';
import { external } from '../../styles/externalStyle';
import SolidLine from '../../commonComponent/solidLine';
import { styles } from './styles';
import IconBackground from '../../commonComponent/iconBackground';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { useValues } from '../../../App';
import color from '../../themes/appColors';
type ChooseRiderProps = NativeStackNavigationProp<RootStackParamList>;

const ChooseRider: React.FC = () => {
  const { bgFullStyle, linearColorStyle, textColorStyle, isDark, t } = useValues();
  const { navigate } = useNavigation<ChooseRiderProps>();
  const [selected, setSelected] = useState<number | null>(null);
  const handleChange = (index: number) => {
    setSelected(selected === index ? null : index);
  };
  const { textRTLStyle, viewRTLStyle, viewSelfRTLStyle } = useValues();

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    return (
      <View style={[external.ph_20]}>
        <Pressable
          onPress={() => handleChange(index)}
          style={[external.ai_center, external.pv_10, { flexDirection: viewRTLStyle }]}>
          <View style={[styles.container, { backgroundColor: bgFullStyle, flexDirection: viewRTLStyle }]}>
            <ProfileSetting />
          </View>
          <View style={[external.ai_center, { flexDirection: viewRTLStyle }]}>
            <Text style={[styles.titleStyle, { color: textColorStyle, textAlign: textRTLStyle }]}>
              {item.title}
            </Text>
            {selected === index && <Correct />}
          </View>
        </Pressable>
        <SolidLine color={isDark ? color.darkBorder : color.border} />
      </View>
    );
  };
  return (
    <View style={[commonStyles.flexContainer, { backgroundColor: bgFullStyle }]}>
      <View style={[styles.viewContainer, { backgroundColor: bgFullStyle }]}>
        <HeaderContainer
          show={true}
          icon={
            <IconBackground
              backgroundColor={linearColorStyle}
              icon={<UserPlus />}
              onPress={() => navigate('AddNewRider')}
              borderColor={linearColorStyle}
            />
          }
          value={t('location.chooseaRider')}
        />
      </View>
      <View style={{ backgroundColor: linearColorStyle, flex: 1, }}>
        <FlatList renderItem={renderItem} data={chooseRider} />
      </View>
    </View>
  );
};

export default ChooseRider;
