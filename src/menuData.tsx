import AsyncStorage from '@react-native-async-storage/async-storage';
import { MenuItem } from './types';

const STORAGE_KEY = '@christoffel_menu';

export let menuItems: MenuItem[] = [];

export const loadMenu = async () => {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored) menuItems = JSON.parse(stored);
    else {
      menuItems = [];
      await saveMenu();
    }
  } catch {
    menuItems = [];
  }
};

const saveMenu = async () => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(menuItems));
  } catch (e) {
    console.error('Save failed', e);
  }
};

export const addItem = async (item: Omit<MenuItem, 'id'>) => {
  const newItem: MenuItem = { ...item, id: Date.now() };
  menuItems.push(newItem);
  await saveMenu();
};

export const removeItem = async (id: number) => {
  const index = menuItems.findIndex(item => item.id === id);
  if (index !== -1) {
    menuItems.splice(index, 1);
    await saveMenu();
  }
};

export function calculateAverageByCourse(course: MenuItem['course']): number {
  let sum = 0;
  let count = 0;
  for (let i = 0; i < menuItems.length; i++) {
    if (menuItems[i].course === course) {
      sum += menuItems[i].price;
      count++;
    }
  }
  return count > 0 ? sum / count : 0;
}

export function calculateAllAverages() {
  const courses: MenuItem['course'][] = ['Starter', 'Main', 'Dessert'];
  const averages: Record<string, number> = {};
  for (const idx in courses) {
    const course = courses[idx];
    averages[course] = calculateAverageByCourse(course);
  }
  return averages;
}

export function getTotalPrice(): number {
  let total = 0;
  for (let i = 0; i < menuItems.length; i++) {
    total += menuItems[i].price;
  }
  return total;
}