import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
  Linking,
  Platform,
  StyleSheet,
  Dimensions,
  KeyboardAvoidingView,
  ImageBackground,
} from 'react-native';

export default function LetterScreen6({ onBackHome }) {
  const [message, setMessage] = useState('');
  const phoneNumber = '0802506208'; 
  const { width, height } = Dimensions.get('window');

  const handleSendSMS = () => {
    if (!message.trim()) {
      Alert.alert('กรุณาพิมพ์ข้อความก่อนส่ง');
      return;
    }

    const url = Platform.select({
      ios: `sms:${phoneNumber}&body=${encodeURIComponent(message)}`,
      android: `sms:${phoneNumber}?body=${encodeURIComponent(message)}`,
    });

    Linking.canOpenURL(url)
      .then((supported) => {
        if (!supported) {
          Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถเปิดแอป SMS ได้');
        } else {
          return Linking.openURL(url);
        }
      })
      .catch((err) => {
        console.error(err);
        Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถส่งข้อความได้');
      });
  };

  return (
    <ImageBackground
      source={require('../assets/IMG_7715.png')}
      style={{ width, height }}
      resizeMode="contain"
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Bottom Container: TextInput + ปุ่ม */}
        <View style={styles.bottomContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type something…"
            value={message}
            onChangeText={setMessage}
            multiline
          />

          <TouchableOpacity style={styles.sendButton} onPress={handleSendSMS}>
            <Text style={styles.sendText}>SEND SMS</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backButton} onPress={onBackHome}>
            <Text style={styles.backText}>Back to home</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bottomContainer: {
    position: 'absolute',
    bottom: 20,
    width: '100%',
    alignItems: 'center',
  },
  input: {
    width: 220,           // ขนาดเล็กยาวกว่าปุ่มเล็กน้อย
    minHeight: 50,
    maxHeight: 150,
    borderColor: '#3A2A1E',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    backgroundColor: 'rgba(255,255,255,0.9)',
    textAlignVertical: 'top',
  },
  sendButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 20,
    backgroundColor: '#3A2A1E',
    marginBottom: 10,
  },
  sendText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  backText: {
    color: '#3A2A1E',
    fontWeight: '600',
    fontSize: 16,
  },
});











