import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

// Dummy data
const userData = {
  name: 'John Doe',
  email: 'john.doe@example.com',
};

const myUploads = [
  {
    id: 1,
    title: 'Advanced Calculus Notes',
    price: 24.99,
    status: 'Active',
  },
  {
    id: 2,
    title: 'Chemistry Lab Manual',
    price: 19.99,
    status: 'Active',
  },
  {
    id: 3,
    title: 'Physics Formula Sheet',
    price: 14.99,
    status: 'Sold',
  },
];

const purchaseHistory = [
  {
    id: 1,
    title: 'Complete Mathematics Guide',
    price: 29.99,
    date: '2024-01-15',
  },
  {
    id: 2,
    title: 'Physics Notes - Class 12',
    price: 19.99,
    date: '2024-01-10',
  },
  {
    id: 3,
    title: 'JEE Main Previous Year Papers',
    price: 39.99,
    date: '2024-01-05',
  },
];

export default function ProfileScreen({ navigation }) {
  const [uploads] = useState(myUploads);
  const [purchases] = useState(purchaseHistory);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            // TODO: Clear user session and navigate to login
            console.log('User logged out');
            if (navigation) {
              navigation.getParent()?.navigate('Auth');
            }
            Alert.alert('Success', 'You have been logged out');
          },
        },
      ]
    );
  };

  const renderUploadItem = (item) => (
    <View key={item.id} style={styles.listItem}>
      <View style={styles.listItemContent}>
        <Text style={styles.listItemTitle}>{item.title}</Text>
        <Text style={styles.listItemPrice}>${item.price.toFixed(2)}</Text>
      </View>
      <View style={[styles.statusBadge, item.status === 'Active' ? styles.statusActive : styles.statusSold]}>
        <Text style={styles.statusText}>{item.status}</Text>
      </View>
    </View>
  );

  const renderPurchaseItem = (item) => (
    <View key={item.id} style={styles.listItem}>
      <View style={styles.listItemContent}>
        <Text style={styles.listItemTitle}>{item.title}</Text>
        <View style={styles.purchaseInfo}>
          <Text style={styles.listItemPrice}>${item.price.toFixed(2)}</Text>
          <Text style={styles.purchaseDate}>{item.date}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* User Info Section */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>
            {userData.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .toUpperCase()}
          </Text>
        </View>
        <Text style={styles.userName}>{userData.name}</Text>
        <Text style={styles.userEmail}>{userData.email}</Text>
      </View>

      {/* My Uploads Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Uploads</Text>
          <Text style={styles.sectionCount}>({uploads.length})</Text>
        </View>
        {uploads.length > 0 ? (
          <View style={styles.listContainer}>
            {uploads.map(renderUploadItem)}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No uploads yet</Text>
          </View>
        )}
      </View>

      {/* Purchase History Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Purchase History</Text>
          <Text style={styles.sectionCount}>({purchases.length})</Text>
        </View>
        {purchases.length > 0 ? (
          <View style={styles.listContainer}>
            {purchases.map(renderPurchaseItem)}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No purchases yet</Text>
          </View>
        )}
      </View>

      {/* Logout Button */}
      <View style={styles.logoutSection}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  profileHeader: {
    backgroundColor: '#fff',
    alignItems: 'center',
    padding: 30,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: '#666',
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 16,
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  sectionCount: {
    fontSize: 16,
    color: '#666',
  },
  listContainer: {
    marginTop: 8,
  },
  listItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  listItemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listItemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    flex: 1,
    marginRight: 12,
  },
  listItemPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#34C759',
  },
  purchaseInfo: {
    alignItems: 'flex-end',
  },
  purchaseDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  statusActive: {
    backgroundColor: '#E3F2FD',
  },
  statusSold: {
    backgroundColor: '#FFF3E0',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
  },
  emptyState: {
    padding: 20,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 14,
    color: '#999',
  },
  logoutSection: {
    padding: 20,
    marginTop: 16,
    marginBottom: 20,
  },
  logoutButton: {
    backgroundColor: '#FF3B30',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
