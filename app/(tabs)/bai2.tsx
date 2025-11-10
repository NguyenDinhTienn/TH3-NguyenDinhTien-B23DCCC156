import React, { useState } from 'react';
import { StyleSheet, TextInput, Alert, ScrollView, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function Bai2Screen() {
  const [toan, setToan] = useState('');
  const [ly, setLy] = useState('');
  const [hoa, setHoa] = useState('');
  const [diemTrungBinh, setDiemTrungBinh] = useState<number | null>(null);

  const tinhDiemTrungBinh = () => {
    // Kiểm tra nhập liệu
    if (!toan || !ly || !hoa) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ điểm 3 môn!');
      return;
    }

    const diemToan = parseFloat(toan);
    const diemLy = parseFloat(ly);
    const diemHoa = parseFloat(hoa);

    // Kiểm tra điểm hợp lệ (0-10)
    if (diemToan < 0 || diemToan > 1000 || diemLy < 0 || diemLy > 1000 || diemHoa < 0 || diemHoa > 1000) {
      Alert.alert('Lỗi', 'Điểm phải nằm trong khoảng 0 đến 10!');
      return;
    }

    // Tính điểm trung bình
    const trungBinh = (diemToan + diemLy + diemHoa) / 3;
    setDiemTrungBinh(trungBinh);
  };

  const resetForm = () => {
    setToan('');
    setLy('');
    setHoa('');
    setDiemTrungBinh(null);
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.card}>
        <ThemedText type="title" style={styles.title}>
          Tính Điểm Trung Bình
        </ThemedText>

        {/* Nhập điểm Toán */}
        <ThemedView style={styles.inputGroup}>
          <ThemedText type="default" style={styles.label}>
            Điểm Toán:
          </ThemedText>
          <TextInput
            style={styles.input}
            value={toan}
            onChangeText={setToan}
            placeholder="Nhập điểm Toán (0-10)"
            keyboardType="numeric"
            placeholderTextColor="#999"
          />
        </ThemedView>

        {/* Nhập điểm Lý */}
        <ThemedView style={styles.inputGroup}>
          <ThemedText type="default" style={styles.label}>
            Điểm Lý:
          </ThemedText>
          <TextInput
            style={styles.input}
            value={ly}
            onChangeText={setLy}
            placeholder="Nhập điểm Lý (0-10)"
            keyboardType="numeric"
            placeholderTextColor="#999"
          />
        </ThemedView>

        {/* Nhập điểm Hóa */}
        <ThemedView style={styles.inputGroup}>
          <ThemedText type="default" style={styles.label}>
            Điểm Hóa:
          </ThemedText>
          <TextInput
            style={styles.input}
            value={hoa}
            onChangeText={setHoa}
            placeholder="Nhập điểm Hóa (0-10)"
            keyboardType="numeric"
            placeholderTextColor="#999"
          />
        </ThemedView>

        {/* Nút tính điểm */}
        <ThemedView style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={tinhDiemTrungBinh}>
            <ThemedText type="default" style={styles.buttonText}>
              Tính Điểm
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={resetForm}>
            <ThemedText type="default" style={styles.buttonText}>
              Nhập Lại
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>

        {/* Hiển thị kết quả */}
        {diemTrungBinh !== null && (
          <ThemedView style={styles.resultContainer}>
            <ThemedText type="subtitle" style={styles.resultTitle}>
              Kết Quả:
            </ThemedText>
            <ThemedText type="default" style={styles.resultText}>
              Điểm trung bình: <ThemedText type="default" style={styles.highlight}>{diemTrungBinh.toFixed(2)}</ThemedText>
            </ThemedText>
            <ThemedText type="default" style={styles.resultText}>
              Xếp loại: <ThemedText type="default" style={styles.highlight}>
                {diemTrungBinh >= 8 ? 'Giỏi' : diemTrungBinh >= 6.5 ? 'Khá' : diemTrungBinh >= 5 ? 'Trung bình' : 'Yếu'}
              </ThemedText>
            </ThemedText>
          </ThemedView>
        )}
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
    backgroundColor: 'white', // Để nền trắng cho card
  },
  title: {
    textAlign: 'center',
    marginBottom: 25,
    fontSize: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: 'white', // Nền trắng cho ô nhập
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  resetButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  resultContainer: {
    marginTop: 25,
    padding: 20,
    borderRadius: 15,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#007AFF',
  },
  resultText: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  highlight: {
    fontWeight: 'bold',
    color: '#007AFF',
  },
});