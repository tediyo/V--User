import AsyncStorage from '@react-native-async-storage/async-storage';

export const storeData = async (key: string, value: any) => {
  try {
    await AsyncStorage.setItem(key, value);
    //console.log('Data stored successfully');
  } catch (e) {
    console.error('Failed to store data', e);
  }
};

export const getData = async (key: string) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value !== null) {
      // //console.log('Retrieved data:', value);
      return value;
    }
  } catch (e) {
    console.error('Failed to retrieve data', e);
  }
};

export const removeData = async (key: any) => {
  try {
    await AsyncStorage.removeItem(key);
    //console.log('Data removed successfully');
  } catch (e) {
    console.error('Failed to remove data', e);
  }
};

export const clearAll = async () => {
  try {
    await AsyncStorage.clear();
    //console.log('All data cleared');
  } catch (e) {
    console.error('Failed to clear data', e);
  }
};
