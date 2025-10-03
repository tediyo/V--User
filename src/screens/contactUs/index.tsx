import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  Pressable,
  Image,
  Linking,
} from 'react-native';
import {commonStyles} from '../../styles/commonStyle';
import {external} from '../../styles/externalStyle';
import {Back, Send, Mic, Emoji, More} from '../../utils/icons';
import color from '../../themes/appColors';
import {useValues} from '../../../App';
import {styles} from './styles';
import {templeton_Peck} from '../../constant/index';
import EmojiPicker from 'rn-emoji-keyboard';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/types';
import Voice from '@react-native-voice/voice';
import Images from '../../utils/images/index';
import fonts from '../../themes/appFonts';
import CircleButton from '../../commonComponent/circleButton';
import {windowHeight, windowWidth} from '../../themes/appConstant';
import {center} from '@turf/turf';
import {getData} from '../../utils/asyncStorage';
import DropDownPicker from 'react-native-dropdown-picker';
import Button from '../../commonComponent/button';
import {useProfile} from '../../utils/profileContext';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import api from '../../api/axiosAPI';
import AlertModal from '../../components/alertModal';

type ProfileScreenProps = NativeStackNavigationProp<RootStackParamList>;

const ContactUs: React.FC = () => {
  const [userDetail, setUserDetail] = useState<any>();
  const [started, setStarted] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const {goBack} = useNavigation<ProfileScreenProps>();
  useEffect(() => {
    const getUser = async () => {
      const user: string | undefined = await getData('user');
      if (user) {
        const userData = JSON.parse(user);
        setUserDetail(userData);
      }
    };
    getUser();
  }, []);

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [items, setItems] = useState([
    {label: 'Lost Item', value: 1},
    {label: 'Bad Driver', value: 2},
    {label: 'Thank You', value: 3},
  ]);
  const {profilePicture, updateProfilePicture} = useProfile();
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const {bgFullStyle, viewRTLStyle} = useValues();

  const openDialScreen = (phoneNumber: any) => {
    let phoneUrl = `tel:${phoneNumber}`;

    Linking.canOpenURL(phoneUrl)
      .then(supported => {
        if (!supported) {
          // Alert.alert("Phone number is not available");
        } else {
          return Linking.openURL(phoneUrl);
        }
      })
      .catch(err => {
        setAlertMessage('An unexpected error occurred. Please try again.');
        setShowAlertModal(true);
        console.log(err);
      });
  };

  const openWhatsApp = (phoneNumber: string) => {
    const url = `whatsapp://send?phone=${phoneNumber}`;
    const fallbackUrl = `https://wa.me/${phoneNumber}`;

    Linking.canOpenURL(url)
      .then(supported => {
        if (supported) {
          Linking.openURL(url);
        } else {
          // Try the fallback URL if the app isn't installed
          Linking.canOpenURL(fallbackUrl)
            .then(supportedFallback => {
              if (supportedFallback) {
                Linking.openURL(fallbackUrl);
              } else {
                setAlertMessage(
                  'WhatsApp is not installed on your device. Please install it to use this feature.',
                );
                setShowAlertModal(true);
              }
            })
            .catch(err => {
              console.error('Error with WhatsApp fallback URL:', err);
              setAlertMessage(
                'An unexpected error occurred. Please try again.',
              );
              setShowAlertModal(true);
            });
        }
      })
      .catch(err => {
        console.error('Error checking WhatsApp URL:', err);
        setAlertMessage('An unexpected error occurred. Please try again.');
        setShowAlertModal(true);
      });
  };

  const openFacebookPage = (facebookPageId: any) => {
    const url = `fb://page/${facebookPageId}`;
    const fallbackUrl = `https://www.facebook.com/${facebookPageId}`;
    Linking.canOpenURL(url)
      .then(supported => {
        if (supported) {
          Linking.openURL(url);
        } else {
          // Fallback to opening Facebook page in the browser
          Linking.openURL(fallbackUrl);
        }
      })
      .catch(err => {
        setAlertMessage('An unexpected error occurred. Please try again.');
        setShowAlertModal(true);
        console.error('Error opening Facebook:', err);
      });
  };
  const {isDark,t} = useValues();
  const sendFeedback = async () => {
    if (!value || !feedback) {
      setAlertMessage('Please fill in all fields!');
      setShowAlertModal(true);
      return;
    }
    try {
      // Retrieve user and token data
      const [user, token] = await Promise.all([
        getData('user'),
        getData('authToken'),
      ]);

      if (!user || !token) {
        throw new Error('User or token data is missing.');
      }

      const userData = JSON.parse(user);

      const feedbackData = {
        id: ' ',
        userId: userData.id,
        title: value,
        body: feedback,
        status: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const response: any = await api.post('/api/messages', feedbackData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response && response.id) {
        // console.log('Feedback sent successfully:', response);
        setAlertMessage('Feedback sent successfully!');
        setShowAlertModal(true);
        setValue(null);
        setFeedback(null);
        return response;
      } else {
        console.error('Failed to send feedback:', response);
        setAlertMessage('Failed to send feedback. Please try again.');
        setShowAlertModal(true);
        throw new Error('Failed to send feedback');
      }
    } catch (error) {
      console.error('Error sending feedback:', error);
      setAlertMessage('Failed to send feedback. Please try again.');
      setShowAlertModal(true);
      throw error;
    }
  };
  return (
    <View
      style={[
        commonStyles.flexContainer,
        {backgroundColor: isDark ? color.bgDark : color.lightGray},
      ]}>
      <View
        style={[
          styles.view_Main,
          {
            backgroundColor: bgFullStyle,

            flexDirection: viewRTLStyle,
            height: windowHeight(200),
          },
        ]}>
        <CircleButton
          onPress={goBack}
          color={isDark ? color.darkGrey1 : color.whiteColor}
          IconComponent={() => (
            <Ionicons name="arrow-back" size={30} color={color.blackColor} />
          )}
          size={50}
          style={{
            marginLeft: 25,
            marginTop: 50,
            top: -5,
            position: 'absolute',
            zIndex: 2,
          }}
        />
        <View style={[external.mh_20, external.fg_1, {top: -20}]}>
          <Text
            style={[
              styles.templetionStyle,
              {
                color: isDark ? color.whiteColor : color.blackColor,
                textAlign: 'center',
                fontWeight: 700,
              },
            ]}>
            Contact Us
          </Text>
        </View>
      </View>
      <Image
        source={
          profilePicture
            ? typeof profilePicture == 'number'
              ? profilePicture
              : {uri: profilePicture}
            : Images.profileUser
        }
        style={{
          height: windowHeight(100),
          width: windowWidth(100),
          // resizeMode: 'contain',
          alignSelf: 'center',
          top: windowHeight(-50),
          borderColor: 'black',
          // borderWidth:1,
          borderRadius: 50,
          backgroundColor: color.darkGrey,
        }}
      />
      {/* <Image
        
                  source={Images.profileUser}
                  style={{
                    height: windowHeight(100),
                    width: windowWidth(100),
                    // resizeMode: 'contain',
                    alignSelf:'center',
                    top:windowHeight(-50),
                    borderColor:'black',
                    // borderWidth:1,
                    borderRadius:50,
                    backgroundColor:color.darkGrey,
                  }}
                /> */}
      <Text
        style={{
          color: isDark ? color.lightGray : color.darkGrey1,
          fontWeight: 600,
          fontSize: 20,
          alignSelf: 'center',
          top: windowHeight(-45),
        }}>
        {userDetail?.name}
      </Text>

      <View style={{paddingHorizontal: 20}}>
        <Text
          style={{
            paddingBottom: 10,
            color: isDark ? color.lightGray : color.blackColor,
          }}>
          {t('contactUS.title')}
        </Text>
        <DropDownPicker
          open={open}
          value={value}
          items={items}
          setOpen={setOpen}
          setValue={setValue}
          setItems={setItems}
          placeholder={'Choose Title'}
          // placeholderStyle={[
          //   {color: isDark ? color.lightGray : color.blackColor},
          // ]}
          style={[
            {
              borderColor: isDark ? color.bgDark : color.whiteColor,
              backgroundColor: isDark ? color.darkGrey1 : color.whiteColor,

              elevation: 5,
            },
          ]}
          containerStyle={[{zIndex: 100}]}
          itemSeparator={true}
          itemSeparatorStyle={[
            {backgroundColor: color.red, left: 10, width: windowWidth(340)},
          ]}
          dropDownContainerStyle={[
            {
              borderColor: isDark ? color.bgDark : color.whiteColor,
              backgroundColor: isDark ? color.darkGrey1 : color.whiteColor,
            },
          ]}
        />
        <Text
          style={{
            color: isDark ? color.lightGray : color.blackColor,
            paddingBottom: 5,
            marginTop: 30,
          }}>
                    {t('contactUS.feedback')}

        </Text>
        <TextInput
          maxLength={200}
          onChangeText={setFeedback}
          value={feedback || ''}
          textAlignVertical="top"
          placeholderTextColor={color.darkGrey1}
          placeholder={t("contactUS.please")}
          style={{
            color: color.darkGrey1,
            borderBottomColor: 'black',
            borderBottomWidth: 1,
            height: windowHeight(120),
          }}
        />
        <Button
          style={{marginTop: 20}}
          height={40}
          title={t('contactUS.submit')}
          onPress={sendFeedback}
        />
        <Text
          style={{
            color: isDark ? color.lightGray : color.darkGrey1,
            alignSelf: 'center',
            top: 20,
          }}>
          {t('contactUS.getInTouch')}
        </Text>

        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            top: 40,
            alignSelf: 'center',
          }}>
          <CircleButton
            style={{
              height: windowHeight(25),
              width: windowWidth(25),
              alignSelf: 'center',
              marginHorizontal: 10,
            }}
            onPress={() => openDialScreen('6221')}
            color={isDark ? color.darkGrey1 : color.whiteColor}
            size={35}
            IconComponent={() => (
              <FontAwesome name="phone" size={20} color={color.red} />
            )}
          />
          <CircleButton
            style={{
              height: windowHeight(25),
              width: windowWidth(25),
              alignSelf: 'center',
              marginHorizontal: 10,
            }}
            onPress={() => openWhatsApp('+251984078086')}
            size={35}
            color={isDark ? color.darkGrey1 : color.whiteColor}
            IconComponent={() => (
              <FontAwesome name="whatsapp" size={20} color={color.red} />
            )}
          />

          <CircleButton
            style={{
              height: windowHeight(25),
              width: windowWidth(25),
              alignSelf: 'center',
              marginHorizontal: 10,
            }}
            onPress={() => openFacebookPage('facebook.com')}
            size={35}
            color={isDark ? color.darkGrey1 : color.whiteColor}
            IconComponent={() => (
              <FontAwesome
                name="facebook-official"
                size={20}
                color={color.red}
              />
            )}
          />
          <AlertModal
            showModal={showAlertModal}
            alertMessage={alertMessage}
            onPressOk={() => setShowAlertModal(false)}
          />
        </View>
      </View>
    </View>
  );
};

export default ContactUs;
