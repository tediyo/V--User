import {Image, Pressable, SafeAreaView, ScrollView, View} from 'react-native';
import React, { useEffect, useState } from 'react';
import styles from './style';
import {external} from '../../../styles/externalStyle';
import {AuthContainerProps} from './types';
import {useValues} from '../../../../App';
import Images from '../../../utils/images/index';
import {fontWeights, windowHeight, windowWidth} from '../../../themes/appConstant';
import Button from '../../../commonComponent/button';
import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { onGoogleButtonPress } from '../../../utils/googleAuth';
import color from '../../../themes/appColors';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import { useNavigation } from '@react-navigation/native';
import LoadingModal from '../../loadingModal';
import { CircleSnail } from 'react-native-progress';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import api from '../../../api/axiosAPI';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { removeData, storeData } from '../../../utils/asyncStorage';
import { useProfile } from '../../../utils/profileContext';
import RNFS from 'react-native-fs';
import { requestUserPermission } from '../../../utils/firebasePushNotification/listenForMessage';



  type SignProps = NativeStackNavigationProp<RootStackParamList>;
  const AuthContainer: React.FC<AuthContainerProps> = ({
    container,
    topSpace,
    imageShow,
    height,
    imageSource,
    imageHeight,
    imageWidth,
    imagePositionLeft,
    imagePositionTop,
    isSignUpPage,
    isOtpPage,
    backGroundImage,
  }) => {
    const {navigate} = useNavigation<SignProps>();
    const [loading, setLoading] = useState(false)

    const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
    const {updateProfilePicture} = useProfile();

    const [loggesIn, setIsLoggedIn] = useState(true)

    useEffect(() => {
      GoogleSignin.configure({
        webClientId: '115344362355-3ba6j5dc1o0fer4g45sqfhu1u9jqp6lh.apps.googleusercontent.com',
      });
      storeData('notification', JSON.stringify(true))
      const checkLogin=async()=>{
        const token = await AsyncStorage.getItem('authToken'); // Fetching token from AsyncStorage
        if(token != null){
          navigate('Drawer')
          setIsLoggedIn(true)
        }else{
          setIsLoggedIn(false)

        }
      }
      checkLogin()
    }, []);

    const {isDark, bgFullStyle} = useValues();

    const backgroundImageSource = isSignUpPage
      ? Images.signUpBackground
      : isOtpPage
      ? Images.otp
      : Images.authPicture;

    const backgroundImageStyle: any = isSignUpPage
      ? [styles.backgroundImage2]
      : isOtpPage
      ? [styles.backgroundImage3]
      : backGroundImage
      ? {
          width: '100%',
          marginTop: windowHeight(-100),
          height: windowHeight(600),
          resizeMode: 'contain',
        }
      : [styles.backgroundImage];

    const signIn = async () => {
      // Check if your device supports Google Play
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      // Get the users ID token
      
      const signInResult = await GoogleSignin.signIn();
        // Try the new style of google-sign in result, from v13+ of that module
        let idToken = signInResult.data?.idToken;
        
        if (!idToken) {
          setLoading(false)
        }else{
        }
        // Create a Google credential with the token
      const googleCredential = auth.GoogleAuthProvider.credential(signInResult.data.idToken);
      
      // Sign-in the user with the credential
      return auth().signInWithCredential(googleCredential);
    };

      const getUserByEmail = async (email:any) => {
        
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
      const downloadFile = async (
        url: any,
        fileName: any,
        path: any,
        profileUrl: any,
      ) => {
        const options = {
          fromUrl: url,
          toFile: path,
          background: true,
        };
    
        try {
          const result = await RNFS.downloadFile(options).promise;
          if (result.statusCode === 200) {
    
            await removeData('profilePicture');
            await storeData('profilePicture', path);
            await storeData('profileUrl', profileUrl);
            updateProfilePicture(`file://${path}`);
          } else {
          }
        } catch (error) {
          console.error('Download error:', error);
        }
      };

    const googleSignInButtonPressed=()=>{
      
      setLoading(true)
      signIn().then(async (res)=>{
        const user = await getUserByEmail(res?.user.email)
        if(user != null){
          try{
            const response = await api.post(`/api/v1/user/passenger/loginByEmail`, {"phoneNumber": res?.user.email})
              const {user, token} = response?.responseDescription;
      
              await AsyncStorage.setItem('user', JSON.stringify(user));
              await AsyncStorage.setItem('authToken', String(token.token));
      
              await requestUserPermission();
      
              const profilePicture = user.profilePicture;
      
              if (profilePicture && profilePicture != '') {
                const fileName = profilePicture.split('/').pop();
                const mimeType = fileName.split('.').pop();
                const path = `${RNFS.DocumentDirectoryPath}/${fileName}`;
                await downloadFile(
                  `${process.env.PUBLIC_URL}/api/v1/file/files/${fileName}`,
                  fileName,
                  path,
                  profilePicture,
                );
              }
              navigate('Drawer');
            
          }catch(err){
          }finally{
            setLoading(false)

          }
          
        }
        else{
          GoogleSignin.signOut()
          navigate('WithPhoneNumber')
          setLoading(false)
          
        }
      }).catch((e)=>{
        
      setLoading(false)


      }).finally(()=>{
      setLoading(false)

      })
    }

  return (
    <SafeAreaView style={[external.fx_1, {backgroundColor: bgFullStyle}]}>
      <LoadingModal
        showModal={loading || loggesIn}
        loadingMessage=""
      />          
{!loggesIn && (
  <>
   {imageShow && <Image style={styles.img} source={Images.splash} />}
      <View style={[styles.backgroundImageContainer]}>
        <Image
          source={backGroundImage || backgroundImageSource}
          style={backgroundImageStyle}
        />
      </View>
      <View style={styles.contentContainer}>
        <Button
          fontSize={18}
          fontWeight={400}
          title='Continue With Phone Number' backgroundColor='#0C4941' height={50} onPress={
            ()=>{
              navigate('WithPhoneNumber',{});
            }
          }
        />
        <Button
          fontSize={18}
          fontWeight={400}
          title="Continue with Google"
          onPress={() => googleSignInButtonPressed()}
          backgroundColor={color.darkGrey}
          height={50}
          textColor={color.blackColor}
          image={Images.google}
        />
      </View>
  </>
)}
     
    </SafeAreaView>
  );
};

export default AuthContainer;
