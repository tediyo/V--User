import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import {Calendar} from 'react-native-calendars';
import {RightArrows, LeftArrow, Close} from '../../utils/icons';
import styles from './styles';
import {months, years} from './data';
import images from '../../utils/images';
import color from '../../themes/appColors';
import {useValues} from '../../../App';
import {windowWidth} from '../../themes/appConstant';

interface DateObject {
  day: number;
  month: number;
  year: number;
  timestamp: number;
  dateString: string;
}

const DateTimeSchedule = ({onPress}) => {
  const [selecte, setSelecte] = useState('');
  const [openMonth, setOpenMonth] = useState(false);
  const [openYear, setOpenYear] = useState(false);
  const [periods, setPeriods] = useState(['AM', 'PM']);
  const [day, setday] = useState('1');
  const [datee, setDate] = useState('');
  const {t} = useValues();
  const today = new Date();
  const [selectedDay, setSelectedDay] = useState(today.getDate().toString());
  const [selectedMonth, setSelectedMonth] = useState(
    months[today.getMonth()].value,
  );
  const [selectedYear, setSelectedYear] = useState(
    today.getFullYear().toString(),
  );
  const [dateString, setDateString] = useState('');
  const [hour, setHour] = useState(today.getHours() % 12 || 12);
  const [time, setTime] = useState(
    today.getMinutes().toString().padStart(2, '0'),
  );
  const [selectedPeriodIndex, setSelectedPeriodIndex] = useState(
    today.getHours() >= 12 ? 1 : 0,
  );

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
  const {isDark} = useValues();
  const handleIncrease = () => {
    let newTime = parseInt(time, 10) + 1;
    if (newTime <= 60) {
      setTime(newTime.toString().padStart(2, '0'));
    }
  };

  // const [hour, setHour] = useState('00');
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
  // useEffect(() => {
  //   const monthObject = months.find(month => month.value === selectedMonth);
  //   if (monthObject) {
  //     setDateString(
  //       `${selectedYear}-${monthObject.no}-${selectedDay.padStart(2, '0')}`,
  //     );
  //   }
  // }, [selectedMonth, selectedYear, selectedDay]);

  useEffect(() => {
    const monthObject = months.find(month => month.value === selectedMonth);
    if (monthObject) {
      setDateString(
        `${selectedYear}-${monthObject.no}-${selectedDay.padStart(2, '0')}`,
      );
      setSelecte(
        `${selectedDay} ${selectedMonth} ${selectedYear}, ${hour}:${time} ${periods[selectedPeriodIndex]}`,
      );
    }
  }, [
    selectedMonth,
    selectedYear,
    selectedDay,
    hour,
    time,
    selectedPeriodIndex,
  ]);

  // const onDayPress = day => {
  //   setSelectedDay(day.day);
  //   setDateString(day.dateString);
  // };
  const onDayPress = day => {
    setSelectedDay(day.day.toString()); // Ensure day is a string
    setDateString(day.dateString); // Set the dateString correctly
  };

  useEffect(() => {
    const selectedMonthObject = months.find(
      month => month.value === selectedMonth,
    );
    if (selectedMonthObject) {
      setDate(`${selectedYear}-${selectedMonthObject.no}-01`);
    }
  }, [selectedMonth, selectedYear]);

  const handleSetPress = () => {
    const selectedDateTime = new Date(
      `${selectedYear}-${selectedMonth}-${selectedDay} ${hour}:${time} ${periods[selectedPeriodIndex]}`,
    );
    const now = new Date();

    // If selected time is in the past, set to current time
    if (selectedDateTime < now) {
      setSelectedDay(now.getDate().toString());
      setSelectedMonth(months[now.getMonth()].value);
      setSelectedYear(now.getFullYear().toString());
      setHour(now.getHours() % 12 || 12);
      setTime(now.getMinutes().toString().padStart(2, '0'));
      setSelectedPeriodIndex(now.getHours() >= 12 ? 1 : 0);
    } else {
      onPress(selecte);
    }
  };

  return (
    <View>
      <TouchableOpacity style={styles.closeBtn} onPress={onPress}>
        <Close />
      </TouchableOpacity>
      <View style={styles.subContainer}>
        <Text
          style={[
            styles.title,
            {color: isDark ? color.whiteColor : color.darkBorder},
          ]}>
          {t('outStation.titleDate')}
        </Text>
        <Text style={styles.selectDate}>
          {selectedDay} {selectedMonth} {selectedYear}, {hour}:{time}{' '}
          {periods[selectedPeriodIndex]}
        </Text>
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
            containerStyle={[
              styles.dropdownContainer,
              {
                backgroundColor: isDark ? color.darkPrimary : color.whiteColor,
                zIndex: 20,
              },
            ]}
            onChangeItem={(item: {value: any}) => console.log(item.value)}
            style={[
              styles.dropdown,
              {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
            ]}
            listItemLabelStyle={[
              {color: isDark ? color.whiteColor : color.blackColor},
            ]}
            dropDownContainerStyle={[
              {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
            ]}
            textStyle={[
              styles.dropDownText,
              {color: isDark ? color.whiteColor : color.blackColor},
            ]}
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
            containerStyle={styles.dropdownContainer}
            onChangeItem={(item: {value: React.SetStateAction<string>}) =>
              setSelectedYear(item.value)
            }
            style={[
              styles.dropdown,
              {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
            ]}
            dropDownContainerStyle={[
              {backgroundColor: isDark ? color.darkPrimary : color.whiteColor},
            ]}
            listItemLabelStyle={[
              {color: isDark ? color.whiteColor : color.blackColor},
            ]}
            textStyle={[
              styles.dropDownText,
              {color: isDark ? color.whiteColor : color.blackColor},
            ]}
            zIndex={2}
          />
        </View>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 10,
          width: '90%',
          marginHorizontal: 15,
        }}>
        <Image source={images.line2} style={{height: 20, width: 10}} />
        <Image source={images.line2} style={{height: 20, width: 10}} />
      </View>
      <Calendar
        initialDate={datee}
        minDate={Date()}
        disableAllTouchEventsForDisabledDays={true}
        key={datee + ''}
        style={{
          borderWidth: 1,
          borderColor: color.border,
          paddingBottom: 10,
          borderRadius: 5,
        }}
        markedDates={{
          [dateString]: {
            selected: true,
            disableTouchEvent: true,
            customStyles: {
              container: {
                backgroundColor: color.buttonBg,
                borderRadius: 5,
              },
            },
          },
        }}
        // markedDates={{
        //   [selecte]: {
        //     selected: true,
        //     disableTouchEvent: true,
        //     customStyles: {
        //       container: {
        //         backgroundColor: color.buttonBg,
        //         borderRadius: 5,
        //       },
        //     },
        //   },
        // }}
        hideExtraDays={false}
        theme={{
          backgroundColor: isDark ? color.darkPrimary : color.whiteColor,
          calendarBackground: isDark ? color.darkPrimary : color.whiteColor,
          textSectionTitleColor: isDark ? color.whiteColor : color.blackColor,
          selectedDayBackgroundColor: color.red,
          selectedDayTextColor: color.whiteColor,
          todayTextColor: isDark ? color.whiteColor : color.blackColor,
          dayTextColor: isDark ? color.whiteColor : color.blackColor,
          todayBackgroundColor: color.whiteColor,
          arrowColor: color.blackColor,
          dotColor: color.buttonBg,
        }}
        current={datee}
        onDayPress={onDayPress}
        renderArrow={() => null}
        // onDayPress={day => {
        //   setday(day.day);
        //   setSelecte(day.dateString);
        // }}

        markingType={'custom'}
        dayComponent={({
          date,
          state,
          marking,
          onPress,
        }: {
          date: DateObject;
          state: 'selected' | 'disabled' | 'today' | string;
          marking: {selected?: boolean} | undefined;
          onPress: (date: DateObject) => void;
        }) => {
          let backgroundColor = '#F5F5F5';
          let textColor = '#000';

          if (state === 'disabled') {
            backgroundColor = '#fff';
            textColor = '#8F8F8F';
          } else if (marking && marking.selected) {
            backgroundColor = '#0C4941';
            textColor = '#fff';
          }

          return (
            <TouchableOpacity
              onPress={() => onPress(date)}
              style={[styles.dateView, {backgroundColor}]}>
              <Text style={[styles.dateText, {color: textColor}]}>
                {date.day}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
      <View style={styles.timeContainer}>
        <View style={[styles.arrowView, {marginLeft: windowWidth(10)}]}>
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
        <View style={[styles.arrowView, {marginRight: windowWidth(10)}]}>
          <TouchableOpacity onPress={handleLeftArrowClick}>
            <LeftArrow />
          </TouchableOpacity>
          <Text style={styles.day}>{periods[selectedPeriodIndex]}</Text>
          <TouchableOpacity onPress={handleRightArrowClick}>
            <RightArrows />
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity style={styles.saveButton} onPress={handleSetPress}>
        <Text style={styles.saveButtonText}>Set</Text>
      </TouchableOpacity>
    </View>
  );
};
export default DateTimeSchedule;
