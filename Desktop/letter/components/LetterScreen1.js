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

export default function LetterScreen1({ onNext }) {
  const fullText =
    "ผ่านมาได้ตั้งหลายเรื่อง\n" +
    "เรื่องที่เจออยู่ตอนนี้ เดี๋ยวก็ผ่านไปได้\n" +
    "แต่ละครั้งที่ผ่านมา\n" +
    "ก็ทำให้พี่บูมเข้มแข็งขึ้นตั้งเยอะ\n" +
    "ใจเย็นๆนะตั้งสติดีๆ พี่บูมทำได้อยู่แล้ว";

  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);
  const [bgLoaded, setBgLoaded] = useState(false);
  const [showNext, setShowNext] = useState(false);

  const opacityAnim = useRef(new Animated.Value(0)).current;
  const { width, height } = Dimensions.get('window'); // ขนาดหน้าจอมือถือ

  // fade in หลัง background โหลด
  useEffect(() => {
    if (!bgLoaded) return;
    Animated.timing(opacityAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();

    setShowNext(true);
  }, [bgLoaded]);

  // พิมพ์ข้อความทีละตัว
  useEffect(() => {
    if (!bgLoaded) return;

    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + fullText[index]);
        setIndex(index + 1);
      }, 60);
      return () => clearTimeout(timeout);
    }
  }, [index, bgLoaded]);

  return (
    <ImageBackground
      source={require('../assets/bg.png')}
      style={{ width, height, flex: 1 }} // เต็มหน้าจอมือถือ
      resizeMode="contain"
      onLoadEnd={() => setBgLoaded(true)}
    >
      <View style={styles.center}>
        <Animated.Text style={[styles.text, { opacity: opacityAnim }]}>
          {displayedText}
        </Animated.Text>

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
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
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

















