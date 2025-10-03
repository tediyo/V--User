import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './styles'
import { LocationFill } from '../../../../utils/icons/index'
import { useValues } from '../../../../../App'
import color from '../../../../themes/appColors'

const Address = () => {
    const { textColorStyle, textRTLStyle, viewRTLStyle, t } = useValues();
    return (
        <View style={[styles.addressView, { flexDirection: viewRTLStyle }]}>
            <View style={{ flexDirection: viewRTLStyle }}>
                <View style={{ marginVertical: 8, }}>
                    <LocationFill />
                </View>
                <View style={styles.addressDetail}>
                    <Text style={[styles.city, { color: textColorStyle, textAlign: textRTLStyle }]}>{t('driverDetails.toronto')}</Text>
                    <View style={{ flexDirection: viewRTLStyle }}>
                        <Text style={{ color: color.regularText, textAlign: textRTLStyle }}>4:36pm</Text>
                        <Text style={{ color: color.regularText, textAlign: textRTLStyle }}> {t('driverDetails.dropOff')}</Text>
                    </View>
                </View>
            </View>
            <TouchableOpacity style={styles.changeView}>
                <Text style={styles.change}>{t('auth.change')}</Text>
            </TouchableOpacity>
        </View>
    )
}

export default Address