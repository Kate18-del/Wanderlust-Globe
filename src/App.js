import React, { useState, useRef, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Globe from 'react-globe.gl';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import './App.css';

// ===== ПРЕДЗАГРУЗЧИК =====
function Loader() {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('');

  useEffect(() => {
    const textArray = ['Собираем чемоданы...', 'Проверяем билеты...', 'Загружаем карты...', 'Готовим приключение...'];
    let i = 0;
    const textInterval = setInterval(() => {
      setText(textArray[i]);
      i = (i + 1) % textArray.length;
    }, 600);
    const startTime = Date.now();
    const progressInterval = setInterval(() => {
      const p = Math.min(((Date.now() - startTime) / 2500) * 100, 100);
      setProgress(Math.floor(p));
      if (p >= 100) clearInterval(progressInterval);
    }, 30);
    return () => { clearInterval(textInterval); clearInterval(progressInterval); };
  }, []);

  return (
    <div className="loader-container">
      <div className="loader-content">
        <div className="loader-icon">✈️</div>
        <h1 className="loader-title">WANDERLUST</h1>
        <div className="loader-bar-wrap"><div className="loader-bar" style={{ width: `${progress}%` }} /></div>
        <p className="loader-text">{text}</p>
        <p className="loader-percent">{progress}%</p>
      </div>
      <div className="loader-particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="loader-particle" style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${Math.random() * 3 + 2}s`,
            animationDelay: `${Math.random() * 2}s`,
            width: `${Math.random() * 8 + 2}px`, height: `${Math.random() * 8 + 2}px`,
          }} />
        ))}
      </div>
    </div>
  );
}

// ===== ЭФФЕКТ ПЕЧАТИ =====
function Typewriter({ text, delay = 50 }) {
  const [displayed, setDisplayed] = useState('');
  const [cursor, setCursor] = useState(true);
  useEffect(() => {
    let i = 0; setDisplayed('');
    const interval = setInterval(() => {
      if (i < text.length) { setDisplayed(text.slice(0, i + 1)); i++; }
      else clearInterval(interval);
    }, delay);
    return () => clearInterval(interval);
  }, [text, delay]);
  useEffect(() => { const blink = setInterval(() => setCursor(c => !c), 500); return () => clearInterval(blink); }, []);
  return <span>{displayed}<span style={{ opacity: cursor ? 1 : 0, color: '#ff6b35' }}>|</span></span>;
}

// ===== ЧАСТИЦЫ =====
function Particles() {
  useEffect(() => {
    const container = document.querySelector('.particles-container');
    if (!container) return;
    for (let i = 0; i < 50; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `left:${Math.random()*100}%;animation-duration:${Math.random()*8+4}s;animation-delay:${Math.random()*6}s;width:${Math.random()*6+2}px;height:${Math.random()*6+2}px;background:${Math.random()>0.5?'#ff6b35':'#f4a261'};position:absolute;border-radius:50%;animation:particleFall linear infinite;`;
      container.appendChild(p);
    }
  }, []);
  return <div className="particles-container" />;
}

// ===== ДАННЫЕ =====
const globeMarkers = [
  { lat: 3.2, lng: 73.2, label: 'Мальдивы', color: '#ff6b35', desc: 'Райский отдых на атоллах. 7 ночей в бунгало над водой.', price: 125000, tours: 12, flag: '🏝️', country: 'Мальдивы', days: 8 },
  { lat: 48.8, lng: 2.3, label: 'Париж', color: '#f4a261', desc: 'Романтика Франции. Круиз по Сене и ужин на Эйфелевой башне.', price: 85000, tours: 8, flag: '🗼', country: 'Франция', days: 5 },
  { lat: 35.6, lng: 139.6, label: 'Япония', color: '#ff6b35', desc: 'Цветение сакуры. Токио, Киото, онсэн.', price: 145000, tours: 15, flag: '🏯', country: 'Япония', days: 10 },
  { lat: -8.3, lng: 115.1, label: 'Бали', color: '#f4a261', desc: 'Остров богов. Сёрфинг, йога, рисовые террасы.', price: 95000, tours: 10, flag: '🌴', country: 'Индонезия', days: 12 },
  { lat: 25.2, lng: 55.2, label: 'Дубай', color: '#ff6b35', desc: 'Восточная сказка. Бурдж-Халифа и сафари в пустыне.', price: 110000, tours: 6, flag: '🏙️', country: 'ОАЭ', days: 7 },
  { lat: 64.9, lng: -19.0, label: 'Исландия', color: '#f4a261', desc: 'Северное сияние. Гейзеры, ледники и водопады.', price: 180000, tours: 4, flag: '🌌', country: 'Исландия', days: 6 },
];

