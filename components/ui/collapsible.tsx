import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

export function BusinessCard() {
  const userInfo = {
    name: 'Nguyễn Văn A',
    job: 'Frontend Developer',
    email: 'nguyena@email.com',
    phone: '+84 123 456 789',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Ảnh đại diện */}
        <Image 
          source={{ uri: userInfo.avatar }} 
          style={styles.avatar}
        />
        
        {/* Thông tin cá nhân */}
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{userInfo.name}</Text>
          <Text style={styles.job}>{userInfo.job}</Text>
          
          {/* Contact info */}
          <View style={styles.contactItem}>
            <Text style={styles.contactText}>📧 {userInfo.email}</Text>
          </View>
          
          <View style={styles.contactItem}>
            <Text style={styles.contactText}>📱 {userInfo.phone}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
    width: '100%',
    maxWidth: 320,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: 'rgba(0, 0, 0, 0.1)',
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
    color: '#000',
  },
  job: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    opacity: 0.7,
    color: '#000',
  },
  contactItem: {
    marginBottom: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
  },
  contactText: {
    fontSize: 14,
    color: '#333',
  },
});