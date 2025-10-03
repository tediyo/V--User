import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from '../../styles'
import { useValues } from '../../../../../App'
import Images from '../../../../utils/images'
import { Call, Message, Star } from '../../../../utils/icons/index'
import { useNavigation } from '@react-navigation/native';
import { DriverDataProps } from './type'
import { StarFill } from '../../../../utils/icons/index'
import color from '../../../../themes/appColors'
import { windowHeight, windowWidth } from '../../../../themes/appConstant'

const index:React.FC<DriverDataProps> = ({driverDetail}) => {
    const { bgFullStyle, viewRTLStyle, textColorStyle, textRTLStyle, t } = useValues();
    const navigation = useNavigation();

    // const gotoChat = () => {
    //     navigation.navigate('ChatScreen')
    // }

    return (
        <View style={[styles.card1, ]}>
            <View style={[styles.subCard1, { flexDirection: viewRTLStyle }]}>
                <View style={{ flexDirection:'row' ,justifyContent:'flex-start', alignItems:'center',gap:windowWidth(21) }} >
                    <Image source={Images.profileUser} style={styles.driverImage} />
                    <View style={styles.details} >
                        <Text style={[styles.name, { color: color.blackColor }]}>{driverDetail.driverName}</Text>
                        <View style={{ flexDirection: viewRTLStyle ,alignItems:'center',gap:windowWidth(2)}} >
                            <View>
                                <Image source={Images.ratingStar} style={{width:windowWidth(21),height:windowHeight(21)}}/> 
                            </View>
                            <Text style={[styles.rating, { color: color.lightGreyText }]}>{driverDetail.driverRating}</Text>
                            <Text style={styles.totalReview}>{` (${driverDetail.totalRatings})`}</Text>
                        </View>
                    </View>
                </View>
                {/* <View style={{ flexDirection: viewRTLStyle, }}>
                    <TouchableOpacity style={styles.message} onPress={gotoChat}>
                        <Message />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.call} >
                        <Call />
                    </TouchableOpacity>
                </View> */}
            </View>
            {/* <Text style={[styles.number, { color: textColorStyle, textAlign: textRTLStyle }]}>CLMV069</Text>
            <View style={[styles.taxiDetail, { flexDirection: viewRTLStyle }]}>
                <Text style={[styles.taxiType, { color: textColorStyle }]}>{t('myRide.texiDetail')}</Text>
                <View style={{ flexDirection: viewRTLStyle }}>
                    <Text style={[styles.share, { color: textColorStyle }]}>{t('payment.shareTrip')}</Text>
                </View>
            </View> */}
        </View>
    )
}

export default index