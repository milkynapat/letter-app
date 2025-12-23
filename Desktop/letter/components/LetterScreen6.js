import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, ImageBackground, Animated } from 'react-native';

export default function LetterScreen6({ onBackHome }) {
  const fullText = 
    "ยิ้มเย้อๆน้าค้าพี่บูม\n" +
    "รู้้ตัวมั้ยคะว่ายิ้มแล้วน่ารักมาก\n" +
    "ขอให้ยิ้มน่ารักๆแบบนี้ไปนานๆนะ" + 
    "🤍🤍🤍🤍🤍🤍🤍🤍";

  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);
  const [bgLoaded, setBgLoaded] = useState(false);
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const { width, height } = Dimensions.get('window');

  // fade in หลัง bg โหลด
  useEffect(() => {
    if (!bgLoaded) return;

    Animated.timing(opacityAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [bgLoaded]);

  // พิมพ์ตัวอักษรทีละตัว
  useEffect(() => {
    if (!bgLoaded) return;
    if (index < fullText.length) {
      const t = setTimeout(() => {
        setDisplayedText(prev => prev + fullText[index]);
        setIndex(index + 1);
      }, 60);
      return () => clearTimeout(t);
    }
  }, [index, bgLoaded]);

  return (
    <ImageBackground
      source={require('../assets/IMG_7715.png')}
      style={{ width, height }}
      resizeMode="contain"
      onLoadEnd={() => setBgLoaded(true)}
    >
      <View style={styles.container}>
        <Animated.View style={[styles.messageBox, { opacity: opacityAnim }]}>
          <Text style={styles.messageText}>{displayedText}</Text>
        </Animated.View>

        <TouchableOpacity style={styles.backButton} onPress={onBackHome}>
          <Text style={styles.backText}>Back to home</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end', // ให้ปุ่มไปติดขอบล่าง
    alignItems: 'center',
    paddingBottom: 30, // ระยะห่างจากขอบล่าง
  },
  messageBox: {
    width: 250,
    minHeight: 100,
    padding: 15,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 15,
    marginBottom: 20, // เว้นระยะจากปุ่ม Back
    alignSelf: 'center',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#3A2A1E',
    textAlign: 'center',
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 20,
    backgroundColor: '#3A2A1E',
  },
  backText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});


















