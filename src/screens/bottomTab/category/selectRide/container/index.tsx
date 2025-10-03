import { Image, Text, TouchableOpacity, View, BackHandler, ScrollView } from 'react-native';
import React, { useState, useEffect } from 'react';
import { external } from '../../../../../styles/externalStyle';
import { styles } from './styles';
import Button from '../../../../../commonComponent/button';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../../navigation/types';
import { useNavigation } from '@react-navigation/native';
import KmDetails from './packageContainer';
import MultiStop from './multipleStop';
import LocationTime from './locationTime';
import LineContainer from '../../../../../commonComponent/lineContainer';
import { windowHeight } from '../../../../../themes/appConstant';
import SolidLine from '../../../../../commonComponent/solidLine';
import { commonStyles } from '../../../../../styles/commonStyle';
import InputText from '../../../../../commonComponent/inputText';
import color from '../../../../../themes/appColors';
import { VehicleData } from '../../../../../data/vehicalTypeData';
import { BackArrow, UserFill, Close, Back } from '../../../../../utils/icons/index';
import LinearGradient from 'react-native-linear-gradient';
import CommonModal from '../../../../../commonComponent/commonModel/index';
import ModalContainer from '../../../../../components/modalContainer/index';
import { feesPolicies, modelData } from '../../../../../data/modelData';
import Images from '../../../../../utils/images';
import { useValues } from '../../../../../../App';

type DetailProps = NativeStackNavigationProp<RootStackParamList>;
type headingProp = NativeStackNavigationProp<RootStackParamList>;

const DetailContainer: React.FC = () => {
  const { textColorStyle, bgContainer, textRTLStyle, viewRTLStyle, t } = useValues();
  const [visible, setModelVisible] = useState(false);
  const { navigate } = useNavigation<DetailProps>();
  const [height, setHeight] = useState<number | null>(null);
  const { goBack } = useNavigation<headingProp>();

  const handlePress = () => {
    setHeight(height ? null : windowHeight(100));
  };
  const modelPress = () => {
    setModelVisible(true);
  };

  const [selectedItem, setSelectedItem] = useState(null);

  const handlePresss = (item) => {
    setSelectedItem(item);
  };

  const back = () => {
    goBack();
  }

  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity style={[styles.backBtn, { backgroundColor: bgContainer, }]} onPress={back}>
        <Back />
      </TouchableOpacity>
      <View>
        <LinearGradient
          style={[styles.mainContainer, height ? { height: windowHeight(330) } : null,]}
          start={{ x: 0.0, y: 1.0 }}
          end={{ x: 0.0, y: 1.0 }}
          colors={['rgba(52, 52, 52, 0.8)', color.lightGray]}></LinearGradient>
        <View
          style={[
            external.fx_1,
            external.js_end,
            external.mh_20,
          ]}>
          <LocationTime />
          <LineContainer />
          <TouchableOpacity
            activeOpacity={1}
            style={[
              styles.popupContainer,
              height ? { height: windowHeight(450) } : null,
              {
                backgroundColor: bgContainer
              }
            ]}>
            <Text style={[styles.choosePackage, { color: textColorStyle, textAlign: textRTLStyle }]}>{t('rentalRide.chooseaPackage')}</Text>
            <KmDetails onPress={handlePress} />
            {height ? (
              <View>
                <SolidLine />
                <Text style={styles.titleVehicle}>{'Vehicle type'}</Text>
                <ScrollView
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={[external.fd_row, external.js_space, external.mh_20, external.mv_15]}
                >
                  {VehicleData.map((item, index) => {
                    const isSelected = selectedItem === item;
                    return (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.dataContainer,
                          isSelected && styles.selectedDataContainer
                        ]}
                        onPress={() => handlePresss(item)}
                      >
                        <View style={[external.ai_center]}>
                          <Image
                            resizeMode="contain"
                            style={styles.imageItem}
                            source={item.img}
                          />
                          <View style={styles.lineContainer}>
                            <SolidLine color={color.border} />
                          </View>
                        </View>
                        <TouchableOpacity onPress={() => setModelVisible(true)}
                          style={[
                            external.fd_row,
                            external.js_space,
                            external.mh_5,
                          ]}>
                          <Text
                            style={[
                              commonStyles.regularText,
                              { color: color.primaryText },
                            ]}>
                            {t(item.title)}
                          </Text>
                          <View>
                            <BackArrow />
                          </View>
                        </TouchableOpacity>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
                <View
                  style={styles.titleContainer}>
                  <Text
                    style={[
                      commonStyles.mediumTextBlack12,
                      external.ti_center,
                    ]}>
                    {t('outStation.subTitle')}
                  </Text>
                </View>
                <View style={[external.mh_10]}>
                  <InputText
                    title={t('selectRide.offerYourFare')}
                    backgroundColor={color.whiteColor}
                  />
                </View>
                <View style={[external.mh_10]}>
                  <InputText
                    title={t('selectRide.selectPaymentMethod')}
                    backgroundColor={color.whiteColor}
                  />
                </View>
              </View>
            ) : (
              <MultiStop />
            )}
          </TouchableOpacity>

          <View style={styles.confirmButtonContainer}>
            <Button
              title={t('common.bookRide')}
              onPress={() => navigate('FindingDriver')}
            />
          </View>
        </View>
        <View
          style={styles.modalContain}>
          <CommonModal
            isVisible={visible}
            onPress={() => setModelVisible(false)}
            value={
              <View opacity={1}
                style={{ backgroundColor: 'white' }}
              >
                <TouchableOpacity style={styles.close} onPress={() => setModelVisible(false)}>
                  <Close />
                </TouchableOpacity>
                <Text
                  style={[
                    commonStyles.extraBold,
                    external.ti_center,
                    { color: color.primaryText, marginTop: windowHeight(10), },
                  ]}>
                  {t('rentalRide.rentalRide')}
                </Text>
                <Image
                  style={styles.carTwo}
                  source={Images.carTwo}
                />
                <View>
                  <View style={{ flexDirection: viewRTLStyle, justifyContent: 'space-between' }}>
                    <Text
                      style={[
                        commonStyles.extraBold,
                        external.pv_10,
                        { color: color.primaryText },
                      ]}>
                      {t('rentalRide.incorporated')}
                    </Text>
                    <View style={{ flexDirection: viewRTLStyle, marginVertical: 5 }}>
                      <UserFill />
                      <Text style={styles.total}>5</Text>
                    </View>
                  </View>
                  <SolidLine />
                  <View style={[external.mt_5]}>
                    <ModalContainer data={modelData} />
                  </View>
                  <SolidLine />
                  <Text
                    style={[
                      commonStyles.extraBold,
                      external.mt_10,
                      { color: color.primaryText },
                    ]}>
                    {t('rentalRide.policies&Fees')}
                  </Text>
                  <View style={[external.mt_5]}>
                    <ModalContainer data={feesPolicies} />
                  </View>
                </View>
              </View>
            }
          />
        </View>
      </View>
    </View>
  );
};

export default DetailContainer;