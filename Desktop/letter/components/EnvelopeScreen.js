import React, { useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Text,
  Animated,
} from 'react-native';

export default function EnvelopeScreen({ onNext }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // เริ่ม animation scale loop ของหัวใจทันที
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
      <View style={styles.center}>
        {/* 🖼️ รูป PNG จดหมาย */}
        <View style={styles.envelopeWrapper}>
          <Image
            source={require('../assets/HHH.png')}
            style={styles.envelopeImage}
          />

          {/* ❤️ ปุ่มหัวใจ ขึ้นพร้อม PNG */}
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
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#FADADD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  envelopeWrapper: {
    width: 300,
    height: 400,
    justifyContent: 'center',
    alignItems: 'center',
  },
  envelopeImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  heartButton: {
    position: 'absolute',
    top: 150, // ปรับตำแหน่งปุ่มลงตามจดหมาย
    left: 75, // ปรับให้อยู่กลางจดหมาย
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartWrapper: {
    width: 150,
    height: 150,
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
    fontSize: 24,
    color: '#7A4A3B',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: -20,
    left: 45,
  },
});







