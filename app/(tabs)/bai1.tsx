import React from 'react';
import { Image, StyleSheet, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function Bai1Screen() {
  return (
    <ScrollView style={styles.container}>
      
      {/* Business Card - không nền nhưng vẫn bo góc đổ bóng */}
      <ThemedView style={styles.card}>
        <Image 
          source={{ uri: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Tien' }} 
          style={styles.avatar}
        />
        
        <ThemedView style={styles.infoContainer}>
          <ThemedText type="title" style={styles.name}>Nguyễn Đình Tiến</ThemedText>
          <ThemedText type="default" style={styles.job}>Frontend Developer</ThemedText>
          
          <ThemedView style={styles.contactItem}>
            <ThemedText type="default" style={styles.contactText}>tiennd@gmail.com</ThemedText>
          </ThemedView>
          
          <ThemedView style={styles.contactItem}>
            <ThemedText type="default" style={styles.contactText}>+84 123 456 789</ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    borderRadius: 20, // Vẫn bo góc
    padding: 30,
    alignItems: 'center',
    marginVertical: 40,
    marginHorizontal: 20,
    // Đổ bóng nhưng không có nền
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
    backgroundColor: 'transparent', // Không có màu nền
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    backgroundColor: '#f0f0f0', // Nền cho ảnh hoạt hình
  },
  infoContainer: {
    alignItems: 'center',
    width: '100%',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  job: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    opacity: 0.7,
  },
  contactItem: {
    marginBottom: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    backgroundColor: 'transparent', // Không nền
  },
  contactText: {
    fontSize: 14,
  },
});