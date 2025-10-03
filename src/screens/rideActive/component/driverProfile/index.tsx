import {View, Text, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {Info, Star, Message, Call} from '../../../../utils/icons/index';
import commanStyle from '../../../../styles/commonStyle';
import styles from './styles';
import images from '../../../../utils/images/index';
import {useTheme} from '@react-navigation/native';
import {useValues} from '../../../../themes/appConstant';
import {useNavigation} from '@react-navigation/native';

interface DriverProfileProps {
  borderRadius: number;
  backgroundColor: string;
  iconColor: string;
  showInfoIcon: boolean;
  showCarTitle?: boolean;
}
export function DriverProfile({
  borderRadius,
  showInfoIcon,
  showCarTitle,
}: DriverProfileProps) {
  const {colors} = useTheme();
  const {viewRtlStyle} = useValues();
  const navigation = useNavigation();

  const gotoChat = () => {
    navigation.navigate('ChatScreen');
  };

  return (
    <View
      style={[
        styles.profile,
        {backgroundColor: colors.border, flexDirection: viewRtlStyle},
      ]}>
      <View style={[styles.subProfile, {flexDirection: viewRtlStyle}]}>
        <Image
          source={images.profileUser}
          style={[styles.userImage, {borderRadius: borderRadius}]}
        />
        <View>
          <View style={commanStyle.directionRow}>
            <Text style={[styles.userName, {color: colors.text}]}>name</Text>
            {showInfoIcon && (
              <View style={commanStyle.iconSpace}>
                <Info />
              </View>
            )}
          </View>
          <View style={{flexDirection: viewRtlStyle}}>
            {showCarTitle && (
              <View style={{flexDirection: viewRtlStyle}}>
                <Text style={styles.carTitle}>gv fewsf</Text>
                <View style={styles.line} />
              </View>
            )}
            <View style={commanStyle.iconView}>
              <Star />
            </View>
            <Text style={[commanStyle.rating, {color: colors.text}]}>4.8</Text>
            <Text style={commanStyle.totalReview}>(127)</Text>
          </View>
        </View>
      </View>
      <View style={[commanStyle.containerBtn, {flexDirection: viewRtlStyle}]}>
        <TouchableOpacity
          style={[
            commanStyle.iconButton,
            {backgroundColor: colors.background, borderColor: colors.border},
          ]}
          onPress={gotoChat}>
          <Message />
        </TouchableOpacity>
        <View
          style={[
            commanStyle.iconButton,
            {backgroundColor: colors.background, borderColor: colors.border},
          ]}>
          <Call />
        </View>
      </View>
    </View>
  );
}
