"use client";

import { useState } from 'react';

export default function Greeting() {
  const [lang, setLang] = useState<'zh' | 'en'>('zh');
  const text = lang === 'zh' ? '??? English' : '??? ??';
  const greeting = lang === 'zh' ? '?????????' : 'Hope you have a great day!';

  return (
    <div className="greeting">
      <p className="greeting-text">{greeting}</p>
      <button className="button" onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}>
        {text}
      </button>
    </div>
  );
}

