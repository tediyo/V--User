import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from '../../styles'
import { useValues } from '../../../../../App'

const index = ({ handlePress }) => {
    const { viewRTLStyle, textColorStyle, currPrice, currSymbol, t } = useValues();
    return (
        <View style={[styles.topView, { flexDirection: viewRTLStyle }]}>
            <View style={[styles.fareView,]}>
                <Text style={[styles.total, { color: textColorStyle }]}>{t('payment.totalFare')}</Text>
                <Text style={styles.amount}> {currSymbol}{currPrice * 100}</Text>
            </View>

            <TouchableOpacity style={styles.btnRetry} onPress={handlePress}>
                <Text style={styles.retry}>{t('payment.retry')}</Text>
            </TouchableOpacity>
        </View>
    )
}

export default index