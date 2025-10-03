import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import { Calendar } from 'react-native-calendars';
import { RightArrows, LeftArrow, Close, Back } from '../../../utils/icons/index';
import styles from './styles';
import { months, years } from '../../dateTimeSchedule/data';
import images from '../../../utils/images/index';
import color from '../../../themes/appColors';
import { useValues } from '../../../../App';
import { windowWidth } from '../../../themes/appConstant';
import Button from '../../../commonComponent/button/index';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';

type headingProp = NativeStackNavigationProp<RootStackParamList>;


const Calander = ({ onPress }) => {
    const [selecte, setSelecte] = useState('');
    const [selectedMonth, setSelectedMonth] = useState('Jan');
    const [selectedYear, setSelectedYear] = useState('2024');
    const [openMonth, setOpenMonth] = useState(false);
    const [openYear, setOpenYear] = useState(false);
    const [periods, setPeriods] = useState(['AM', 'PM']);
    const [selectedPeriodIndex, setSelectedPeriodIndex] = useState(0);
    const [day, setday] = useState('1');
    const [datee, setDate] = useState('');
    const [time, setTime] = useState('00');
    const { t } = useValues();
    const { goBack } = useNavigation<headingProp>();


    const handleLeftArrowClick = () => {
        setSelectedPeriodIndex(0);
    };
    const handleRightArrowClick = () => {
        setSelectedPeriodIndex(1);
    };


    const handleDecrease = () => {
        let newTime = parseInt(time, 10) - 1;
        if (newTime >= 0) {
            setTime(newTime.toString().padStart(2, '0'));
        }
    };

    const handleIncrease = () => {
        let newTime = parseInt(time, 10) + 1;
        if (newTime <= 60) {
            setTime(newTime.toString().padStart(2, '0'));
        }
    };

    const [hour, setHour] = useState('00');
    const handleDecreaseHour = () => {
        let newHour = parseInt(hour, 10) - 1;
        if (newHour >= 0) {
            setHour(newHour.toString().padStart(2, '0'));
        }
    };

    const handleIncreaseHour = () => {
        let newHour = parseInt(hour, 10) + 1;
        if (newHour <= 12) {
            setHour(newHour.toString().padStart(2, '0'));
        }
    };

    useEffect(() => {
        const selectedMonthObject = months.find(month => month.value === selectedMonth);
        if (selectedMonthObject) {

            setDate(`${selectedYear}-${selectedMonthObject.no}-01`);
        }
    }, [selectedMonth, selectedYear]);

    return (
        <ScrollView >
            <TouchableOpacity style={styles.backBtn} onPress={goBack}>
                <Back />
            </TouchableOpacity>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Date Time Schedule</Text>
            </View>
            <View style={styles.banner}>
                <Text style={styles.bannerTitle}>What time would you want to be </Text>
                <Text style={styles.bannerTitle}>picked up?</Text>
            </View>
            <View style={styles.lineContainer}>
                <Image source={images.line2} style={styles.line2} />
                <Image source={images.line2} style={styles.line2} />
            </View>
            <View style={styles.dateView1}>
                <View style={styles.subContainer}>
                    <Text style={styles.selectDate}>{day} {selectedMonth} {selectedYear}, {hour}:{time} {periods[selectedPeriodIndex]}</Text>
                </View>
            </View>

            <View style={styles.dropdownRow}>
                <View style={styles.dropdownWrapper}>
                    <DropDownPicker
                        open={openMonth}
                        value={selectedMonth}
                        items={months}
                        defaultValue={selectedMonth}
                        setOpen={setOpenMonth}
                        setValue={setSelectedMonth}
                        containerStyle={styles.dropdownContainer}
                        // onChangeItem={(item: { value: any; }) => //console.log(item.value)}
                        style={styles.dropdown}
                        textStyle={styles.dropDownText}
                        zIndex={2}
                    />
                </View>
                <View style={styles.dropdownWrapper}>
                    <DropDownPicker
                        open={openYear}
                        value={selectedYear}
                        items={years}
                        defaultValue={selectedYear}
                        setOpen={setOpenYear}
                        setValue={setSelectedYear}
                        containerStyle={styles.dropdownContainer2}
                        onChangeItem={(item: { value: React.SetStateAction<string>; }) => setSelectedYear(item.value)}
                        style={styles.dropdown}
                        textStyle={styles.dropDownText}
                        zIndex={2}
                    />
                </View>
            </View>

            <View style={styles.calView}>
                <Calendar
                    key={datee + ""}
                    style={{
                        borderWidth: 1,
                        borderColor: color.border,
                        paddingBottom: 10,
                        borderRadius: 5,
                    }}
                    markedDates={{

                        [selecte]: {
                            selected: true,
                            disableTouchEvent: true,
                            customStyles: {
                                container: {
                                    backgroundColor: color.buttonBg,
                                    borderRadius: 5
                                }
                            }
                        }
                    }}
                    hideExtraDays={false}
                    theme={{
                        backgroundColor: color.whiteColor,
                        calendarBackground: color.whiteColor,
                        textSectionTitleColor: '#b6c1cd',
                        selectedDayBackgroundColor: '#00adf5',
                        selectedDayTextColor: color.whiteColor,
                        todayTextColor: '#2d4150',
                        dayTextColor: '#2d4150',
                        todayBackgroundColor: color.whiteColor,
                        arrowColor: color.blackColor,
                        dotColor: color.buttonBg,

                    }}

                    current={datee}
                    onDayPress={day => {
                        setday(day.day)
                        setSelecte(day.dateString);
                    }}
                    markingType={'custom'}

                    dayComponent={({ date, state, marking, onPress }) => {
                        let parent = [];
                        let backgroundColor = '#F5F5F5';
                        let color = '#000';
                        if (state === 'disabled') {
                            backgroundColor = '#fff';
                            color = '#8F8F8F'

                        } else if (marking && marking.selected) {
                            backgroundColor = '#199675';
                            color = '#fff'
                        }

                        parent.push(
                            <TouchableOpacity
                                onPress={() => onPress(date)}
                                style={[styles.dateView, { backgroundColor }]}
                            >
                                <Text style={[styles.dateText, { color }]}>{date.day}</Text>
                            </TouchableOpacity>
                        );
                        return parent;
                    }}
                />
            </View>

            <View style={styles.timeContainer}>
                <View style={[styles.arrowView, { marginLeft: windowWidth(10), }]}>
                    <TouchableOpacity onPress={handleDecreaseHour}>
                        <LeftArrow />
                    </TouchableOpacity>
                    <Text style={styles.time}>{hour}</Text>
                    <TouchableOpacity onPress={handleIncreaseHour}>
                        <RightArrows />
                    </TouchableOpacity>
                </View>
                <View style={styles.line} />
                <View style={styles.arrowView}>
                    <TouchableOpacity onPress={handleDecrease}>
                        <LeftArrow />
                    </TouchableOpacity>
                    <Text style={styles.time}>{time}</Text>
                    <TouchableOpacity onPress={handleIncrease}>
                        <RightArrows />
                    </TouchableOpacity>
                </View>
                <View style={styles.line} />
                <View style={[styles.arrowView, { marginRight: windowWidth(10) }]}>
                    <TouchableOpacity onPress={handleLeftArrowClick}>
                        <LeftArrow />
                    </TouchableOpacity>
                    <Text style={styles.day}>{periods[selectedPeriodIndex]}</Text>
                    <TouchableOpacity onPress={handleRightArrowClick}>
                        <RightArrows />
                    </TouchableOpacity>
                </View>
            </View>
            <View style={styles.btnView}>
                <Button title='Update' />
            </View>
        </ScrollView>
    );
};
export default Calander;