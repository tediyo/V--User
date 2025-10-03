import { TextInput, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Calender, Search } from '../../../../utils/icons';
import { styles } from './style';
import color from '../../../../themes/appColors';
import { useValues } from '../../../../../App';
import CommonModal from '../../../../commonComponent/commonModel/index';
import CalenderDate from '../../../../screens/dateTimeSchedule/index'
import Button from '../../../../commonComponent/button'
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../navigation/types';

type ProfileScreenProps = NativeStackNavigationProp<RootStackParamList>;

const SearchContainer: React.FC = () => {
  const [selected, setSelected] = useState(false);
  const { isDark, viewRTLStyle, textRTLStyle, t } = useValues();
  const { navigate } = useNavigation<ProfileScreenProps>();

  const colseModal = () => {
    setSelected(false);
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? color.iconBg : color.whiteColor },
        { flexDirection: viewRTLStyle },
      ]}>
      <Search />
      <TextInput
        placeholder={t('home.searchBoxText')}
        style={[styles.textInputStyle, { textAlign: textRTLStyle }]}
        placeholderTextColor={isDark ? color.whiteColor : color.subtitle}
      />
      <View>
        <CommonModal
          isVisible={selected}
          onPress={() => setSelected(false)}

          value={
            <View >
              <CalenderDate onPress={colseModal} />
              <View style={{ marginTop: 10 }}>
                <Button onPress={() => setSelected(!selected)} backgroundColor={color.buttonBg} title={'Continue'} />
              </View>
            </View>
          }
        />
      </View>
      <View style={styles.calenderStyle} />
      <TouchableOpacity onPress={() => navigate('Calander')}
      >
        <Calender />
      </TouchableOpacity>
    </View>
  );
};

export default SearchContainer;