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

export default function LetterScreen3({ onNext }) {
  const fullText =
    "ขอให้พี่บูม\n" +
    "โชคดีกับสิ่งที่จะต้องได้เจอในอนาคต\n" +
    "ขอให้ปีนี้เป็นปีที่ได้พบเจอ\n" +
    "แต่คนที่น่ารักและใจดี";

  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);
  const [bgLoaded, setBgLoaded] = useState(false);
  const [showNext, setShowNext] = useState(false); // ปุ่ม Next แสดงทันที

  const opacityAnim = useRef(new Animated.Value(0)).current;
  const { width, height } = Dimensions.get('window'); // ขนาดหน้าจอมือถือ

  // fade in หลัง bg โหลด
  useEffect(() => {
    if (!bgLoaded) return;

    Animated.timing(opacityAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();

    setShowNext(true);
  }, [bgLoaded]);

  // พิมพ์ข้อความ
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
      style={{ width, height, flex: 1 }} // เต็มหน้าจอเหมือน LetterScreen2
      resizeMode="contain"
      onLoadEnd={() => setBgLoaded(true)}
    >
      <View style={styles.center}>
        <Animated.Text style={[styles.text, { opacity: opacityAnim }]}>
          {displayedText}
        </Animated.Text>

        {showNext && (
          <TouchableOpacity style={styles.nextButton} onPress={onNext}>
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







