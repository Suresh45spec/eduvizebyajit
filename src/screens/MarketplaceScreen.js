import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import MaterialCard from '../components/MaterialCard';

// Dummy data for study materials
const dummyMaterials = [
  { id: 1, title: 'Data Structures Notes', price: 100, category: 'Notes' },
  { id: 2, title: 'Operating System Book', price: 250, category: 'Books' },
  { id: 3, title: 'DBMS Previous Year Questions', price: 80, category: 'PYQ' },
];

export default function MarketplaceScreen({ navigation }) {
  const [materials] = useState(dummyMaterials);

  const handleViewMaterial = (item) => {
    navigation.navigate('MaterialDetail', { item });
  };

  const renderMaterialCard = ({ item }) => (
    <MaterialCard item={item} onPress={handleViewMaterial} />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Marketplace</Text>
        <Text style={styles.headerSubtitle}>
          {materials.length} study materials available
        </Text>
      </View>

      <FlatList
        data={materials}
        renderItem={renderMaterialCard}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  listContent: {
    padding: 16,
    paddingTop: 16,
  },
});
