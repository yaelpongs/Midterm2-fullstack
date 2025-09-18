import AsyncStorage from '@react-native-async-storage/async-storage';
import { PersonalInfo } from '../types/PersonalInfo';

const STORAGE_KEY = 'personalInfoList';

export const loadPersonalInfo = async (): Promise<PersonalInfo[]> => {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export const addPersonalInfo = async (info: PersonalInfo): Promise<PersonalInfo[]> => {
  const list = await loadPersonalInfo();
  let updatedList;
  if (info.id) {
    // Edit mode
    updatedList = list.map(i => (i.id === info.id ? info : i));
  } else {
    // Add mode
    const newInfo = { ...info, id: Date.now().toString() };
    updatedList = [...list, newInfo];
  }
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
  return updatedList;
};

export const deletePersonalInfo = async (id: string): Promise<PersonalInfo[]> => {
  const list = await loadPersonalInfo();
  const updatedList = list.filter(i => i.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
  return updatedList;
};

export const clearPersonalInfo = async (): Promise<void> => {
  await AsyncStorage.removeItem(STORAGE_KEY);
};