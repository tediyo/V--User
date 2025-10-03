import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
} from 'react-native';
import color from '../../../../../../themes/appColors';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../../../themes/appConstant';
import {external} from '../../../../../../styles/externalStyle';
import SolidLine from '../../../../../../commonComponent/solidLine';
import Images from '../../../../../../utils/images';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../../../navigation/types';
import CircleButton from '../../../../../../commonComponent/circleButton';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useValues} from '../../../../../../../App';

interface PromoCode {
  id: string;
  discount: string;
  minPrice: string;
  validTill: string;
}
type PromoCodeListProp = NativeStackNavigationProp<RootStackParamList>;

const PromoCodeList: React.FC<PromoCodeListProp> = () => {
  const {goBack} = useNavigation<PromoCodeListProp>();
  const {isDark} = useValues();

  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([
    {id: 'VIA214', discount: '30%', minPrice: '$50', validTill: '20/12/2024'},
    {id: 'VIA714', discount: '30%', minPrice: '$50', validTill: '20/12/2024'},
    {id: 'VIA204', discount: '30%', minPrice: '$50', validTill: '20/12/2024'},
  ]);

  // Rendering each promo code item
  const renderItem = ({item}: {item: PromoCode}) => (
    <View
      style={[
        styles.promoCodeContainer,
        {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
      ]}>
      <View style={[external.fd_row, external.js_space, {}]}>
        <Text
          style={[
            styles.promoCodeText,
            {color: isDark ? color.whiteColor : color.blackColor},
          ]}>
          <Text style={[styles.promoCodeText, {color: color.red}]}>#</Text>{' '}
          {item.id}
        </Text>
        <Text style={styles.discountText}>
          {item.discount}{' '}
          <Text
            style={[
              styles.discountText,
              {color: isDark ? color.lightgrey2 : color.blackColor},
            ]}>
            OFF
          </Text>
        </Text>
      </View>
      <Text
        style={[
          styles.conditionsText,
          {color: isDark ? color.whiteColor : color.blackColor},
        ]}>
        Fare price must be more than {item.minPrice}
      </Text>
      <Image
        source={Images.DottedHorizontal}
        style={{
          width: windowWidth(390),
          height: windowHeight(30),
          resizeMode: 'cover',
          left: -30,
        }}
      />
      <View
        style={[
          external.fd_row,
          external.js_space,
          {paddingVertical: windowHeight(10)},
        ]}>
        <Text
          style={[
            styles.validityText,
            {color: isDark ? color.lightgrey2 : color.darkBorder},
          ]}>
          Valid till: {item.validTill}
        </Text>
        <TouchableOpacity style={styles.useNowButton}>
          <Text style={styles.useNowText}>Use Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: isDark ? color.bgDark : color.whiteColor},
      ]}>
      <View style={[external.fd_row, external.js_center, {}]}>
        <Text
          style={[
            styles.headerText,
            {color: isDark ? color.whiteColor : color.whiteColor},
          ]}>
          Promo Code List
        </Text>
        <CircleButton
          onPress={goBack}
          color={isDark ? color.darkGrey1 : color.whiteColor}
          IconComponent={() => (
            <Ionicons name="arrow-back" size={30} color={color.blackColor} />
          )}
          size={50} // Adjust size as needed
          style={{
            left: 0,
            marginTop: windowHeight(20),
            position: 'absolute',
            zIndex: 2,
          }}
        />
      </View>
      <FlatList
        data={promoCodes}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    // backgroundColor: color.whiteColor,
  },
  headerText: {
    fontSize: fontSizes.FONT23,
    fontWeight: 'bold',
    marginVertical: windowHeight(30),
    right: 0,
    alignSelf: 'center',
  },
  promoCodeContainer: {
    borderRadius: windowHeight(8),
    backgroundColor: color.whiteColor,
    justifyContent: 'center',
    marginBottom: windowHeight(15),
    paddingHorizontal: windowHeight(15),
    paddingVertical: windowHeight(8),
    elevation: 2,
  },
  promoCodeText: {
    fontSize: fontSizes.FONT20,
    fontWeight: 'bold',
    color: color.blackColor,
  },
  discountText: {
    fontSize: fontSizes.FONT20,
    color: color.red,
    fontWeight: 'bold',
    marginTop: windowHeight(5),
  },
  conditionsText: {
    fontSize: fontSizes.FONT16,
    color: color.blackColor,
    marginTop: windowHeight(5),
    paddingBottom: windowHeight(10),
  },
  validityText: {
    fontSize: fontSizes.FONT14,
    color: color.darkBorder,
    marginTop: 5,
  },
  useNowButton: {
    backgroundColor: color.red,
    paddingVertical: 8,
    paddingHorizontal: windowWidth(20),
    borderRadius: windowHeight(12),
    marginTop: windowHeight(10),
    alignItems: 'center',
    elevation: 6,
  },
  useNowText: {
    color: color.whiteColor,
    fontWeight: 'bold',
  },
  backButton: {
    color: color.red,
    right: windowWidth(240),
    top: 21,
    width: windowWidth(45),
    height: windowHeight(45),
    resizeMode: 'contain',
  },
});

export default PromoCodeList;
