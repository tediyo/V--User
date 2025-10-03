import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import HeaderTab from '../../../../commonComponent/headerTab';
import { external } from '../../../../styles/externalStyle';
import { commonStyles } from '../../../../styles/commonStyle';
import UserContainer from './profileComponent/userContainer';
import ProfileScreen from './profileComponent/profileScreen/ProfileContainer';
import { styles } from './style';
import { useValues } from '../../../../../App';
import color from '../../../../themes/appColors';
import { windowHeight } from '../../../../themes/appConstant';
import { getData, storeData } from '../../../../utils/asyncStorage';
import { useProfile } from '../../../../utils/profileContext';
import { FlatList, StatusBar } from 'react-native';
import Images from '../../../../utils/images';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { TouchableOpacity } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Select, SelectProvider } from '@mobile-reality/react-native-select-pro';
import CommonModal from '../../../../commonComponent/commonModel';
import Button from '../../../../commonComponent/button';

import i18n from '../../../../assets/language';
type ProfileSettingProp = NativeStackNavigationProp<ProfileSetting>;

const ProfileSetting: React.FC = () => {
  // const [darkTheme, setDarkTheme] = useState(false);
  const [notification, setNotification] = useState(false);
  const { bgFullStyle, linearColorStyle, isDark, setIsDark,t } = useValues();
  const [imageUri, setImageUri] = useState<any>();
  const { profilePicture, updateProfilePicture } = useProfile();
  const [visible, setVisible] = useState(false);
const [language, setLanguage] = useState('');

  type ItemProps = {
    iconName: string;
    title: string;
    value: string;
    component?: JSX.Element;
    onClick?:any;
  };

  const Item = ({ iconName, title, value, component, onClick }: ItemProps) => (
    <TouchableOpacity onPress={onClick}>
  <View style={styless.item}>
      <View style={styless.wrapper}>
        {/* Updated to display icons instead of images */}
        <MaterialIcons
          name={iconName}
          size={24}
          color={isDark ? color.red : color.darkGrey1}
          style={styless.icon}
        />
        <Text style={styless.title}>{title}</Text>
      </View>
      {component}
    </View>
</TouchableOpacity>
  
  );

  const languages = [
    { code: 'am', label: t('languages.en'), name:'አማርኛ'},
    { code: 'en', label: t('languages.am'), name:'English'},
    { code: 'om', label: t('languages.om'), name:'Afan Oromo'},
  ];
  const { navigate } = useNavigation<ProfileSettingProp>();

  useEffect(() => {
    //console.log("profile picture changed!!")
  }, [imageUri, updateProfilePicture, profilePicture]);
  // Load the dark mode preference on app start
  useEffect(() => {
    const fetch = async () => {
      try {
        const darkThemeValue = await AsyncStorage.getItem('darkTheme');
        const notification = await AsyncStorage.getItem('notification');
        const _language = await AsyncStorage.getItem('language');
        if (darkThemeValue !== null) {
          setIsDark(JSON.parse(darkThemeValue));
        }
        if (notification) {
          setNotification(JSON.parse(notification))
        }
        if(_language != null){
          setLanguage(languages.find(x=>x.code == JSON.parse(_language))?.name);
        }else{
          setLanguage(languages.find(x=>x.code == 'en')?.name);

        }
      } catch (error) {
        console.error('Error retrieving dark theme value:', error);
      }
    };

    fetch();
  }, []);

  // Save the dark mode preference whenever it changes
  useEffect(() => {
    const saveDarkTheme = async () => {
      try {
        await AsyncStorage.setItem('darkTheme', JSON.stringify(isDark));
      } catch (error) {
        console.error('Error saving dark theme value:', error);
      }
    };

    saveDarkTheme();
  }, [isDark]);

  const changeNotificationStatus = (value: boolean) => {
    console.log(value)
    storeData('notification', JSON.stringify(value))
    setNotification(value)
  }

  const styless = StyleSheet.create({
    wrapper: {
      display: 'flex',
      flexDirection: 'row',
    },
    pageName: {
      color: color.darkGrey1,
      fontSize: 25,
      alignSelf: 'center',
      fontWeight: 700,
      top: windowHeight(30),
    },
    container: {
      flex: 1,
      marginTop: StatusBar.currentHeight || 0,
    },
    item: {
      padding: 10,
      marginVertical: 8,
      marginHorizontal: 16,
      borderBottomColor: color.darkGrey1,
      borderBottomWidth: 0.5,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    title: {
      fontSize: 16,
      color: color.darkGrey1,
    },
    flatList: {
      top: 50,
      padding: 10,
    },
    icon: {
      marginRight: 8,
    },
  });
const showLanguageModal=()=>{
  setVisible(true);
}
  const DATA = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      iconName: isDark ? 'dark-mode' : 'light-mode',
      title: t('_settings.theme'),
      value: 'DarkTheme',
      onCLick: ()=>setIsDark(!isDark),
      component: (
        <Text style={{color:isDark == true ? 'white':''}}>{isDark == true ? t('_settings.Dark') : t('_settings.Light')}</Text>
      ),
    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      iconName: 'notifications',
      title: t('menu.Notification'),
      value: 'Notification',
      onCLick: ()=>changeNotificationStatus(!notification),
      component: (
        <Text style={{color:isDark == true ? 'white':''}}>{notification == true ? t('_settings.on') : t('_settings.off')}</Text>
      ),
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      iconName: 'language',
      title: t('_settings.changeLanguage'),
      value: 'ChangeLanguage',
      onCLick: ()=>showLanguageModal(),
      component:(
        <Text style={{color:isDark == true ? 'white':''}}>{language}</Text>

      )
    },
  ];
  const changeLanguage = (code) => {
    i18n.changeLanguage(code); // Switch the language
    const saveLanguage = async () => {
      try {
        await AsyncStorage.setItem('language', JSON.stringify(code));
      } catch (error) {
        console.error('Error saving language:', error);
      }
    };

    saveLanguage();
  };
  
const selectLanguage=(l)=>{
  setLanguage(l.name);
  changeLanguage(l.code)
  setVisible(false);
}

  
  const renderItem = ({ item }) => (
    <Button fontSize={12} width={'98%'} onPress={()=>selectLanguage(item)} title={item.name}/>
    
  );
  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDark ? color.bgDark : color.whiteColor },
      ]}>
      <HeaderTab tabName={t('')} />
      <Text style={{ ...styless.pageName }}>{t("menu.Settings")}</Text>
      <FlatList
        style={styless.flatList}
        data={DATA}
        renderItem={({ item }) => (
          <Item
            title={item.title}
            iconName={item.iconName}
            value={item.value}
            component={item.component}
            onClick={item.onCLick}
          />
        )}
        keyExtractor={item => item.id}
      />
            <CommonModal onPress={()=>setVisible(false)} isVisible={visible} value={
             <FlatList
             data={languages}
             keyExtractor={(item) => item.code}
             renderItem={renderItem}
           />
            }/>

    </SafeAreaView>
  );
};

export default ProfileSetting;
