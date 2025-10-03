import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { Police, SafetyCall, LocationGreen, Close } from '../../../../utils/icons/index';
import { useValues } from '../../../../../App';
import { fontSizes, windowHeight, windowWidth ,fonts} from "../../../../themes/appConstant";

const CallModal = ({ onpress }) => {
    const { linearColorStyle, textColorStyle, viewRTLStyle, bgContainer, t } = useValues();

    return (
        <View style={styles.modalOverlay}>
            <View style={[styles.modalContainer, { backgroundColor: linearColorStyle }]}>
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
                        <Text style={[styles.callReason, { color: textColorStyle }]}>{t('driverDetails.callLocationSupport')}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Overlay with semi-transparent background
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000, // Ensure the modal is above other elements
    },
    modalContainer: {
        width: '90%',
        borderRadius: 10,
        padding: 20,
        alignItems: 'center',
        elevation: 5, // Optional: for Android shadow
    },
    close: {
        position: 'absolute',
        top: 10,
        right: 10,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    box: {
        height: windowHeight(85),
        width: windowWidth(95),
        marginHorizontal: windowWidth(8),
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    callReason: {
        textAlign: 'center',
        marginTop: windowHeight(12),
        fontSize: 12,
        //fontFamily: fonts.regular
    },
});

export default CallModal;
