import React, { useState } from 'react';
import { 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  ActivityIndicator, 
  View, 
  Text 
} from 'react-native';

interface ThoiTietData {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
}

export default function Bai5Screen() {
  const [thanhPho, setThanhPho] = useState('');
  const [thoiTiet, setThoiTiet] = useState<ThoiTietData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_KEY = '65cd5bbb91f8778e2242fbdc4d185eb7';

  const timKiemThoiTiet = async () => {
    if (!thanhPho.trim()) {
      setError('Vui lòng nhập tên thành phố!');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${thanhPho}&appid=${API_KEY}&units=metric&lang=vi`
      );
      
      if (!response.ok) {
        throw new Error('Không tìm thấy thành phố!');
      }

      const data = await response.json();
      setThoiTiet(data);
    } catch (err) {
      setError('Không thể tìm thấy thời tiết cho thành phố này!');
      setThoiTiet(null);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (iconCode: string) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const resetForm = () => {
    setThanhPho('');
    setThoiTiet(null);
    setError('');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>
          Dự Báo Thời Tiết
        </Text>

        {/* Ô nhập thành phố */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={thanhPho}
            onChangeText={setThanhPho}
            placeholder="Nhập tên thành phố..."
            placeholderTextColor="#999"
            onSubmitEditing={timKiemThoiTiet}
          />
          <TouchableOpacity style={styles.timKiemButton} onPress={timKiemThoiTiet}>
            <Text style={styles.timKiemButtonText}>
              Tìm Kiếm
            </Text>
          </TouchableOpacity>
        </View>

        {/* Nút reset */}
        <TouchableOpacity style={styles.resetButton} onPress={resetForm}>
          <Text style={styles.resetButtonText}>
            Nhập Lại
          </Text>
        </TouchableOpacity>

        {/* Hiển thị lỗi */}
        {error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>
              {error}
            </Text>
          </View>
        ) : null}

        {/* Loading */}
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.loadingText}>
              Đang tải dữ liệu...
            </Text>
          </View>
        )}

        {/* Hiển thị thông tin thời tiết */}
        {thoiTiet && !loading && (
          <View style={styles.thoiTietContainer}>
            <Text style={styles.thanhPhoText}>
              {thoiTiet.name}
            </Text>

            {/* Icon và nhiệt độ */}
            <View style={styles.thongTinChinh}>
              <Image
                source={{ uri: getWeatherIcon(thoiTiet.weather[0].icon) }}
                style={styles.weatherIcon}
              />
              <Text style={styles.nhietDoText}>
                {Math.round(thoiTiet.main.temp)}°C
              </Text>
            </View>

            <Text style={styles.moTaText}>
              {thoiTiet.weather[0].description}
            </Text>

            {/* Thông tin chi tiết */}
            <View style={styles.chiTietContainer}>
              <View style={styles.chiTietItem}>
                <Text style={styles.chiTietLabel}>
                  Cảm giác như
                </Text>
                <Text style={styles.chiTietValue}>
                  {Math.round(thoiTiet.main.feels_like)}°C
                </Text>
              </View>

              <View style={styles.chiTietItem}>
                <Text style={styles.chiTietLabel}>
                  Độ ẩm
                </Text>
                <Text style={styles.chiTietValue}>
                  {thoiTiet.main.humidity}%
                </Text>
              </View>

              <View style={styles.chiTietItem}>
                <Text style={styles.chiTietLabel}>
                  Gió
                </Text>
                <Text style={styles.chiTietValue}>
                  {thoiTiet.wind.speed} m/s
                </Text>
              </View>

              <View style={styles.chiTietItem}>
                <Text style={styles.chiTietLabel}>
                  Áp suất
                </Text>
                <Text style={styles.chiTietValue}>
                  {thoiTiet.main.pressure} hPa
                </Text>
              </View>
            </View>
          </View>
        )}
      </View>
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
    fontWeight: 'bold',
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 15,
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
  timKiemButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timKiemButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  resetButton: {
    backgroundColor: '#FF3B30',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  resetButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  errorContainer: {
    backgroundColor: '#FFE6E6',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FF3B30',
    marginBottom: 20,
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 14,
    textAlign: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 30,
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
    fontSize: 16,
  },
  thoiTietContainer: {
    alignItems: 'center',
  },
  thanhPhoText: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  thongTinChinh: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  weatherIcon: {
    width: 80,
    height: 80,
    marginRight: 10,
  },
  nhietDoText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  moTaText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 25,
    textTransform: 'capitalize',
  },
  chiTietContainer: {
    width: '100%',
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    padding: 20,
  },
  chiTietItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  chiTietLabel: {
    fontSize: 14,
    color: '#666',
  },
  chiTietValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});