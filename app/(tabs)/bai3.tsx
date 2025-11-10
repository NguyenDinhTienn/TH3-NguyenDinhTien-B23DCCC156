import React, { useState } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function Bai3Screen() {
  // State để lưu màu hiện tại
  const [mauNen, setMauNen] = useState('#3498db');

  const doiMauNgauNhien = () => {
    // Tạo màu ngẫu nhiên
    const mauMoi = '#' + Math.floor(Math.random() * 16777215).toString(16);
    setMauNen(mauMoi); // Cập nhật state với màu mới
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.card}>
        <ThemedText type="title" style={styles.title}>
          Đổi Màu Nền
        </ThemedText>

        {/* Khối màu hiển thị - chỉ hiển thị màu, không có chữ */}
        <ThemedView style={[styles.khoiMau, { backgroundColor: mauNen }]} />

        {/* Nút điều khiển - chỉ có nút Đổi Màu */}
        <TouchableOpacity style={styles.button} onPress={doiMauNgauNhien}>
          <ThemedText type="default" style={styles.buttonText}>
            Đổi Màu
          </ThemedText>
        </TouchableOpacity>

        {/* Hướng dẫn */}
        <ThemedView style={styles.instructionContainer}>
          <ThemedText type="default" style={styles.instructionText}>
            Nhấn "Đổi Màu" để thay đổi màu nền ngẫu nhiên
          </ThemedText>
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
    borderRadius: 20,
    padding: 25,
    marginVertical: 20,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 25,
    fontSize: 24,
  },
  khoiMau: {
    width: '100%',
    height: 200,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  instructionContainer: {
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
    width: '100%',
  },
  instructionText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});