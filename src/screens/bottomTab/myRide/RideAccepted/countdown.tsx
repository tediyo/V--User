import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CountdownTimer = ({ initialMinutes }) => {
  const [secondsRemaining, setSecondsRemaining] = useState(initialMinutes); // Convert minutes to seconds

  useEffect(() => {
    if (secondsRemaining <= 0) return;

    const intervalId = setInterval(() => {
      setSecondsRemaining((prevSeconds) => prevSeconds - 1);
    }, 1000);

    return () => clearInterval(intervalId); // Clean up interval on component unmount
  }, [secondsRemaining]);

  // Convert seconds into HH:mm:ss format
  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
    const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.timerText}>{formatTime(secondsRemaining)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    justifyContent: 'center',
    // alignItems: 'center',
    color:'black',
    verticalAlign:'bottom',
    paddingHorizontal:5
  },
  timerText: {
    fontSize: 12,
    color:'black'

  },
});

export default CountdownTimer;
