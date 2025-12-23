import React, { useState } from 'react';
import HomeScreen from './components/HomeScreen';
import EnvelopeScreen from './components/EnvelopeScreen';
import LetterScreen from './components/LetterScreen';
import LetterScreen1 from './components/LetterScreen1';
import LetterScreen2 from './components/LetterScreen2';
import LetterScreen3 from './components/LetterScreen3';
import LetterScreen4 from './components/LetterScreen4';
import LetterScreen5 from './components/LetterScreen5';
import LetterScreen6 from './components/LetterScreen6';

export default function App() {
  const [page, setPage] = useState(1);

  const goHome = () => setPage(1); // ฟังก์ชันกลับหน้าแรก

  if (page === 1) return <HomeScreen onNext={() => setPage(2)} />;
  if (page === 2) return <EnvelopeScreen onNext={() => setPage(3)} />;
  if (page === 3) return <LetterScreen onNext={() => setPage(4)} />;
  if (page === 4) return <LetterScreen1 onNext={() => setPage(5)} />;
  if (page === 5) return <LetterScreen2 onNext={() => setPage(6)} />;
  if (page === 6) return <LetterScreen3 onNext={() => setPage(7)} />;
  if (page === 7) return <LetterScreen4 onNext={() => setPage(8)} />;
  if (page === 8) return <LetterScreen5 onNext={() => setPage(9)} />;
  if (page === 9) return <LetterScreen6 onBackHome={goHome} />; // ✅ เปลี่ยนเป็น onBackHome

  return null;
}