const timelineData = [
  { date: 'Июнь 2025', title: 'Мальдивы — Райский отдых', desc: '7 ночей в бунгало над водой', price: '125 000 ₽', color: '#ff6b35' },
  { date: 'Июль 2025', title: 'Париж — Романтика Франции', desc: 'Круиз по Сене + ужин на Эйфелевой башне', price: '85 000 ₽', color: '#f4a261' },
  { date: 'Август 2025', title: 'Япония — Цветение сакуры', desc: 'Токио, Киото, онсэн', price: '145 000 ₽', color: '#ff6b35' },
  { date: 'Сентябрь 2025', title: 'Бали — Остров богов', desc: 'Сёрфинг, йога, рисовые террасы', price: '95 000 ₽', color: '#f4a261' },
  { date: 'Октябрь 2025', title: 'Дубай — Восточная сказка', desc: 'Бурдж-Халифа, сафари в пустыне', price: '110 000 ₽', color: '#ff6b35' },
];

const mapMarkers = [
  { coordinates: [73.2, 3.2], name: 'Мальдивы', tours: 12 },
  { coordinates: [2.3, 48.8], name: 'Париж', tours: 8 },
  { coordinates: [139.6, 35.6], name: 'Япония', tours: 15 },
  { coordinates: [115.1, -8.3], name: 'Бали', tours: 10 },
  { coordinates: [55.2, 25.2], name: 'Дубай', tours: 6 },
  { coordinates: [-19.0, 64.9], name: 'Исландия', tours: 4 },
];

