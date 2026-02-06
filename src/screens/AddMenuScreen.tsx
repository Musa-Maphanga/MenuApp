import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Button, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { MenuItem } from '../types';
import { menuItems, addItem, removeItem } from '../menuData';
import { colors } from '../colors';

const AddMenuScreen = ({ navigation }: any) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [course, setCourse] = useState<MenuItem['course']>('Starter');
  const [menu, setMenu] = useState<MenuItem[]>([]);

  useFocusEffect(useCallback(() => setMenu([...menuItems]), []));

  const handleAdd = async () => {
    if (!name || !description || !price) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    await addItem({
      name,
      description,
      course,
      price: parseFloat(price),
      imageUrl: 'https://picsum.photos/id/431/600/400'
    });
    setName(''); setDescription(''); setPrice('');
    setMenu([...menuItems]);
    navigation.goBack();
  };

  const renderItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.itemRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDesc}>{item.description}</Text>
        <Text style={styles.itemPrice}>R{item.price} • {item.course}</Text>
      </View>
      <TouchableOpacity onPress={async () => {
        await removeItem(item.id);
        setMenu([...menuItems]);
        navigation.goBack();
      }}>
        <Text style={styles.delete}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Dish Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="e.g. Beef Wellington" />

      <Text style={styles.label}>Description</Text>
      <TextInput style={[styles.input, { height: 80 }]} value={description} onChangeText={setDescription} multiline placeholder="Short description of the dish" />

      <Text style={styles.label}>Course</Text>
      <View style={styles.courseRow}>
        {(['Starter', 'Main', 'Dessert'] as const).map(c => (
          <TouchableOpacity
            key={c}
            style={[styles.courseBtn, course === c && { backgroundColor: colors.primary }]}
            onPress={() => setCourse(c)}
          >
            <Text style={course === c ? { color: '#fff' } : { color: colors.text }}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Price (R)</Text>
      <TextInput style={styles.input} value={price} onChangeText={setPrice} keyboardType="numeric" placeholder="150" />

      <Button title="Add Dish to Menu" onPress={handleAdd} color={colors.primary} />

      <Text style={styles.currentTitle}>Current Menu Items</Text>
      <FlatList data={menu} renderItem={renderItem} keyExtractor={i => i.id.toString()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: colors.background },
  label: { fontWeight: 'bold', marginTop: 15, marginBottom: 5, color: colors.text },
  input: { borderWidth: 1, borderColor: colors.border, padding: 12, borderRadius: 8, fontSize: 16, backgroundColor: '#fff' },
  courseRow: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 10 },
  courseBtn: { paddingVertical: 10, paddingHorizontal: 20, backgroundColor: '#E0F2E9', borderRadius: 8 },
  currentTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 30, marginBottom: 10, color: colors.text },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderBottomColor: colors.border },
  itemName: { fontWeight: 'bold', fontSize: 16, color: colors.text },
  itemDesc: { color: colors.textLight, fontSize: 13 },
  itemPrice: { fontSize: 14, color: colors.primaryDark },
  delete: { color: '#e74c3c', fontWeight: 'bold' },
});

export default AddMenuScreen;