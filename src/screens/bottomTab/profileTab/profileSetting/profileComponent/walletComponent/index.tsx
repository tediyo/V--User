import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  BackHandler,
  Image,
} from 'react-native';
import color from '../../../../../../themes/appColors';
import {
  fontSizes,
  windowHeight,
  windowWidth,
} from '../../../../../../themes/appConstant';
import Images from '../../../../../../utils/images';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../../../navigation/types';
import CircleButton from '../../../../../../commonComponent/circleButton';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useValues} from '../../../../../../../App';

type WalletComponentProp = NativeStackNavigationProp<RootStackParamList>;

const WalletComponent: React.FC<WalletComponentProp> = () => {
  const [selectedTab, setSelectedTab] = useState('TotalEarning');

  const {goBack} = useNavigation<WalletComponentProp>();
  const {isDark} = useValues();

  const mockTransactions = [
    {id: '#VIA1248897', description: 'Admin Commission Debit', amount: 300},
    {id: '#VIA1248897', description: 'Admin Commission Debit', amount: 300},
    {id: '#VIA1248897', description: 'Admin Commission Debit', amount: 300},
    {id: '#VIA1248897', description: 'Admin Commission Debit', amount: 300},
    {id: '#VIA1248897', description: 'Admin Commission Debit', amount: 300},
    {id: '#VIA1248897', description: 'Admin Commission Debit', amount: 300},
    {id: '#VIA1248897', description: 'Admin Commission Debit', amount: 300},
    {id: '#VIA1248897', description: 'Admin Commission Debit', amount: 300},
    {id: '#VIA1248897', description: 'Admin Commission Debit', amount: 300},
    {id: '#VIA1248897', description: 'Admin Commission Debit', amount: 300},
    {id: '#VIA1248897', description: 'Admin Commission Debit', amount: 300},
    {id: '#VIA1248897', description: 'Admin Commission Debit', amount: 300},
  ];

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: isDark ? color.bgDark : color.whiteColor},
      ]}>
      {/* Header Section */}
      <View style={styles.header}>
        <CircleButton
          onPress={goBack}
          color={isDark ? color.darkGrey1 : color.whiteColor}
          IconComponent={() => (
            <Ionicons name="arrow-back" size={30} color={color.blackColor} />
          )}
          size={50} // Adjust size as needed
          style={{
            left: windowWidth(-130),
            marginTop: windowHeight(25),
            position: 'absolute',
            zIndex: 2,
          }}
        />
        <Text
          style={[
            styles.headerText,
            {color: isDark ? color.lightGray : color.blackColor},
          ]}>
          My Wallet
        </Text>
      </View>

      {/* Total Balance Section */}
      <View
        style={[
          styles.balanceSection,
          {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
        ]}>
        <View>
          <Text
            style={[
              styles.totalBalanceLabel,
              {color: isDark ? color.lightgrey2 : color.darkBorder},
            ]}>
            Total Balance
          </Text>
          <Text
            style={[
              styles.totalBalanceValue,
              {color: isDark ? color.whiteColor : color.blackColor},
            ]}>
            ETB 3,148
          </Text>
        </View>
        <TouchableOpacity style={styles.topupButton}>
          <Text style={styles.topupButtonText}>Topup Balance</Text>
        </TouchableOpacity>
      </View>

      {/* Tab Section */}
      <View style={styles.tabSection}>
        <TouchableOpacity
          style={[
            styles.tabButton,
            {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
            selectedTab === 'TotalEarning' && styles.activeTabButton,
          ]}
          onPress={() => setSelectedTab('TotalEarning')}>
          <Text
            style={[
              styles.tabButtonText,
              {color: isDark ? color.whiteColor : color.darkBorder},
              selectedTab === 'TotalEarning' && styles.activeTabButtonText,
            ]}>
            Total Earning
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tabButton,
            {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
            selectedTab === 'TopupBalance' && styles.activeTabButton,
          ]}
          onPress={() => setSelectedTab('TopupBalance')}>
          <Text
            style={[
              styles.tabButtonText,
              {color: isDark ? color.whiteColor : color.darkBorder},
              selectedTab === 'TopupBalance' && styles.activeTabButtonText,
            ]}>
            Topup Balance
          </Text>
        </TouchableOpacity>
      </View>

      {/* Transaction List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={[
          styles.transactionList,
          {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
        ]}>
        {mockTransactions.map((transaction, index) => (
          <>
            <View key={index} style={styles.transactionItem}>
              <View>
                <Text
                  style={[
                    styles.transactionDescription,
                    {color: isDark ? color.whiteColor : color.blackColor},
                  ]}>
                  {transaction.description}
                </Text>
                <Text
                  style={[
                    styles.transactionId,
                    {color: isDark ? color.lightgrey2 : color.darkBorder},
                  ]}>
                  {transaction.id}
                </Text>
              </View>
              <Text
                style={[
                  styles.transactionAmount,
                  {color: isDark ? color.whiteColor : color.blackColor},
                ]}>
                {transaction.amount}
              </Text>
            </View>
            <Image
              source={Images.DottedHorizontal}
              style={{
                width: windowWidth(390),
                height: windowHeight(30),
                resizeMode: 'cover',
                left: -30,
              }}
            />
          </>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: windowWidth(16),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
  },
  backButton: {
    fontSize: fontSizes.FONT26,
    color: color.red,
    right: windowWidth(70),
    top: -15,
    width: windowWidth(100),
  },
  headerText: {
    fontSize: fontSizes.FONT26,
    fontWeight: '900',
    marginVertical: windowWidth(20),
  },
  balanceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: windowHeight(20),
    padding: windowWidth(16),
    borderWidth: 0.3,
    borderRadius: 10,
  },
  totalBalanceLabel: {
    fontSize: fontSizes.FONT16,
  },
  totalBalanceValue: {
    fontSize: fontSizes.FONT22,
    fontWeight: '900',
  },
  topupButton: {
    backgroundColor: color.red,
    paddingVertical: windowHeight(8),
    paddingHorizontal: windowWidth(16),
    borderRadius: windowWidth(20),
  },
  topupButtonText: {
    color: color.whiteColor,
    fontWeight: 'bold',
  },
  tabSection: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  tabButton: {
    flex: 1,
    padding: windowHeight(15),
    borderRadius: 20,
    backgroundColor: color.whiteColor,
    alignItems: 'center',
    elevation: 8,
  },
  activeTabButton: {
    backgroundColor: color.red,
  },
  tabButtonText: {
    fontSize: fontSizes.FONT18,
    color: color.blackColor,
  },
  activeTabButtonText: {
    color: color.whiteColor,
  },
  transactionList: {
    marginVertical: windowHeight(20),
    borderRadius: windowWidth(20),
    borderWidth: 0.3,
    padding: windowHeight(20),
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionDescription: {
    fontSize: fontSizes.FONT16,
    color: color.blackColor,
  },
  transactionId: {
    fontSize: fontSizes.FONT16,
    color: color.darkBorder,
  },
  transactionAmount: {
    fontSize: fontSizes.FONT18,
    fontWeight: 'bold',
    color: color.blackColor,
  },
});

export default WalletComponent;