// ===== АУДИОГИД =====
function AudioGuidePage() {
  const [activeCountry, setActiveCountry] = useState(null);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const countries = [
    { id: 1, name: 'Мальдивы', flag: '🏝️', color: '#ff6b35', sound: 'https://assets.mixkit.co/active_storage/sfx/2516/2516-preview.mp3', desc: 'Шум океана и крики чаек. Тёплый бриз и белоснежный песок.', fact: 'Мальдивы — самая низкая страна в мире. Максимальная высота над уровнем моря — всего 2,4 метра.' },
    { id: 2, name: 'Париж', flag: '🗼', color: '#f4a261', sound: '/sounds/Paris.mp3', desc: 'Звуки уличного кафе, аккордеон и французская речь.', fact: 'В Париже всего один знак «Стоп». Он находится в 16-м округе.' },
    { id: 3, name: 'Япония', flag: '🏯', color: '#ff6b35', sound: '/sounds/Japan.mp3', desc: 'Традиционная японская флейта сякухати и звон колокольчиков.', fact: 'В Японии более 6 800 островов.' },
    { id: 4, name: 'Бали', flag: '🌴', color: '#f4a261', sound: 'https://assets.mixkit.co/active_storage/sfx/2517/2517-preview.mp3', desc: 'Звуки джунглей, пение птиц и шелест пальмовых листьев.', fact: 'На Бали отмечают Новый год в полной тишине — день Nyepi.' },
    { id: 5, name: 'Дубай', flag: '🏙️', color: '#ff6b35', 
  sound: '/sounds/Dubai.mp3', 
  desc: 'Ветер пустыни, арабские мотивы и эхо небоскрёбов.', 
  fact: 'В Дубае находится самое высокое здание в мире — Бурдж-Халифа (828 м).' },
    { id: 6, name: 'Исландия', flag: '🌌', color: '#f4a261', sound: '/sounds/Iceland.mp3', desc: 'Завывание ветра, треск ледника и далёкий гул водопада.', fact: 'В Исландии нет комаров. Совсем.' },
  ];

  const playSound = (country) => {
    if (audioRef.current) audioRef.current.pause();
    const audio = new Audio(country.sound);
    audio.volume = 0.4;
    audio.play().catch(() => {});
    audioRef.current = audio;
    setActiveCountry(country);
    setPlaying(true);
  };

  const stopSound = () => {
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; }
    setPlaying(false);
  };

  return (
    <div className="audio-page">
      <nav className="top-nav">
        <Link to="/" className="nav-logo">✈️ Wanderlust</Link>
        <Link to="/" className="nav-btn">← На главную</Link>
      </nav>
      <section className="audio-hero">
        <h1>🎧 Аудиогид по странам</h1>
        <p>Наведитесь на карточку — услышите атмосферу страны</p>
        {playing && <button className="audio-stop-btn" onClick={stopSound}>🔇 Остановить звук</button>}
      </section>
      <div className="audio-grid">
        {countries.map(country => (
          <div key={country.id} className={`audio-card ${activeCountry?.id === country.id ? 'active' : ''}`}
            style={{ '--card-color': country.color }}
            onMouseEnter={() => playSound(country)}
            onClick={() => playSound(country)}>
            <div className="audio-card-visual">
              <div className="audio-ripple"></div>
              <span className="audio-flag">{country.flag}</span>
            </div>
            <div className="audio-card-body">
              <h3>{country.name}</h3>
              <p className="audio-desc">{country.desc}</p>
              <div className="audio-fact"><span>💡</span><p>{country.fact}</p></div>
              <div className="audio-wave">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className={`audio-bar ${activeCountry?.id === country.id ? 'playing' : ''}`}
                    style={{ animationDelay: `${i * 0.1}s`, height: `${Math.random() * 30 + 10}px` }} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <footer className="footer"><p>© 2026 Wanderlust Audio Guide.</p></footer>
    </div>
  );
}

// ===== ГЛАВНАЯ СТРАНИЦА =====
function HomePage() {
  const globeEl = useRef();
  const [globeReady, setGlobeReady] = useState(false);
  const [tooltip, setTooltip] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [mapPopup, setMapPopup] = useState(null);
  const [clickSound] = useState(() => { const a = new Audio('/sounds/click.mp3'); a.volume = 0.3; return a; });
  const [budget, setBudget] = useState('');
  const [mood, setMood] = useState('relax');
  const [aiResult, setAiResult] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (globeEl.current && globeReady) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.5;
    }
  }, [globeReady]);

  const playSound = () => { clickSound.currentTime = 0; clickSound.play().catch(() => {}); };

  const generateTour = () => {
    if (!budget) return;
    setIsGenerating(true); setAiResult(null);
    setTimeout(() => {
      const tours = {
        relax: { title: 'Сейшелы — Полный релакс', desc: 'Уединённый пляж, спа-процедуры, закаты.', price: Math.floor(budget * 0.9) },
        adventure: { title: 'Непал — Треккинг к Эвересту', desc: 'Поход к базовому лагерю, горные перевалы.', price: Math.floor(budget * 0.8) },
        romantic: { title: 'Венеция — Гондолы и каналы', desc: 'Ужин при свечах, прогулка на гондоле.', price: Math.floor(budget * 0.85) },
        party: { title: 'Ибица — Танцы до рассвета', desc: 'Лучшие клубы мира, пляжные вечеринки.', price: Math.floor(budget * 0.7) },
        culture: { title: 'Рим — Вечный город', desc: 'Колизей, Ватикан и лучшая паста.', price: Math.floor(budget * 0.75) },
      };
      setAiResult(tours[mood]); setIsGenerating(false);
    }, 2000);
  };

  return (
    <div>
      <nav className="top-nav">
        <Link to="/" className="nav-logo">✈️ Wanderlust</Link>
        <div className="nav-actions">
          <Link to="/audio" className="nav-btn">🎧 Аудиогид</Link>
        </div>
      </nav>

      <section className="globe-section">
        <Particles />
        <div className="globe-overlay">
          <h1><Typewriter text="Исследуйте планету" delay={60} /></h1>
          <p>Вращайте глобус, нажимайте на метки — находите свои идеальные направления</p>
        </div>
        <Globe
          ref={globeEl} globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
          backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
          pointsData={globeMarkers} pointLat="lat" pointLng="lng" pointColor="color"
          pointRadius={0.5} pointAltitude={0.01} pointsMerge={false}
          onGlobeReady={() => setGlobeReady(true)}
          onPointHover={(point) => setTooltip(point ? { x: point.x, y: point.y, label: point.label } : null)}
          onPointClick={(point) => { if (point) { playSound(); setSelectedPlace(point); } }}
          htmlElementsData={tooltip ? [tooltip] : []}
          htmlElement={(d) => {
            const el = document.createElement('div'); el.className = 'globe-tooltip';
            el.textContent = d.label; el.style.cssText = `position:absolute;left:${d.x+12}px;top:${d.y-12}px;`;
            return el;
          }}
        />
      </section>

      {selectedPlace && (
        <div className="modal-overlay" onClick={() => setSelectedPlace(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPlace(null)}>✕</button>
            <span className="modal-flag">{selectedPlace.flag}</span>
            <h2>{selectedPlace.label}</h2>
            <p>{selectedPlace.desc}</p>
            <div className="modal-info">
              <div><strong>{selectedPlace.tours}</strong> туров</div>
              <div>от <strong>{selectedPlace.price.toLocaleString()} ₽</strong></div>
            </div>
            <button className="modal-btn" onClick={() => { playSound(); alert('Заявка отправлена!'); }}>✉️ Забронировать</button>
          </div>
        </div>
      )}

      <section className="map-section">
        <h2>Популярные направления</h2>
        <div className="map-container">
          <ComposableMap projection="geoMercator" projectionConfig={{ scale: 140, center: [50, 25] }} style={{ width: '100%', height: '400px' }}>
            <Geographies geography="https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json">
              {({ geographies }) => geographies.map(geo => (
                <Geography key={geo.rsmKey} geography={geo} fill="#1a1a1a" stroke="#333"
                  style={{ default: { outline: 'none' }, hover: { fill: '#222', outline: 'none' }, pressed: { outline: 'none' } }} />
              ))}
            </Geographies>
            {mapMarkers.map(({ coordinates, name, tours }) => (
              <Marker key={name} coordinates={coordinates}>
                <circle r={6} fill="#ff6b35" stroke="#fff" strokeWidth={2}
                  onMouseEnter={() => setMapPopup({ name, tours })}
                  onMouseLeave={() => setMapPopup(null)}
                  onClick={() => { playSound(); const place = globeMarkers.find(m => m.label === name); if (place) setSelectedPlace(place); }}
                  style={{ cursor: 'pointer' }} />
              </Marker>
            ))}
          </ComposableMap>
          {mapPopup && (
            <div style={{ marginTop: '16px' }}>
              <div className="map-popup" style={{ display: 'inline-block' }}><h3>{mapPopup.name}</h3><p>{mapPopup.tours} туров</p></div>
            </div>
          )}
        </div>
      </section>

      <section className="timeline-section">
        <h2>Календарь путешествий</h2>
        <div className="timeline">
          {timelineData.map((item, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-dot" style={{ background: item.color }} />
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-card"><h3>{item.title}</h3><p>{item.desc}</p><span className="price">{item.price}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className="ai-section">
        <h2>🤖 AI-генератор туров</h2>
        <p>Введите бюджет и настроение — получите персональную рекомендацию</p>
        <div className="ai-card">
          <div className="ai-inputs">
            <input type="number" placeholder="Бюджет (₽)" value={budget}
              onChange={e => { const v = e.target.value; if (v === '' || parseInt(v) >= 0) setBudget(v); }}
              min="0" onKeyDown={e => { if (e.key === '-' || e.key === 'e' || e.key === 'E' || e.key === '.') e.preventDefault(); }} />
            <select value={mood} onChange={e => setMood(e.target.value)}>
              <option value="relax">😴 Расслабиться</option>
              <option value="adventure">🏔️ Приключения</option>
              <option value="romantic">💕 Романтика</option>
              <option value="party">🎉 Тусовки</option>
              <option value="culture">🏛️ Культура</option>
            </select>
          </div>
          <button className="ai-btn" onClick={generateTour} disabled={isGenerating || !budget}>
            {isGenerating ? '⏳ Генерирую...' : '✨ Сгенерировать тур'}
          </button>
          {aiResult && (
            <div className="ai-result"><h3>{aiResult.title}</h3><p>{aiResult.desc}</p><span className="ai-price">от {aiResult.price.toLocaleString()} ₽</span></div>
          )}
        </div>
      </section>

      <footer className="footer"><p>© 2026 Wanderlust. Исследуйте мир с нами.</p></footer>
    </div>
  );
}

// ===== APP =====
function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => { setTimeout(() => setLoading(false), 2500); }, []);
  if (loading) return <Loader />;

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/audio" element={<AudioGuidePage />} />
    </Routes>
  );
}

export default App;