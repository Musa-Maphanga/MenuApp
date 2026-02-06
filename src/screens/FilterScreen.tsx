import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { menuItems } from '../menuData';
import { MenuItem } from '../types';
import { colors } from '../colors';

const FilterScreen = () => {
  const [filtered, setFiltered] = useState<MenuItem[]>([]);

  useFocusEffect(
    useCallback(() => {
      setFiltered([...menuItems]);
    }, [])
  );

  const filter = (course: MenuItem['course'] | null) => {
    setFiltered(course ? menuItems.filter(i => i.course === course) : [...menuItems]);
  };

  const renderItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.desc}>{item.description}</Text>
      <Text style={styles.price}>R{item.price} • {item.course}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Filter by Course</Text>
      <View style={styles.filterRow}>
        <TouchableOpacity style={styles.filterBtn} onPress={() => filter(null)}><Text style={styles.filterText}>All</Text></TouchableOpacity>
        <TouchableOpacity style={styles.filterBtn} onPress={() => filter('Starter')}><Text style={styles.filterText}>Starter</Text></TouchableOpacity>
        <TouchableOpacity style={styles.filterBtn} onPress={() => filter('Main')}><Text style={styles.filterText}>Main</Text></TouchableOpacity>
        <TouchableOpacity style={styles.filterBtn} onPress={() => filter('Dessert')}><Text style={styles.filterText}>Dessert</Text></TouchableOpacity>
      </View>

      <FlatList data={filtered} renderItem={renderItem} keyExtractor={i => i.id.toString()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: colors.background },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: colors.text },
  filterRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 },
  filterBtn: { padding: 12, backgroundColor: '#E0F2E9', borderRadius: 8, minWidth: 70, alignItems: 'center' },
  filterText: { color: colors.text },
  card: { backgroundColor: colors.card, padding: 15, marginBottom: 10, borderRadius: 12, borderWidth: 1, borderColor: colors.border },
  name: { fontSize: 18, fontWeight: 'bold', color: colors.text },
  desc: { color: colors.textLight, marginVertical: 6 },
  price: { fontSize: 16, color: colors.primaryDark, fontWeight: '600' },
});

export default FilterScreen;