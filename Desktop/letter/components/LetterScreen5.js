import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

export default function LetterScreen5({ onNext }) {
  const fullText =
    "ไม่รู้ว่าก่อนหน้านี้ที่เราจะเจอกัน\n" +
    "พี่บูมต้องเจออะไรมาบ้าง\n" +
    "แต่เค้าขอบคุณมากนะคะที่เข้ามาเป็นเรื่องดีๆ\n" +
    "ก่อนสิ้นปี ขอบคุณนะคะ ขอบคุณจริงๆ\n" +
    "ขอบคุณที่ทำให้ยิ้มได้ตลอด\n" +
    "ถึงเราจะเจอกันแค่ 2 ครั้งก็ตาม\n" +
    "แต่ทุกครั้งที่เจอเค้าดีใจมากๆนะ\n" +
    "ขอบคุณที่พี่บูมเสียสละเวลามาเจอ\n" +
    "ขอบคุณนะคะ";

  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);
  const [bgLoaded, setBgLoaded] = useState(false);
  const [showNext, setShowNext] = useState(false); // ปุ่ม Next แสดงทันที

  const opacityAnim = useRef(new Animated.Value(0)).current;
  const { width, height } = Dimensions.get('window'); // ขนาดหน้าจอ

  // fade in หลัง bg โหลด
  useEffect(() => {
    if (!bgLoaded) return;
    Animated.timing(opacityAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();

    // แสดงปุ่ม Next พร้อมข้อความ
    setShowNext(true);
  }, [bgLoaded]);

  // พิมพ์ตัวอักษร
  useEffect(() => {
    if (!bgLoaded) return;
    if (index < fullText.length) {
      const t = setTimeout(() => {
        setDisplayedText((p) => p + fullText[index]);
        setIndex(index + 1);
      }, 60);
      return () => clearTimeout(t);
    }
  }, [index, bgLoaded]);

  return (
    <ImageBackground
      source={require('../assets/bg.png')}
      style={[styles.page, { width, height }]} 
      resizeMode="contain"
      onLoadEnd={() => setBgLoaded(true)}
    >
      <View style={styles.center}>
        <Animated.Text style={[styles.text, { opacity: opacityAnim }]}>
          {displayedText}
        </Animated.Text>

        {/* 👉 ปุ่ม Next แสดงพร้อมข้อความ */}
        {showNext && (
          <TouchableOpacity
            style={styles.nextButton}
            onPress={onNext}
            activeOpacity={0.8}
          >
            <Text style={styles.nextText}>Next</Text>
          </TouchableOpacity>
        )}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  text: {
    fontSize: 14,
    lineHeight: 30,
    color: '#3A2A1E',
    textAlign: 'center',
  },

  nextButton: {
    marginTop: 20,
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },

  nextText: {
    fontSize: 14,
    color: '#3A2A1E',
    fontWeight: '600',
  },
});


