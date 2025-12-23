import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
} from 'react-native';

export default function HomeScreen({ onNext }) {
  const fadeAnim = useRef(new Animated.Value(0)).current; // สำหรับขึ้นพร้อมกัน
  const scaleAnim = useRef(new Animated.Value(1)).current; // สำหรับหัวใจ loop

  useEffect(() => {
    // ทำให้ PNG หลัก + ปุ่มหัวใจขึ้นพร้อมกัน
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 0, // ขึ้นทันที
      useNativeDriver: true,
    }).start();

    // เริ่ม animation scale loop ของหัวใจ
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.08,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.page}>
      <View style={styles.webContainer}>
        <View style={styles.center}>
          {/* Animated View ครอบ PNG + ปุ่ม */}
          <Animated.View style={{ opacity: fadeAnim }}>
            <View style={styles.mainImageWrapper}>
              <Image
                source={require('../assets/IMG_7665.png')}
                style={styles.mainImage}
              />

              {/* ❤️ ปุ่มหัวใจ */}
              <TouchableOpacity
                onPress={onNext}
                activeOpacity={0.9}
                style={styles.heartButton}
              >
                <Animated.View
                  style={[
                    styles.heartWrapper,
                    { transform: [{ scale: scaleAnim }] },
                  ]}
                >
                  <Image
                    source={require('../assets/H.png')}
                    style={styles.heartImage}
                  />
                  <Text style={styles.heartText}>Click</Text>
                </Animated.View>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F8F4EE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  webContainer: {
    width: '100%',
    maxWidth: 430,
    aspectRatio: 9 / 16,
    alignSelf: 'center',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  mainImageWrapper: {
    width: 580,
    height: 720,
    justifyContent: 'center',
    alignItems: 'center',
  },

  mainImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },

  heartButton: {
    position: 'absolute',
    top: 340, 
    right: 175,
    justifyContent: 'center',
    alignItems: 'center',
  },

  heartWrapper: {
    width: 220,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },

  heartImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    position: 'absolute',
  },

  heartText: {
    position: 'absolute',
    fontSize: 28,
    color: '#7A4A3B',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: -30,
    left: 75,
  },
});







