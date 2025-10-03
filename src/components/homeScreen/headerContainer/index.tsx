import { View } from 'react-native';
import React from 'react';
import { external } from '../../../styles/externalStyle';
import SearchContainer from './searchContainer';
import FavoriteLocation from './favoriteLocation/homeFav';
import HeaderComponent from './headerContainer/index';

const HeaderContainer = () => {
  return (
    <View>
      <View style={[external.mh_20]}>
        <HeaderComponent />
        <SearchContainer />
        <FavoriteLocation />
      </View>
    </View>
  );
};

export default HeaderContainer;
