import React, { useState, useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  ScrollView,
  TouchableWithoutFeedback,
  Pressable,
} from 'react-native';
import { useValues } from '../../../App';
import { commonStyles } from '../../styles/commonStyle';
import { fontSizes, windowHeight } from '../../themes/appConstant';
import { styles } from './styles';
import { external } from '../../styles/externalStyle';
import { ArrowLeft } from '../../utils/icons';
import SolidLine from '../solidLine';
import color from '../../themes/appColors';
import fonts from '../../themes/appFonts';
import { toggleMenuProp } from './types';
import { FillClock } from '../../assets/icons/fillClock';
import { Coins } from '../../assets/icons/coins';

const ToggleMenu: React.FC<toggleMenuProp> = ({
  title,
  options,
  onSelect,
  initialPlaceholder,
  position,
  iconShow,
  icon,
  titleShow,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState('');
  const menuRef = useRef(null);
  const { bgContainer, textColorStyle, viewRTLStyle, textRTLStyle, isDark } = useValues();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionSelect = option => {
    onSelect(option);
    setSelectedOption(option);
    setIsOpen(false);
  };

  const handleOutsidePress = () => {
    setIsOpen(false);
  };

  return (
    <TouchableWithoutFeedback onPress={handleOutsidePress}>
      <View>
        {titleShow ? null : (
          <Text
            style={{
              color: textColorStyle,
              fontFamily: fonts.medium,
              fontSize: fontSizes.FONT19,
              paddingTop: 10,
              textAlign: textRTLStyle
            }}>
            {title}
          </Text>
        )}
        <Pressable onPress={toggleMenu}>
          <View
            style={[isOpen ? styles.topContainerStyle : styles.topContainer, { backgroundColor: bgContainer, flexDirection: viewRTLStyle }, { borderColor: isDark ? color.darkBorder : color.border }]}>
            <View style={[external.fg_1, { flexDirection: viewRTLStyle }]}>
              <View>
                {iconShow && selectedOption && icon && (
                  <View style={styles.icon}><FillClock /></View>
                )}
              </View>

              {iconShow && <View style={[external.mt_2, external.mh_3]}>
                <Coins />
              </View>}

              <Text
                style={[
                  commonStyles.mediumTextBlack12,
                  { lineHeight: windowHeight(18) },
                  selectedOption
                    ? { color: title === 'Select Payment Method' ? color.buttonBg : textColorStyle }
                    : {
                      fontSize: fontSizes.FONT20,
                      color: title === 'Select Payment Method' ? color.buttonBg : textColorStyle
                    }
                ]}
              >
                {selectedOption || initialPlaceholder}
              </Text>
            </View>
            <View>
              <ArrowLeft />
            </View>
          </View>
        </Pressable>
        <View>
          {isOpen && (
            <View
              ref={menuRef}
              style={[position ? styles.postionContainer : styles.container, { backgroundColor: bgContainer }]}>
              <ScrollView
                showsVerticalScrollIndicator={false}
                style={{ maxHeight: windowHeight(75) }}>
                {options.map((option, index) => (
                  <View key={option}>
                    <TouchableOpacity
                      onPress={() => handleOptionSelect(option)}>
                      {iconShow ? (
                        <View style={[external.fd_row, external.ai_center]}>
                          <Text
                            style={[
                              commonStyles.regularText,
                              { color: textColorStyle },
                            ]}>
                            {option}
                          </Text>
                        </View>
                      ) : (
                        <Text
                          style={[
                            commonStyles.regularText,
                            { color: textColorStyle, textAlign: textRTLStyle },
                          ]}>
                          {option}
                        </Text>
                      )}
                      {index !== options.length - 1 && (
                        <SolidLine color={color.lightGray} />
                      )}
                    </TouchableOpacity>
                  </View>
                ))}
              </ScrollView>
            </View>
          )}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default ToggleMenu;
