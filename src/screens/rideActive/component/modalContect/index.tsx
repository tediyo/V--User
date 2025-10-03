import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from '../../styles'
import { Police, SafetyCall, LocationGreen, Close } from '../../../../utils/icons/index'
import { useValues } from '../../../../../App'

const ModalContect = ({ onpress }) => {
    const { linearColorStyle, textColorStyle, viewRTLStyle, bgContainer, t } = useValues();
    return (
        <View style={styles.modalBg} >
            <View style={[styles.modalBgMain, { backgroundColor: linearColorStyle }]}>
                <TouchableOpacity style={styles.close} onPress={onpress}>
                    <Close />
                </TouchableOpacity>
                <Text style={[styles.title, { color: textColorStyle }]}>{t('driverDetails.keepYourselfSafe')}</Text>
                <View style={{ flexDirection: viewRTLStyle }}>
                    <TouchableOpacity style={[styles.box, { backgroundColor: bgContainer }]}>
                        <Police />
                        <Text style={[styles.callReason, { color: textColorStyle }]}>{t('driverDetails.callThePolice')}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.box, { backgroundColor: bgContainer }]}>
                        <SafetyCall />
                        <Text style={[styles.callReason, { color: textColorStyle }]}>{t('driverDetails.callSafetySupport')}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.box, { backgroundColor: bgContainer }]}>
                        <LocationGreen />
                        <Text style={[styles.callReason, { color: textColorStyle }]}>{t('driverDetails.callSafetySupport')}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default ModalContect