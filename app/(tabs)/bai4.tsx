import React, { useState } from 'react';
import { StyleSheet, ScrollView, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

interface CongViec {
  id: string;
  ten: string;
}

export default function Bai4Screen() {
  const [congViecMoi, setCongViecMoi] = useState('');
  const [danhSachCongViec, setDanhSachCongViec] = useState<CongViec[]>([]);

  const themCongViec = () => {
    if (!congViecMoi.trim()) {
      alert('Vui lòng nhập tên công việc!');
      return;
    }

    const congViec: CongViec = {
      id: Date.now().toString(),
      ten: congViecMoi.trim(),
    };

    setDanhSachCongViec(prev => [...prev, congViec]);
    setCongViecMoi('');
  };

  const xoaCongViec = (id: string) => {
    setDanhSachCongViec(prev => prev.filter(cv => cv.id !== id));
  };

  const renderCongViec = ({ item }: { item: CongViec }) => (
    <ThemedView style={styles.congViecItem}>
      <ThemedText type="default" style={styles.congViecText}>
        {item.ten}
      </ThemedText>
      <TouchableOpacity 
        style={styles.xoaButton}
        onPress={() => xoaCongViec(item.id)}
      >
        <ThemedText type="default" style={styles.xoaButtonText}>
          X
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.card}>
        <ThemedText type="title" style={styles.title}>
          Danh Sách Công Việc
        </ThemedText>

        {/* Ô nhập công việc mới */}
        <ThemedView style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={congViecMoi}
            onChangeText={setCongViecMoi}
            placeholder="Nhập công việc mới..."
            placeholderTextColor="#999"
            onSubmitEditing={themCongViec}
          />
          <TouchableOpacity style={styles.themButton} onPress={themCongViec}>
            <ThemedText type="default" style={styles.themButtonText}>
              Thêm
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>

        {/* Danh sách công việc */}
        <ThemedView style={styles.danhSachContainer}>
          <ThemedText type="subtitle" style={styles.danhSachTitle}>
            Danh sách công việc ({danhSachCongViec.length})
          </ThemedText>

          {danhSachCongViec.length === 0 ? (
            <ThemedView style={styles.emptyContainer}>
              <ThemedText type="default" style={styles.emptyText}>
                Chưa có công việc nào
              </ThemedText>
            </ThemedView>
          ) : (
            <FlatList
              data={danhSachCongViec}
              renderItem={renderCongViec}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />
          )}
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
  },
  title: {
    textAlign: 'center',
    marginBottom: 25,
    fontSize: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 25,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: 'white',
    marginRight: 10,
  },
  themButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  danhSachContainer: {
    marginTop: 10,
  },
  danhSachTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  congViecItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  congViecText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  xoaButton: {
    backgroundColor: '#FF3B30',
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  xoaButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});