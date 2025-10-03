import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    interpolate,
} from 'react-native-reanimated';
import color from '../themes/appColors';
import Button from './button';

import { useNavigation } from '@react-navigation/native';
import { getData } from '../utils/asyncStorage';
const DynamicIsland = (data) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const animationProgress = useSharedValue(0);

    const [rideDetail, setRideDetail] = useState()

    const [startTIme, setSTartTime] = useState();



    const [timeDifference, setTimeDifference] = useState('00:00:00');
    // const startTime = "2024-11-15T11:24:17"; // Example start time
    useEffect(() => {
        const calculateTimeDifference = () => {
            const start = new Date(startTIme);

            const setData = async () => {
                const tripData = await getData('rideDetail')
                if (tripData) {
                    setRideDetail(JSON.parse(tripData))
                }
            }
            setData()

            const now = new Date();

            // Get the difference in milliseconds
            const diffInMs = now - start;

            // Calculate hours, minutes, and seconds
            const hours = Math.floor(diffInMs / (1000 * 60 * 60));
            const minutes = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diffInMs % (1000 * 60)) / 1000);

            // Format the time as HH:mm:ss
            const formattedTime = `${hours.toString().padStart(2, '0')}:${minutes
                .toString()
                .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

            setTimeDifference(formattedTime);
        };

        // Update the time difference every second
        const intervalId = setInterval(calculateTimeDifference, 1000);

        // Clear the interval when the component unmounts
        return () => clearInterval(intervalId);
    }, [rideDetail, Date.now()]);































    useEffect(() => {
        const setData = async () => {
            const startTime = await getData('startTime')
            setSTartTime(startTime)
        }
        setData()
    }, [])
    const handleToggle = () => {
        setIsExpanded((prev) => !prev);
        animationProgress.value = withTiming(isExpanded ? 0 : 1, { duration: 300 });
    };

    // Animated styles for the container
    const containerStyle = useAnimatedStyle(() => ({
        width: interpolate(animationProgress.value, [0, 1], [120, 350]),
        height: interpolate(animationProgress.value, [0, 1], [40, 150]),
        borderRadius: interpolate(animationProgress.value, [0, 1], [25, 15]),
    }));

    // Animated styles for text opacity
    const textStyle = useAnimatedStyle(() => ({
        opacity: interpolate(animationProgress.value, [0, 1], [0, 1]),
    }));

    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={handleToggle}>
                <Animated.View style={[styles.dynamicIsland, containerStyle]}>
                    {!isExpanded &&
                        <Text style={styles.headerText}>Active Trip</Text>}
                    {isExpanded &&
                        <Animated.View style={[styles.expandedContent, textStyle]}>

                            <View style={{ flexDirection: 'row' }}>
                                <Text style={{ fontWeight: 700, color: 'white', fontSize: 16 }}>From: </Text>
                                <Text numberOfLines={1} ellipsizeMode="tail"  style={styles.contentText}>{`${rideDetail?.location?.pickupLocationNode?.description}`}</Text>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <Text style={{ fontWeight: 700, color: 'white', fontSize: 16 }}>To: </Text>
                                <Text numberOfLines={1} ellipsizeMode="tail"  style={styles.contentText}>{`${rideDetail?.location?.dropOffLocation?.description}`}</Text>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <Text style={{ fontWeight: 700, color: 'white', fontSize: 16 }}>Time: </Text>
                                {/* <Text style={styles.contentText}>{`${rideDetail?.start_time?.split('.')[0].replace('T', ' at ')}`}</Text> */}
                                <Text style={styles.contentText}>{timeDifference}</Text>

                            </View>

                            <Button fontSize={16} height={26} width={100} backgroundColor={color.darkGrey} textColor={color.blackColor} title='Go to trip' onPress={() => {
                                navigation.navigate('RideActive', {
                                    rideDetail: rideDetail
                                });
                                handleToggle()
                            }
                            } />
                        </Animated.View>}
                </Animated.View>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        // justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: '#F5F5F5',
        zIndex: 1,
        top: 40
    },
    dynamicIsland: {
        backgroundColor: color.red,
        justifyContent: 'center',
        alignItems: 'center',
        // padding: 10,
    },
    headerText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    expandedContent: {
        marginTop: 5,
    },
    contentText: {
        color: '#FFF',
        fontSize: 14,
        width:'80%'
    },
});

export default DynamicIsland;
