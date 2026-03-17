import AsyncStorage from '@react-native-async-storage/async-storage';

export const save = async (key: string, value: any) => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const load = async (key: string) => {
  const d = await AsyncStorage.getItem(key);
  return d ? JSON.parse(d) : null;
};