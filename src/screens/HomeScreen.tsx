import React, { useState, useCallback } from 'react';
import { View, Text, SectionList, StyleSheet, Button, SafeAreaView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { menuItems, calculateAllAverages, getTotalPrice } from '../menuData';
import { MenuItem } from '../types';
import { colors } from '../colors';

const HomeScreen = ({ navigation }: any) => {
  const [sections, setSections] = useState<any[]>([]);
  const [averages, setAverages] = useState<Record<string, number>>({});
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  const refresh = useCallback(() => {
    const grouped = [
      { title: 'Starters', data: menuItems.filter((i: MenuItem) => i.course === 'Starter') },
      { title: 'Mains', data: menuItems.filter((i: MenuItem) => i.course === 'Main') },
      { title: 'Desserts', data: menuItems.filter((i: MenuItem) => i.course === 'Dessert') },
    ];
    setSections(grouped);
    setAverages(calculateAllAverages());
    setTotalItems(menuItems.length);
    setTotalPrice(getTotalPrice());
  }, []);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  const ListHeader = () => (
    <View style={styles.headerContent}>
      <Text style={styles.title}>Menu • {totalItems} dishes</Text>

      <Text style={styles.subtitle}>Average Prices by Course</Text>
      {Object.entries(averages).map(([course, avg]) => (
        <Text key={course} style={styles.avg}>• {course}: R{avg.toFixed(0)}</Text>
      ))}

      <Text style={styles.totalPrice}>Total Menu Price: R{totalPrice}</Text>
    </View>
  );

  const renderItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.card}>
      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.price}>R{item.price}</Text>
      </View>
    </View>
  );

  const renderSectionHeader = ({ section }: any) => {
    const icon = section.title === 'Starters' ? '🥗' :
                 section.title === 'Mains' ? '🍽️' : '🍰';
    return <Text style={styles.sectionHeader}>{icon} {section.title}</Text>;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Fixed Header with Chef Emoji */}
      <View style={styles.topHeader}>
        <Text style={styles.logo}>👨‍🍳 Christoffel</Text>
        <Text style={styles.tagline}>Private Chef • Fresh for you!</Text>
      </View>

      {/* Scrollable Content */}
      <SectionList
        sections={sections}
        ListHeaderComponent={ListHeader}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Bottom Buttons with better spacing */}
      <View style={styles.bottomBar}>
        <View style={styles.buttonWrapper}>
          <Button title="Manage Menu" onPress={() => navigation.navigate('AddMenu')} color={colors.primary} />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="Refresh" onPress={refresh} color="#166534" />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="Guest View" onPress={() => navigation.navigate('Filter')} color={colors.primaryDark} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },

  topHeader: {
    backgroundColor: colors.header,
    padding: 25,
    alignItems: 'center',
    paddingTop: 40,
  },
  logo: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  tagline: { color: '#A3D9B1', fontSize: 15, marginTop: 4 },

  scrollContent: { paddingBottom: 100 },

  headerContent: { paddingHorizontal: 20, paddingVertical: 15 },
  title: { fontSize: 22, fontWeight: 'bold', color: colors.text, marginBottom: 15 },
  subtitle: { fontSize: 18, fontWeight: '600', color: colors.text, marginBottom: 10 },
  avg: { fontSize: 16, color: colors.primaryDark, marginBottom: 6 },
  totalPrice: { fontSize: 18, fontWeight: 'bold', color: colors.primaryDark, marginTop: 15 },

  sectionHeader: {
    backgroundColor: colors.header,
    color: '#fff',
    padding: 12,
    fontSize: 18,
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: colors.card,
    marginHorizontal: 10,
    marginVertical: 6,
    borderRadius: 16,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.border,
  },
  details: { padding: 15 },
  name: { fontSize: 18, fontWeight: 'bold', color: colors.text },
  description: { color: colors.textLight, marginVertical: 8, fontSize: 14 },
  price: { fontSize: 18, color: colors.primaryDark, fontWeight: 'bold' },

  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    elevation: 10,
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 6,
  },
});

export default HomeScreen;