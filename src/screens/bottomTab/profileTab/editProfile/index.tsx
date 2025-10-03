import {
  Linking,
  View,
  Text,
  PermissionsAndroid,
  Platform,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import React, {useState, useEffect, useCallback} from 'react';
import {
  launchCamera,
  launchImageLibrary,
  ImageLibraryOptions,
  CameraOptions,
} from 'react-native-image-picker';
import {styles} from './style';
import Header from '../../../../commonComponent/header';
import ImageContainer from './imageContainer';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../navigation/types';
import {useValues} from '../../../../../App';
import color from '../../../../themes/appColors';
import Images from '../../../../utils/images';
import SetProfilePictureModal from './setProfilePictureModal';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../themes/appConstant';
import AlertModal from '../../../../components/alertModal';
import LoadingModal from '../../../../components/loadingModal';
import api from '../../../../api/axiosAPI';
import {
  clearAll,
  getData,
  removeData,
  storeData,
} from '../../../../utils/asyncStorage';
import RNFS from 'react-native-fs';
import {useProfile} from '../../../../utils/profileContext';
import {AppConstants} from '../../../../utils/appConstants';
import FloatingLabelInput from '../../../locationDrop/TextInput';
import {external} from '../../../../styles/externalStyle';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import CircleButton from '../../../../commonComponent/circleButton';
import firestore from '@react-native-firebase/firestore';
import Ionicons from 'react-native-vector-icons/Ionicons';

type EditProfileProps = NativeStackNavigationProp<RootStackParamList>;

const EditProfile: React.FC = () => {
  const {goBack} = useNavigation<EditProfileProps>();
  const {bgFullStyle, linearColorStyle, isDark, t} = useValues();
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [isValid, setIsValid] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [imageUri, setImageUri] = useState<string | undefined>();
  // phoneNumber will hold the user's phoneNumber that will be fetched from the backend
  const [phoneNumber, setPhoneNumber] = useState('');
  const [sosNumber, setSosNumber] = useState('');
  const [loadingModal, setLoadingModal] = useState(false);
  const [showAlertNoConnection, setShowAlertNoConnection] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Updating Profile.');
  const [showErrorAlert, setShowErrorAlert] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const {updateProfilePicture, updateProfileInfo} = useProfile();

  useEffect(() => {
    const fetchUserData = async () => {
      const user: string | undefined = await getData('user');
      console.log('user in profile', user);
      if (user) {
        const userData = JSON.parse(user);
        setPhoneNumber(userData.phoneNumber);
        setUserName(userData.name);
        setSosNumber(userData.sosPhoneNumber);
        if (userData.email) {
          setEmail(userData.email);
        }
        if (userData.sosNumber) {
          setSosNumber(userData.sosNumber);
        }
        const profilePicturePath = await getData('profilePicture');
        //console.log('ProfilePicture in useEffect: ', profilePicturePath);
        if (profilePicturePath) {
          setImageUri(`file://${profilePicturePath}`);
        }
      }
    };
    fetchUserData();
  }, [showSuccessAlert]);

  //console.log('ImageURI:: ', imageUri);

  useEffect(() => {
    validateProfileFields();
  }, [email]);

  const getMimeType = (uri: string) => {
    const fileExtension = uri.split('.').pop();

    switch (fileExtension) {
      case 'jpg':
      case 'jpeg':
        return 'image/jpeg';
      case 'png':
        return 'image/png';
      case 'gif':
        return 'image/gif';
      case 'heic':
        return 'image/heic';
      default:
        return 'application/octet-stream';
    }
  };

  const openAppSettings = () => {
    Linking.openSettings();
  };

  const requestStoragePermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const currentStatus: any = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        );
        if (currentStatus === PermissionsAndroid.RESULTS.GRANTED) {
          return true;
        } else if (
          currentStatus === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN
        ) {
          Alert.alert(
            'Permission Required',
            'Storage permission is required. Please enable it in the app settings.',
            [
              {text: 'Cancel', style: 'cancel'},
              {text: 'Settings', onPress: openAppSettings},
            ],
          );
          return false;
        }

        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Storage Permission',
            message: 'App needs access to your storage to download the image.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true; // For iOS or other platforms
  };

  const downloadFile = async (
    url: any,
    fileName: any,
    path: any,
    profileUrl: any,
  ) => {
    const options = {
      fromUrl: url, // The URL to download
      toFile: path, // The path to save the file
      background: true, // Optional: set to true for background download
    };

    try {
      const result = await RNFS.downloadFile(options).promise;
      if (result.statusCode === 200) {
        //console.log('result: ', result);

        await removeData('profilePicture');
        await storeData('profilePicture', path);
        await storeData('profileUrl', profileUrl);
        setImageUri(`file://${path}`);
        updateProfilePicture(`file://${path}`);
      } else {
        //console.log('Download Failed', `Status Code: ${result.statusCode}`);
      }
    } catch (error) {
      console.error('Download error:', error);
    }
  };

  const handleSubmit = async () => {
    try {
      const userInfo: any = await getData('user');
      let user = JSON.parse(userInfo);

      if (isValid) {
        // send updated data to the database

        const hasPermission = await requestStoragePermission();
        setLoadingModal(true);

        if (imageUri != '' && imageUri != undefined) {
          const asyncProfileUrl = await getData('profileUrl');
          const asyncProfileUrlId = asyncProfileUrl?.split('/').pop();
          const imageUrlId = imageUri.split('/').pop();
          if (asyncProfileUrlId == imageUrlId) {
            const finalUpdatedProfile = {
              id: String(user.id),
              name: userName,
              email: email,
              phoneNumber: phoneNumber,
              role: 'PASSENGER',
              kycDetails: {},
              portal: 1,
              profilePicture: String(asyncProfileUrl),
              referralId: '',
              sosPhoneNumber: sosNumber,
            };

            const response: any = await api.post(
              '/api/v1/user/updateProfile',
              finalUpdatedProfile,
            );
            user.name = response.responseDescription.name;
            user.email = response.responseDescription.email;
            user.sosNumber = response.responseDescription.sosPhoneNumber;
            await storeData('user', JSON.stringify(user));
            const userInfoForContext = {
              userName: response.responseDescription.name,
              email: response.responseDescription.email,
              sosNumber: response.responseDescription.sosPhoneNumber,
            };
            await updateProfileInfo(userInfoForContext);
          } else {
            const imageFormData: any = new FormData();
            const mimeType = getMimeType(imageUri);
            imageFormData.append('file', {
              uri: imageUri,
              type: getMimeType(imageUri),
              name: `${user.id}.${mimeType.split('/')[1]}`,
            });

            const profileResponse: any = await api.post(
              '/api/v1/file/upload',
              imageFormData,
              {
                headers: {
                  'Content-Type': 'multipart/form-data',
                },
              },
            );

            if (profileResponse) {
              const profilePicId = profileResponse.transactionId;
              const profileUrl = profileResponse.responseDescription;
              const mimeType = getMimeType(imageUri).split('/')[1];
              const fileName = `${profilePicId}.${mimeType}`;
              const path = `${RNFS.DocumentDirectoryPath}/${fileName}`;

              await downloadFile(
                `${AppConstants.BingetFileUrl}${profilePicId}.${mimeType}`,
                fileName,
                path,
                profileUrl,
              );

              const finalUpdatedProfile = {
                id: String(user.id),
                name: userName,
                email: email,
                phoneNumber: phoneNumber,
                role: 'PASSENGER',
                kycDetails: {},
                portal: 1,
                profilePicture: String(profileUrl),
                referralId: '',
                sosPhoneNumber: sosNumber,
              };
              const response: any = await api.post(
                '/api/v1/user/updateProfile',
                finalUpdatedProfile,
              );
              user.name = response.responseDescription.name;
              user.email = response.responseDescription.email;
              user.sosNumber = response.responseDescription.sosPhoneNumber;
              await storeData('user', JSON.stringify(user));
              const userInfoForContext = {
                userName: response.responseDescription.name,
                email: response.responseDescription.email,
                sosNumber: response.responseDescription.sosPhoneNumber,
              };
              await updateProfileInfo(userInfoForContext);
            }
          }
        } else {
          try {
            const profilePicture: string | undefined = await getData(
              'profilePicture',
            );
            const userInfo: any = await getData('user');
            const user = JSON.parse(userInfo);
            const finalUpdatedProfile = {
              id: String(user.id),
              name: userName,
              email: email,
              phoneNumber: phoneNumber,
              role: 'PASSENGER',
              kycDetails: {},
              portal: 1,
              profilePicture: '',
              referralId: '',
              sosPhoneNumber: sosNumber,
            };
            if (profilePicture) {
              await RNFS.unlink(profilePicture);
              await removeData('profilePicture');
              await removeData('profileUrl');
              setImageUri();
              updateProfilePicture('');
              const profile = await getData('profilePicture');
            }
            setLoadingModal(true);
            const response: any = await api.post(
              '/api/v1/user/updateProfile',
              finalUpdatedProfile,
            );
            user.name = response.responseDescription.name;
            user.email = response.responseDescription.email;
            user.sosNumber = response.responseDescription.sosPhoneNumber;
            await storeData('user', JSON.stringify(user));
            const userInfoForContext = {
              userName: response.responseDescription.name,
              email: response.responseDescription.email,
              sosNumber: response.responseDescription.sosPhoneNumber,
            };
            await updateProfileInfo(userInfoForContext);
          } catch (error) {
            console.error('Error deleting file:', error);
          }
        }
        const userdata = await getUserByEmail(email);

        if (userdata == null) {
          const pl = {
            name: userName,
            email: email,
            phonenumber: phoneNumber,
          };
          await firestore().collection('UserData').add(pl);
        } else {
          FindAndUpdateFirestore(phoneNumber, email);
        }
        setLoadingModal(false);
        setShowSuccessAlert(true);
      }
    } catch (error: any) {
      setLoadingModal(false);
      if (error.message == 'Network error - please check your connection') {
        setShowAlertNoConnection(true);
      } else {
        setShowErrorAlert(true);
      }
      console.error('Error sending request: ', error);
    }
  };

  const getUserByEmail = async (email: any) => {
    const querySnapshot = await firestore()
      .collection('UserData')
      .where('email', '==', email)
      .get();

    if (!querySnapshot.empty) {
      const user = querySnapshot.docs[0].data();
      return user;
    } else {
      return null;
    }
  };
  const FindAndUpdateFirestore = (phone: string, email: string) => {
    const findAndUpdate = async () => {
      try {
        // Query Firestore to find the document
        const querySnapshot = await firestore()
          .collection('UserData') // Replace with your collection name
          .where('phonenumber', '==', phone) // Replace with your field and condition
          .get();

        if (!querySnapshot.empty) {
          querySnapshot.forEach(async doc => {
            const docId = doc.id; // Get the document ID

            // Update the specific document
            await firestore().collection('UserData').doc(docId).update({
              email: email, // Update the desired field
            });
          });
        } else {
          console.log('No matching documents found');
        }
      } catch (error) {
        console.error('Error finding and updating document:', error);
      }
    };
    findAndUpdate();
  };

  const handleEditProfile = () => {
    if (showModal) {
      setShowModal(false);
    } else {
      setShowModal(true);
    }
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateProfileFields = () => {
    if (validateEmail(email) || email.length == 0) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  };

  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const currentStatus = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.CAMERA,
        );
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'BingetRide app needs access to your camera.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );

        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (error) {
        //console.log('Error requesting camera permission: ', error);
        return false;
      }
    }
  };

  const takePicture = async () => {
    const hasPermission = await requestCameraPermission();
    if (hasPermission || Platform.OS !== 'android') {
      const options: CameraOptions = {
        mediaType: 'photo',
        cameraType: 'back',
      };

      launchCamera(options, response => {
        if (response.didCancel) {
        } else if (response.errorCode) {
          //console.log('ImagePicker Error: ', response.errorMessage);
        } else if (response.assets && response.assets.length > 0) {
          const uri = response.assets[0].uri;
          //console.log('camera taken picture data: ', response);
          if (uri) {
            setImageUri(uri);
            setShowModal(false); // Close modal after setting the image
            //console.log('Picture from camera URI: ', imageUri);
          }
        }
      });
    }
  };

  const uploadPicutre = async () => {
    const options: ImageLibraryOptions = {
      mediaType: 'photo',
      selectionLimit: 1,
    };

    launchImageLibrary(options, response => {
      if (response.didCancel) {
        //console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.error('ImagePicker Error: ', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        const {uri} = response.assets[0];
        //console.log('uploaded picture data: ', response);
        setImageUri(uri);
        //console.log('imageUri: ', imageUri);
        setShowModal(!showModal);
      }
    });
  };

  const deletePicture = () => {
    setImageUri();
    setShowModal(!showModal);
  };

  const navigation = useNavigation();
  const handleLogout = async () => {
    try {
      await clearAll();
      await new Promise(resolve => setTimeout(resolve, 500));
      updateProfilePicture(Images.profileUser);
      GoogleSignin.signOut();
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{name: 'SignIn'}],
        }),
      );
    } catch (error) {
      console.error('Logout failed: ', error);
    }
  };
  const [isSosValid, setIsSosValid] = useState(true);

  const validateSosNumber = (input: any) => {
    const regex = /^[79][0-9]{8}$/;
    return regex.test(input);
  };

  const handleSosNumberChange = (input: any) => {
    setSosNumber(input);
    setIsSosValid(validateSosNumber(input));
  };
  return (
    <View
      style={{
        flex: 1,
        width: '100%',
        backgroundColor: isDark ? color.bgDark : color.whiteColor,
      }}>
      <CircleButton
        onPress={goBack}
        color={isDark ? color.darkGrey1 : color.whiteColor}
        IconComponent={() => (
          <Ionicons name="arrow-back" size={30} color={color.blackColor} />
        )}
        size={50} // Adjust size as needed
        style={{
          left: 20,
          marginTop: windowHeight(45),
          position: 'absolute',
          zIndex: 2,
        }}
      />
      <KeyboardAvoidingView
        style={{
          flex: 1,
          backgroundColor: isDark ? color.bgDark : color.whiteColor,
        }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={windowHeight(30)}>
        <ScrollView contentContainerStyle={{flexGrow: 1}}>
          <TouchableOpacity
            onPress={handleSubmit}
            style={{
              backgroundColor: isDark ? color.bgDark : color.whiteColor,
              width: windowWidth(160),
              height: windowHeight(48),
              left: windowWidth(260),
              top: windowHeight(40),
              zIndex: 100,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text
              style={{
                color: isDark ? color.lightGray : color.blackColor,
                fontSize: windowHeight(24),
              }}>
              Save
            </Text>
          </TouchableOpacity>

          <View style={[{marginTop: windowHeight(40)}]}>
            <ImageContainer
              image={imageUri || Images.profileUser}
              onPress={handleEditProfile}
            />
          </View>
          <View
            style={{
              width: '100%',
              marginTop: windowHeight(60),
              left: windowWidth(30),
            }}>
            <View style={[external.fd_row, external.js_center, {}]}>
              <Text
                style={[
                  {
                    left: windowWidth(-70),
                    width: windowWidth(70),
                    height: windowHeight(58),
                    backgroundColor: isDark
                      ? color.darkPrimary
                      : color.lightGray,
                    textAlign: 'center',
                    textAlignVertical: 'center',
                    borderRadius: 8,
                    color: isDark ? color.lightgrey2 : color.darkGrey1,
                  },
                ]}>
                +251
              </Text>
              <View style={[{left: windowWidth(-40)}]}>
                <FloatingLabelInput
                  label={t("profile.phoneNumber")}
                  width={windowWidth(200)}
                  style={{
                    color: color.blackColor,
                    width: windowWidth(200),
                    backgroundColor: color.textInputColor,
                    borderColor: color.blackColor,
                    borderRadius: windowHeight(50),
                    borderWidth: windowHeight(0),
                    marginLeft: windowWidth(30),
                    marginTop: windowHeight(6),
                    paddingHorizontal: windowWidth(20),
                  }}
                  value={phoneNumber}
                  keyboardType="phone-pad"
                  editable={false}
                  placeholderTextColor={color.darkGrey1}
                />
              </View>
            </View>
            <Text
              style={{
                color: color.lightRed,
                fontSize: windowHeight(17),
                marginLeft: windowWidth(19),
                marginTop: windowHeight(15),
                fontWeight: '700',
              }}>
              {/* Phone Number */}
            </Text>
            <FloatingLabelInput
                                label={t("profile.fullName")}

              style={[
                {
                  color: color.blackColor,
                  width: windowWidth(360),
                  backgroundColor: color.textInputColor,
                  borderColor: color.blackColor,
                  borderRadius: windowHeight(50),
                  borderWidth: windowHeight(0),
                  marginLeft: windowWidth(30),
                  marginTop: windowHeight(6),
                  paddingHorizontal: windowWidth(20),
                },
              ]}
              onChangeText={input => {
                setUserName(input);
              }}
              value={userName}
              placeholder={userName}
              placeholderTextColor={color.blackColor}
            />

            <Text
              style={{
                color: color.lightRed,
                fontSize: windowHeight(17),
                marginLeft: windowWidth(19),
                marginTop: windowHeight(15),
                fontWeight: '700',
              }}>
              {/* Email */}
            </Text>
            <FloatingLabelInput
                                label={t("profile.email")}

              style={{
                color: color.blackColor,
                width: windowWidth(360),
                backgroundColor: color.textInputColor,
                borderColor: color.blackColor,
                borderRadius: windowHeight(50),
                borderWidth: windowHeight(0),
                marginLeft: windowWidth(30),
                marginTop: windowHeight(6),
                paddingHorizontal: windowWidth(20),
              }}
              onChangeText={input => {
                setEmail(input);
              }}
              value={email}
              placeholder={email}
              placeholderTextColor={color.blackColor}
            />
            {!isValid && (
              <Text style={[styles.invalidEmail]}>
                {t('auth.invalidEmailFormat')}
              </Text>
            )}
          </View>

          <View
            style={{
              marginTop: windowHeight(60),
              width: '100%',
              left: windowWidth(30),
            }}>
            <Text
              style={[
                {
                  marginBottom: windowHeight(30),
                  color: isDark ? color.lightGray : color.blackColor,
                  fontSize: fontSizes.FONT18,
                },
              ]}>
              {t("profile.emergency")}

            </Text>
            <View style={[external.fd_row, external.js_center, {}]}>
              <Text
                style={[
                  {
                    left: windowWidth(-70),
                    width: windowWidth(70),
                    height: windowHeight(58),
                    backgroundColor: isDark
                      ? color.darkPrimary
                      : color.lightGray,
                    textAlign: 'center',
                    textAlignVertical: 'center',
                    borderRadius: 8,
                    color: isDark ? color.lightgrey2 : color.darkGrey1,
                  },
                ]}>
                +251
              </Text>
              <View style={[{left: windowWidth(-40)}]}>
                <FloatingLabelInput
                                    label={`SOS ${t("profile.phoneNumber")}`}

                  width={windowWidth(200)}
                  style={{
                    color: color.blackColor,
                    width: windowWidth(200),
                    backgroundColor: color.textInputColor,
                    borderColor: color.blackColor,
                    borderRadius: windowHeight(50),
                    borderWidth: windowHeight(0),
                    marginLeft: windowWidth(30),
                    marginTop: windowHeight(6),
                    paddingHorizontal: windowWidth(20),
                  }}
                  value={sosNumber}
                  keyboardType="phone-pad"
                  onChangeText={handleSosNumberChange}
                  placeholderTextColor={color.blackColor}
                />
              </View>
            </View>
            {/* Error Message if SOS number is invalid */}
            {!isSosValid && (
              <Text
                style={{
                  color: color.realRed,
                  fontSize: fontSizes.FONT13,
                  marginTop: windowHeight(10),
                  paddingRight: windowWidth(60),
                }}>
                SOS number must start with 7 or 9, contain exactly 9 digits, and
                only numbers.
              </Text>
            )}
            <TouchableOpacity
              onPress={handleLogout}
              style={{
                backgroundColor: isDark ? color.bgDark : color.whiteColor,
                width: windowWidth(220),
                height: windowHeight(48),
                left: windowWidth(10),
                top: windowHeight(50),
                zIndex: 100,
              }}>
              <Text
                style={{
                  color: isDark ? color.lightGray : color.blackColor,
                  fontSize: fontSizes.FONT18,
                }}>
                {t('menu.Logout')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              // onPress={}
              style={{
                backgroundColor: isDark ? color.bgDark : color.whiteColor,
                width: windowWidth(220),
                height: windowHeight(48),
                left: windowWidth(10),
                top: windowHeight(50),
                zIndex: 100,
              }}>
              <Text style={{color: color.realRed, fontSize: fontSizes.FONT20}}>
              {t('profile.delete')}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* }
      /> */}
      <SetProfilePictureModal
        isVisible={showModal}
        onPressModal={() => {
          setShowModal(!showModal);
        }}
        onPressTakePicture={takePicture}
        onPressChooseFromGallery={uploadPicutre}
        onPressDeletePicture={deletePicture}
      />
      <AlertModal
        showModal={showAlertNoConnection}
        onPressOk={() => {
          setShowAlertNoConnection(false);
        }}
        alertMessage={'Connection Error. Please check you internet connection.'}
        header={'Information'}
      />
      <AlertModal
        showModal={showErrorAlert}
        onPressOk={() => {
          setShowErrorAlert(false);
        }}
        alertMessage={'Error Updating Profile.'}
        header={'Error'}
      />
      <AlertModal
        showModal={showSuccessAlert}
        onPressOk={() => {
          setShowSuccessAlert(false);
        }}
        alertMessage={'Profile Updated.'}
        header={'Information'}
      />
      <LoadingModal
        showModal={loadingModal}
        onPress={() => {
          setLoadingModal(false);
        }}
        loadingMessage={loadingMessage}
      />
    </View>
  );
};

export default EditProfile;
