import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import SolidLine from '../../../../commonComponent/solidLine';
import { external } from '../../../../styles/externalStyle';
import LocationTime from '../../../bottomTab/category/selectRide/container/locationTime';
import Images from '../../../../utils/images';
import { commonStyles } from '../../../../styles/commonStyle';
import color from '../../../../themes/appColors';

const DetailScreen = () => {
  return (
    <View style={{ flex: 1, alignItems: 'center' }}>
      <View style={{ backgroundColor: 'white' }}>
        <View style={[external.fx_1, external.js_end, external.mh_20]}>
          <View style={[external.fd_row]}>
            <View style={[external.fd_row]}>
              <Image
                style={{ height: 44, width: 44 }}
                source={Images.profileUser}></Image>
              <Text
                style={[commonStyles.regularText, { color: color.primaryText }]}>
                Jonathan Higgins
              </Text>
              <Text></Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default DetailScreen;
