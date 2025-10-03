import {Image, Pressable, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import {styles} from '../styles';
import {RightSmallArrow} from '../../../../utils/icons';
import color from '../../../../themes/appColors';
import {RootStackParamList} from '../../../../navigation/types';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import {useValues} from '../../../../../App';
import Images from '../../../../utils/images';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import {external} from '../../../../styles/externalStyle';
import fonts from '../../../../themes/appFonts';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

type TitleRenderScreen = NativeStackNavigationProp<RootStackParamList>;

interface TitleRenderItemProps {
  item: {
    id: number;
    title: string;
    estimate: number;
    distance: number;
    duration: number;
    currencyCode: string;
    seatCapacity: number;
  };
  isActive: boolean;
  onPress: () => void;
}

const getImageSource = (id: number) => {
  switch (id) {
    case 30:
      return Images.car1;
    case 32:
      return Images.car2;
    case 33:
      return Images.car3;
    case 4:
      return Images.car2;
    default:
      return Images.car2;
  }
};

const TitleRenderItem: React.FC<TitleRenderItemProps> = ({
  item,
  onPress,
  isActive,
}) => {
  const {isDark, bgContainer, t} = useValues();
  const {navigate} = useNavigation<TitleRenderScreen>();
  return (
    <Pressable style={[styles.itemContainer]} onPress={onPress}>
      <View
        style={[
          styles.mainContainer,

          isActive && {
            borderColor: isDark ? color.whiteColor : color.red,
            borderWidth: 3,
            //  backgroundColor: isDark ? color.bgDark : '#FABFCF',
          },
        ]}>
        <Image style={styles.carImage} source={getImageSource(item.id)} />
        <View
          style={[
            external.fd_row,
            {
              paddingHorizontal: windowWidth(10),
              marginRight: windowWidth(12),
              marginTop: windowHeight(10),
            },
          ]}>
          <View style={{display: 'flex', flexDirection: 'column'}}>
            <Text
              style={[
                styles.itemText,

                {
                  color: isDark ? color.lightGray : color.blackColor,
                  fontWeight: 400,
                },
              ]}>
              {t(item.title.toLocaleUpperCase())}
            </Text>
            <Text
              style={[
                styles.itemText,
                {
                  color: isDark ? color.lightGray : color.blackColor,
                  fontSize: 20,
                },
              ]}>
              {item.estimate.toFixed(0)} {item.currencyCode}
            </Text>
          </View>

          <Text
            style={[
              {
                color: isDark ? color.lightGray : color.blackColor,
                paddingTop: windowWidth(5),
                // paddingHorizontal: windowWidth(10),
                alignContent: 'flex-start',
                fontSize: fontSizes.FONT16,
                fontFamily: fonts.regular,
              },
            ]}>
            {' '}
            {item.seatCapacity}{' '}
            {/* <Image
              source={Images.Seat}
              style={[{width: windowWidth(10), height: windowHeight(18)}]}
            /> */}
            <MaterialCommunityIcons
              name="seat-passenger"
              size={20}
              color={color.blackColor}
              style={[{top: 5}]}
            />
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

export default TitleRenderItem;
