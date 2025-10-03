import { StyleSheet } from 'react-native';
import { commonStyles } from '../../styles/commonStyle';
import { windowHeight, windowWidth } from '../../themes/appConstant';
import { external } from '../../styles/externalStyle';

const styles = StyleSheet.create({
  container: {
    marginVertical: windowHeight(8),
    borderRadius: 6,

    overflow: 'hidden',
    paddingBottom: windowHeight(9),
  },
  img: {
    width: windowHeight(26),
    height: windowHeight(26),
  },
  titleText: {
    ...commonStyles.mediumTextBlack12,
    width: '77%',
    ...external.mh_5,
  },
  totalRating: {
    ...commonStyles.regularText,
  },
  headerContainer: {
    height: '9.5%',
  },
  rating: {
    marginVertical: windowHeight(3),
    marginHorizontal: windowWidth(3)
  }
});
export { styles };
