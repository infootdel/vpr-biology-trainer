'use client'

import React from 'react'

// ============================================
// 1. СТРОЕНИЕ ЦВЕТКА (цветок ромашки)
// ============================================
export function FlowerStructureSvg() {
  return (
    <svg viewBox="0 0 400 350" className="w-full max-w-md mx-auto">
      {/* Фон */}
      <rect width="400" height="350" fill="#f8faf8"/>
      
      {/* Заголовок */}
      <text x="200" y="25" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#2e7d32">Строение цветка</text>
      
      {/* Лепестки (венчик) - 1 */}
      <g id="petals">
        {[...Array(12)].map((_, i) => (
          <ellipse
            key={i}
            cx="200"
            cy="150"
            rx="18"
            ry="55"
            fill="#fff5e6"
            stroke="#ffc107"
            strokeWidth="1.5"
            transform={`rotate(${i * 30} 200 150)`}
          />
        ))}
        {/* Метка 1 */}
        <line x1="280" y1="90" x2="320" y2="60" stroke="#d32f2f" strokeWidth="2"/>
        <circle cx="285" cy="95" r="4" fill="#d32f2f"/>
        <text x="325" y="65" fontSize="14" fontWeight="bold" fill="#d32f2f">1</text>
        <text x="325" y="80" fontSize="11" fill="#333">Лепестки</text>
        <text x="325" y="93" fontSize="11" fill="#333">(венчик)</text>
      </g>
      
      {/* Тычинки - 2 */}
      <g id="stamens">
        {[...Array(8)].map((_, i) => (
          <g key={i} transform={`rotate(${i * 45 + 22} 200 150)`}>
            <line x1="200" y1="130" x2="200" y2="105" stroke="#ff9800" strokeWidth="2"/>
            <ellipse cx="200" cy="100" rx="6" ry="10" fill="#ffcc80"/>
          </g>
        ))}
        {/* Метка 2 */}
        <line x1="250" y1="170" x2="320" y2="140" stroke="#1565c0" strokeWidth="2"/>
        <circle cx="255" cy="165" r="4" fill="#1565c0"/>
        <text x="325" y="145" fontSize="14" fontWeight="bold" fill="#1565c0">2</text>
        <text x="325" y="158" fontSize="11" fill="#333">Тычинки</text>
      </g>
      
      {/* Пестик - 3 */}
      <g id="pistil">
        <ellipse cx="200" cy="150" rx="15" ry="20" fill="#90caf9" stroke="#1976d2" strokeWidth="1.5"/>
        <line x1="200" y1="130" x2="200" y2="115" stroke="#1976d2" strokeWidth="3"/>
        <ellipse cx="200" cy="112" rx="8" ry="5" fill="#64b5f6" stroke="#1976d2" strokeWidth="1"/>
        {/* Метка 3 */}
        <line x1="215" y1="150" x2="320" y2="200" stroke="#388e3c" strokeWidth="2"/>
        <circle cx="220" cy="155" r="4" fill="#388e3c"/>
        <text x="325" y="205" fontSize="14" fontWeight="bold" fill="#388e3c">3</text>
        <text x="325" y="218" fontSize="11" fill="#333">Пестик</text>
      </g>
      
      {/* Чашелистики - 4 */}
      <g id="sepals">
        {[...Array(5)].map((_, i) => (
          <path
            key={i}
            d={`M 200 200 Q ${180 + i * 10} 220 ${175 + i * 12} 210 L 200 200`}
            fill="#4caf50"
            stroke="#2e7d32"
            strokeWidth="1"
            transform={`rotate(${i * 72 - 36} 200 200)`}
          />
        ))}
        {/* Метка 4 */}
        <line x1="170" y1="220" x2="80" y2="240" stroke="#7b1fa2" strokeWidth="2"/>
        <circle cx="165" cy="222" r="4" fill="#7b1fa2"/>
        <text x="35" y="245" fontSize="14" fontWeight="bold" fill="#7b1fa2">4</text>
        <text x="35" y="258" fontSize="11" fill="#333">Чашелистики</text>
      </g>
      
      {/* Цветоложе */}
      <ellipse cx="200" cy="205" rx="25" ry="10" fill="#c8e6c9" stroke="#388e3c" strokeWidth="1"/>
      
      {/* Стебель */}
      <rect x="193" y="215" width="14" height="60" fill="#66bb6a" stroke="#388e3c" strokeWidth="1"/>
      
      {/* Легенда */}
      <rect x="30" y="290" width="340" height="50" fill="#f5f5f5" rx="5" stroke="#ddd"/>
      <text x="50" y="310" fontSize="10" fill="#333">1 — Лепестки (венчик) — привлечение опылителей</text>
      <text x="50" y="325" fontSize="10" fill="#333">2 — Тычинки — мужские органы, образуют пыльцу</text>
      <text x="200" y="310" fontSize="10" fill="#333">3 — Пестик — женский орган</text>
      <text x="200" y="325" fontSize="10" fill="#333">4 — Чашелистики — защита бутона</text>
    </svg>
  )
}

// ============================================
// 2. СТРОЕНИЕ ЛИСТА (поперечный срез)
// ============================================
export function LeafStructureSvg() {
  return (
    <svg viewBox="0 0 500 380" className="w-full max-w-lg mx-auto">
      <rect width="500" height="380" fill="#fafff8"/>
      
      {/* Заголовок */}
      <text x="250" y="25" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#2e7d32">Поперечный срез листа</text>
      
      {/* Лист (срез) */}
      <path d="M 50 150 Q 250 80 450 150 L 450 230 Q 250 300 50 230 Z" fill="#e8f5e9" stroke="#388e3c" strokeWidth="2"/>
      
      {/* Верхняя кожица с кутикулой - 1 */}
      <path d="M 60 155 Q 250 95 440 155" fill="none" stroke="#4caf50" strokeWidth="6"/>
      <path d="M 60 152 Q 250 92 440 152" fill="none" stroke="#81c784" strokeWidth="2"/>
      {/* Метка 1 */}
      <line x1="400" y1="145" x2="450" y2="100" stroke="#d32f2f" strokeWidth="2"/>
      <circle cx="400" cy="148" r="3" fill="#d32f2f"/>
      <text x="455" y="95" fontSize="14" fontWeight="bold" fill="#d32f2f">1</text>
      <text x="455" y="110" fontSize="10" fill="#333">Кожица</text>
      <text x="455" y="122" fontSize="10" fill="#333">с кутикулой</text>
      
      {/* Столбчатая ткань */}
      <g fill="#66bb6a">
        {[...Array(15)].map((_, i) => (
          <rect key={i} x={80 + i * 22} y="165" width="8" height="25" rx="3"/>
        ))}
      </g>
      
      {/* Губчатая ткань */}
      <g fill="#a5d6a7" opacity="0.8">
        {[...Array(40)].map((_, i) => (
          <ellipse key={i} cx={90 + (i % 10) * 35 + Math.random() * 10} cy={220 + Math.floor(i / 10) * 15} rx="12" ry="8"/>
        ))}
      </g>
      
      {/* Мякоть листа - 3 */}
      <line x1="250" y1="200" x2="450" y2="200" stroke="#1565c0" strokeWidth="2" strokeDasharray="5,3"/>
      <text x="455" y="195" fontSize="14" fontWeight="bold" fill="#1565c0">3</text>
      <text x="455" y="208" fontSize="10" fill="#333">Мякоть листа</text>
      <text x="455" y="220" fontSize="10" fill="#333">(мезофилл)</text>
      
      {/* Нижняя кожица */}
      <path d="M 60 225 Q 250 285 440 225" fill="none" stroke="#4caf50" strokeWidth="6"/>
      
      {/* Устьица - 2 */}
      <g>
        {[150, 220, 290, 360].map((x, i) => (
          <g key={i}>
            {/* Замыкающие клетки */}
            <ellipse cx={x} cy="235" rx="8" ry="5" fill="#a5d6a7" stroke="#388e3c" strokeWidth="1"/>
            <ellipse cx={x - 3} cy="235" rx="3" ry="4" fill="#81c784" transform={`rotate(-15 ${x - 3} 235)`}/>
            <ellipse cx={x + 3} cy="235" rx="3" ry="4" fill="#81c784" transform={`rotate(15 ${x + 3} 235)`}/>
            {/* Устьичная щель */}
            <ellipse cx={x} cy="235" rx="2" ry="3" fill="#fff"/>
          </g>
        ))}
        {/* Метка 2 */}
        <line x1="220" y1="240" x2="50" y2="270" stroke="#ff9800" strokeWidth="2"/>
        <circle cx="220" cy="238" r="3" fill="#ff9800"/>
        <text x="20" y="275" fontSize="14" fontWeight="bold" fill="#ff9800">2</text>
        <text x="20" y="288" fontSize="10" fill="#333">Устьица</text>
      </g>
      
      {/* Проводящий пучок */}
      <g transform="translate(200, 175)">
        <ellipse cx="0" cy="30" rx="20" ry="35" fill="#fff3e0" stroke="#ff9800" strokeWidth="1"/>
        {/* Ксилема */}
        <circle cx="0" cy="20" r="8" fill="#ffcc80" stroke="#e65100" strokeWidth="1"/>
        <circle cx="-8" cy="30" r="6" fill="#ffcc80" stroke="#e65100" strokeWidth="1"/>
        <circle cx="8" cy="30" r="6" fill="#ffcc80" stroke="#e65100" strokeWidth="1"/>
        {/* Флоэма */}
        <circle cx="0" cy="42" r="5" fill="#a5d6a7" stroke="#388e3c" strokeWidth="1"/>
        <circle cx="-6" cy="38" r="4" fill="#a5d6a7" stroke="#388e3c" strokeWidth="1"/>
        <circle cx="6" cy="38" r="4" fill="#a5d6a7" stroke="#388e3c" strokeWidth="1"/>
      </g>
      <text x="230" y="250" fontSize="9" fill="#666">проводящий</text>
      <text x="230" y="260" fontSize="9" fill="#666">пучок</text>
      
      {/* Легенда */}
      <rect x="30" y="310" width="440" height="60" fill="#f5f5f5" rx="5" stroke="#ddd"/>
      <text x="50" y="330" fontSize="10" fill="#333">1 — Кожица с кутикулой — защита от высыхания</text>
      <text x="50" y="345" fontSize="10" fill="#333">2 — Устьица — газообмен и испарение воды</text>
      <text x="50" y="360" fontSize="10" fill="#333">3 — Мякоть листа — фотосинтез (столбчатая и губчатая ткани)</text>
      <text x="280" y="330" fontSize="10" fill="#333">Проводящий пучок:</text>
      <text x="280" y="345" fontSize="10" fill="#e65100">• Ксилема (оранж.) — проводит воду</text>
      <text x="280" y="360" fontSize="10" fill="#388e3c">• Флоэма (зелён.) — проводит орг. вещества</text>
    </svg>
  )
}

// ============================================
// 3. ЗОНЫ КОРНЯ
// ============================================
export function RootZonesSvg() {
  return (
    <svg viewBox="0 0 500 400" className="w-full max-w-lg mx-auto">
      <rect width="500" height="400" fill="#fafff8"/>
      
      {/* Заголовок */}
      <text x="250" y="25" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#2e7d32">Зоны корня</text>
      
      {/* Корень (основа) */}
      <path d="M 200 50 L 200 320 Q 200 350 150 360 Q 120 365 100 360 Q 80 355 70 345" 
            fill="none" stroke="#8d6e63" strokeWidth="25" strokeLinecap="round"/>
      
      {/* Зона проведения - 5 */}
      <rect x="175" y="50" width="50" height="70" fill="#c8e6c9" stroke="none"/>
      <line x1="175" y1="50" x2="175" y2="120" stroke="#2e7d32" strokeWidth="2"/>
      <line x1="225" y1="50" x2="225" y2="120" stroke="#2e7d32" strokeWidth="2"/>
      <text x="235" y="85" fontSize="14" fontWeight="bold" fill="#388e3c">5</text>
      <text x="255" y="80" fontSize="11" fill="#333">Зона</text>
      <text x="255" y="93" fontSize="11" fill="#333">проведения</text>
      
      {/* Зона всасывания - 4 */}
      <rect x="175" y="120" width="50" height="80" fill="#a5d6a7" stroke="none"/>
      <line x1="175" y1="120" x2="175" y2="200" stroke="#2e7d32" strokeWidth="2"/>
      <line x1="225" y1="120" x2="225" y2="200" stroke="#2e7d32" strokeWidth="2"/>
      
      {/* Корневые волоски */}
      <g>
        {[...Array(20)].map((_, i) => (
          <line key={i} x1="175" y1={130 + i * 3.5} x2={145 + Math.random() * 10} y2={130 + i * 3.5} 
                stroke="#66bb6a" strokeWidth="1"/>
        ))}
      </g>
      <text x="100" y="160" fontSize="14" fontWeight="bold" fill="#1565c0">4</text>
      <text x="50" y="155" fontSize="11" fill="#333">Зона</text>
      <text x="50" y="168" fontSize="11" fill="#333">всасывания</text>
      <text x="50" y="181" fontSize="10" fill="#666">(корневые</text>
      <text x="50" y="194" fontSize="10" fill="#666">волоски)</text>
      
      {/* Зона роста - 3 */}
      <rect x="175" y="200" width="50" height="50" fill="#81c784" stroke="none"/>
      <line x1="175" y1="200" x2="175" y2="250" stroke="#2e7d32" strokeWidth="2"/>
      <line x1="225" y1="200" x2="225" y2="250" stroke="#2e7d32" strokeWidth="2"/>
      <text x="235" y="225" fontSize="14" fontWeight="bold" fill="#ff9800">3</text>
      <text x="255" y="220" fontSize="11" fill="#333">Зона</text>
      <text x="255" y="233" fontSize="11" fill="#333">роста</text>
      
      {/* Зона деления - 2 */}
      <rect x="175" y="250" width="50" height="40" fill="#66bb6a" stroke="none"/>
      <line x1="175" y1="250" x2="175" y2="290" stroke="#2e7d32" strokeWidth="2"/>
      <line x1="225" y1="250" x2="225" y2="290" stroke="#2e7d32" strokeWidth="2"/>
      <text x="100" y="270" fontSize="14" fontWeight="bold" fill="#d32f2f">2</text>
      <text x="50" y="265" fontSize="11" fill="#333">Зона</text>
      <text x="50" y="278" fontSize="11" fill="#333">деления</text>
      
      {/* Корневой чехлик - 1 */}
      <path d="M 200 290 Q 200 350 150 360 Q 120 365 100 360 Q 80 355 70 345" 
            fill="#a1887f" stroke="#6d4c41" strokeWidth="2"/>
      <text x="50" y="340" fontSize="14" fontWeight="bold" fill="#7b1fa2">1</text>
      <text x="20" y="355" fontSize="11" fill="#333">Корневой</text>
      <text x="20" y="368" fontSize="11" fill="#333">чехлик</text>
      
      {/* Схема корневого волоска (увеличенно) */}
      <rect x="320" y="100" width="160" height="100" fill="#f5f5f5" rx="5" stroke="#ccc"/>
      <text x="400" y="120" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#333">Корневой волосок</text>
      <text x="400" y="132" textAnchor="middle" fontSize="9" fill="#666">(увеличенно)</text>
      
      {/* Клетка эпиблемы */}
      <rect x="340" y="145" width="40" height="30" fill="#a5d6a7" stroke="#388e3c" strokeWidth="2" rx="3"/>
      <circle cx="360" cy="160" r="5" fill="#fff" stroke="#333"/>
      <text x="360" y="163" textAnchor="middle" fontSize="6" fill="#333">я</text>
      
      {/* Вырост (волосок) */}
      <rect x="380" y="155" width="50" height="12" fill="#c8e6c9" stroke="#388e3c" strokeWidth="1" rx="6"/>
      <text x="405" y="164" textAnchor="middle" fontSize="7" fill="#333">ядро</text>
      <line x1="430" y1="161" x2="445" y2="161" stroke="#333" strokeWidth="1" markerEnd="url(#arrow)"/>
      
      {/* Вакуоль */}
      <ellipse cx="360" cy="160" rx="8" ry="6" fill="#e3f2fd" stroke="#64b5f6" strokeWidth="1"/>
      
      {/* Легенда */}
      <rect x="20" y="370" width="460" height="25" fill="#f5f5f5" rx="5" stroke="#ddd"/>
      <text x="30" y="387" fontSize="9" fill="#333">
        Чехлик → Деление → Рост → Всасывание (волоски) → Проведение
      </text>
      <text x="330" y="387" fontSize="9" fill="#666">Корневые волоски увеличивают поверхность всасывания</text>
    </svg>
  )
}

// ============================================
// 4. РАСТИТЕЛЬНАЯ КЛЕТКА
// ============================================
export function PlantCellSvg() {
  return (
    <svg viewBox="0 0 500 420" className="w-full max-w-lg mx-auto">
      <rect width="500" height="420" fill="#fafff8"/>
      
      {/* Заголовок */}
      <text x="250" y="25" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#2e7d32">Растительная клетка</text>
      
      {/* Клеточная стенка - 4 */}
      <rect x="60" y="50" width="280" height="280" fill="none" stroke="#5d4037" strokeWidth="8" rx="10"/>
      <text x="355" y="60" fontSize="14" fontWeight="bold" fill="#5d4037">4</text>
      <text x="375" y="55" fontSize="10" fill="#333">Клеточная</text>
      <text x="375" y="68" fontSize="10" fill="#333">стенка</text>
      
      {/* Клеточная мембрана */}
      <rect x="68" y="58" width="264" height="264" fill="#e8f5e9" stroke="#81c784" strokeWidth="2" rx="8"/>
      
      {/* Вакуоль - 3 */}
      <ellipse cx="200" cy="200" rx="100" ry="90" fill="#e3f2fd" stroke="#64b5f6" strokeWidth="2"/>
      <text x="200" y="205" textAnchor="middle" fontSize="11" fill="#1565c0">Вакуоль</text>
      <text x="200" y="220" textAnchor="middle" fontSize="9" fill="#1565c0">(клеточный сок)</text>
      
      {/* Метка 3 */}
      <line x1="100" y1="280" x2="60" y2="340" stroke="#1565c0" strokeWidth="2"/>
      <circle cx="105" cy="275" r="3" fill="#1565c0"/>
      <text x="35" y="355" fontSize="14" fontWeight="bold" fill="#1565c0">3</text>
      <text x="35" y="368" fontSize="10" fill="#333">Вакуоль</text>
      
      {/* Ядро - 1 */}
      <ellipse cx="280" cy="120" rx="40" ry="35" fill="#fff3e0" stroke="#e65100" strokeWidth="2"/>
      <ellipse cx="285" cy="115" rx="12" ry="10" fill="#ffcc80" stroke="#e65100" strokeWidth="1"/>
      <text x="280" y="125" textAnchor="middle" fontSize="9" fill="#333">ядрышко</text>
      {/* Метка 1 */}
      <line x1="320" y1="100" x2="380" y2="85" stroke="#d32f2f" strokeWidth="2"/>
      <circle cx="318" cy="103" r="3" fill="#d32f2f"/>
      <text x="390" y="90" fontSize="14" fontWeight="bold" fill="#d32f2f">1</text>
      <text x="390" y="103" fontSize="10" fill="#333">Ядро</text>
      
      {/* Хлоропласты - 2 */}
      <g>
        {[
          [120, 100], [90, 160], [110, 230], 
          [280, 250], [310, 200], [320, 150]
        ].map(([cx, cy], i) => (
          <g key={i}>
            <ellipse cx={cx} cy={cy} rx="20" ry="12" fill="#c8e6c9" stroke="#388e3c" strokeWidth="2"/>
            {/* Граны */}
            <line x1={cx - 8} y1={cy} x2={cx + 8} y2={cy} stroke="#66bb6a" strokeWidth="2"/>
            <line x1={cx - 6} y1={cy + 4} x2={cx + 6} y2={cy + 4} stroke="#66bb6a" strokeWidth="1.5"/>
            <line x1={cx - 6} y1={cy - 4} x2={cx + 6} y2={cy - 4} stroke="#66bb6a" strokeWidth="1.5"/>
          </g>
        ))}
        {/* Метка 2 */}
        <line x1="95" y1="165" x2="35" y2="130" stroke="#388e3c" strokeWidth="2"/>
        <circle cx="95" cy="162" r="3" fill="#388e3c"/>
        <text x="15" y="125" fontSize="14" fontWeight="bold" fill="#388e3c">2</text>
        <text x="15" y="138" fontSize="10" fill="#333">Хлоропласты</text>
      </g>
      
      {/* Митохондрии */}
      <g>
        {[[150, 140], [240, 180], [160, 280]].map(([cx, cy], i) => (
          <g key={i}>
            <ellipse cx={cx} cy={cy} rx="15" ry="8" fill="#fff8e1" stroke="#ffc107" strokeWidth="1.5"/>
            <path d={`M ${cx - 10} ${cy} Q ${cx - 5} ${cy + 4} ${cx} ${cy} Q ${cx + 5} ${cy - 4} ${cx + 10} ${cy}`} 
                  fill="none" stroke="#ff9800" strokeWidth="1"/>
          </g>
        ))}
      </g>
      
      {/* ЭПР */}
      <path d="M 250 280 Q 260 275 255 265 Q 265 260 260 250 Q 270 245 265 235" 
            fill="none" stroke="#9c27b0" strokeWidth="2"/>
      <text x="270" y="275" fontSize="8" fill="#9c27b0">ЭПР</text>
      
      {/* Рибосомы */}
      <g fill="#e91e63">
        {[...Array(15)].map((_, i) => (
          <circle key={i} cx={130 + (i % 5) * 8} cy={300 + Math.floor(i / 5) * 8} r="2"/>
        ))}
      </g>
      
      {/* Легенда */}
      <rect x="380" y="120" width="110" height="150" fill="#f5f5f5" rx="5" stroke="#ddd"/>
      <text x="390" y="138" fontSize="10" fontWeight="bold" fill="#333">Органеллы:</text>
      <circle cx="395" cy="155" r="4" fill="#d32f2f"/>
      <text x="405" y="158" fontSize="9" fill="#333">1 — Ядро</text>
      <ellipse cx="395" cy="175" rx="6" ry="4" fill="#c8e6c9" stroke="#388e3c"/>
      <text x="405" y="178" fontSize="9" fill="#333">2 — Хлоропласт</text>
      <circle cx="395" cy="195" r="5" fill="#e3f2fd" stroke="#64b5f6"/>
      <text x="405" y="198" fontSize="9" fill="#333">3 — Вакуоль</text>
      <rect x="390" y="210" width="10" height="8" fill="none" stroke="#5d4037" strokeWidth="2"/>
      <text x="405" y="218" fontSize="9" fill="#333">4 — Клет. стенка</text>
      <ellipse cx="395" cy="235" rx="6" ry="4" fill="#fff8e1" stroke="#ffc107"/>
      <text x="405" y="238" fontSize="9" fill="#333">Митохондрия</text>
      <path d="M 390 255 Q 395 250 400 255 Q 405 260 410 255" fill="none" stroke="#9c27b0" strokeWidth="1.5"/>
      <text x="415" y="258" fontSize="9" fill="#333">ЭПР</text>
      
      {/* Особенности */}
      <rect x="20" y="360" width="460" height="50" fill="#e8f5e9" rx="5" stroke="#4caf50"/>
      <text x="30" y="378" fontSize="10" fontWeight="bold" fill="#2e7d32">Особенности растительной клетки:</text>
      <text x="30" y="393" fontSize="9" fill="#333">• Клеточная стенка из целлюлозы • Хлоропласты для фотосинтеза</text>
      <text x="30" y="405" fontSize="9" fill="#333">• Крупная центральная вакуоль • Пластиды (хлоропласты, хромопласты, лейкопласты)</text>
    </svg>
  )
}

// ============================================
// 5. СТРОЕНИЕ ГРИБА
// ============================================
export function MushroomStructureSvg() {
  return (
    <svg viewBox="0 0 500 400" className="w-full max-w-lg mx-auto">
      <rect width="500" height="400" fill="#fafff8"/>
      
      {/* Заголовок */}
      <text x="250" y="25" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#2e7d32">Строение шляпочного гриба</text>
      
      {/* Почва */}
      <rect x="0" y="300" width="500" height="100" fill="#8d6e63"/>
      <ellipse cx="250" cy="300" rx="200" ry="15" fill="#6d4c41"/>
      
      {/* Грибница (мицелий) - 6 */}
      <g stroke="#a1887f" strokeWidth="2" fill="none">
        <path d="M 180 320 Q 120 350 80 370"/>
        <path d="M 180 320 Q 150 360 140 390"/>
        <path d="M 180 320 Q 200 350 220 370"/>
        <path d="M 320 320 Q 380 350 420 370"/>
        <path d="M 320 320 Q 350 360 360 390"/>
        <path d="M 320 320 Q 300 350 280 370"/>
        {/* Ответвления */}
        <path d="M 120 360 L 100 365 M 120 360 L 130 375"/>
        <path d="M 380 360 L 400 365 M 380 360 L 370 375"/>
      </g>
      {/* Метка 6 */}
      <line x1="350" y1="350" x2="420" y2="370" stroke="#7b1fa2" strokeWidth="2"/>
      <circle cx="350" cy="348" r="3" fill="#7b1fa2"/>
      <text x="425" y="375" fontSize="14" fontWeight="bold" fill="#7b1fa2">6</text>
      <text x="425" y="388" fontSize="10" fill="#333">Грибница</text>
      <text x="425" y="400" fontSize="10" fill="#333">(мицелий)</text>
      
      {/* Ножка - 4 */}
      <rect x="200" y="150" width="100" height="150" fill="#f5f5dc" stroke="#d4c896" strokeWidth="2" rx="5"/>
      {/* Метка 4 */}
      <line x1="305" y1="200" x2="370" y2="200" stroke="#ff9800" strokeWidth="2"/>
      <circle cx="302" cy="200" r="3" fill="#ff9800"/>
      <text x="380" y="195" fontSize="14" fontWeight="bold" fill="#ff9800">4</text>
      <text x="380" y="208" fontSize="10" fill="#333">Ножка</text>
      <text x="380" y="220" fontSize="10" fill="#333">(стебель)</text>
      
      {/* Кольцо - 3 */}
      <path d="M 195 180 Q 250 195 305 180" fill="none" stroke="#d4c896" strokeWidth="6"/>
      {/* Метка 3 */}
      <line x1="305" y1="175" x2="370" y2="150" stroke="#1565c0" strokeWidth="2"/>
      <circle cx="303" cy="177" r="3" fill="#1565c0"/>
      <text x="380" y="145" fontSize="14" fontWeight="bold" fill="#1565c0">3</text>
      <text x="380" y="158" fontSize="10" fill="#333">Кольцо</text>
      
      {/* Вольва - 5 */}
      <path d="M 180 295 Q 250 310 320 295 Q 300 305 250 305 Q 200 305 180 295" fill="#e8e0c0" stroke="#d4c896" strokeWidth="1.5"/>
      {/* Метка 5 */}
      <line x1="185" y1="295" x2="100" y2="310" stroke="#d32f2f" strokeWidth="2"/>
      <circle cx="188" cy="293" r="3" fill="#d32f2f"/>
      <text x="50" y="305" fontSize="14" fontWeight="bold" fill="#d32f2f">5</text>
      <text x="50" y="318" fontSize="10" fill="#333">Вольва</text>
      
      {/* Шляпка - 1 */}
      <path d="M 100 150 Q 250 50 400 150 Q 350 160 250 165 Q 150 160 100 150" fill="#c8704a" stroke="#8b4513" strokeWidth="2"/>
      {/* Текстура шляпки */}
      <g fill="#a05a2c" opacity="0.3">
        <circle cx="150" cy="130" r="15"/>
        <circle cx="200" cy="110" r="20"/>
        <circle cx="270" cy="105" r="18"/>
        <circle cx="330" cy="120" r="15"/>
      </g>
      {/* Метка 1 */}
      <line x1="350" y1="100" x2="420" y2="70" stroke="#d32f2f" strokeWidth="2"/>
      <circle cx="345" cy="105" r="3" fill="#d32f2f"/>
      <text x="425" y="75" fontSize="14" fontWeight="bold" fill="#d32f2f">1</text>
      <text x="425" y="88" fontSize="10" fill="#333">Шляпка</text>
      
      {/* Пластинки/Гимений - 2 */}
      <g stroke="#d4a574" strokeWidth="1.5">
        {[...Array(12)].map((_, i) => (
          <line key={i} x1={150 + i * 15} y1="152" x2={140 + i * 15} y2="165"/>
        ))}
      </g>
      {/* Метка 2 */}
      <line x1="150" y1="158" x2="80" y2="170" stroke="#388e3c" strokeWidth="2"/>
      <circle cx="153" cy="157" r="3" fill="#388e3c"/>
      <text x="30" y="165" fontSize="14" fontWeight="bold" fill="#388e3c">2</text>
      <text x="30" y="178" fontSize="10" fill="#333">Пластинки</text>
      <text x="30" y="190" fontSize="10" fill="#333">(гимений)</text>
      
      {/* Споры */}
      <g fill="#8b4513" opacity="0.6">
        {[...Array(30)].map((_, i) => (
          <ellipse key={i} cx={100 + Math.random() * 300} cy={310 + Math.random() * 20} rx="2" ry="3"/>
        ))}
      </g>
      
      {/* Легенда */}
      <rect x="20" y="340" width="200" height="55" fill="#f5f5f5" rx="5" stroke="#ddd"/>
      <text x="30" y="358" fontSize="9" fill="#d32f2f" fontWeight="bold">1 — Шляпка: образует споры</text>
      <text x="30" y="370" fontSize="9" fill="#388e3c" fontWeight="bold">2 — Пластинки: слой со спорами</text>
      <text x="30" y="382" fontSize="9" fill="#1565c0" fontWeight="bold">3 — Кольцо: остаток покрывала</text>
      <text x="30" y="394" fontSize="9" fill="#ff9800" fontWeight="bold">4 — Ножка: опора шляпки</text>
      <text x="120" y="358" fontSize="9" fill="#d32f2f" fontWeight="bold">5 — Вольва: остаток яйца</text>
      <text x="120" y="370" fontSize="9" fill="#7b1fa2" fontWeight="bold">6 — Грибница: питание</text>
    </svg>
  )
}

// ============================================
// 6. СТРОЕНИЕ СТЕБЛЯ (поперечный срез)
// ============================================
export function StemStructureSvg() {
  return (
    <svg viewBox="0 0 500 420" className="w-full max-w-lg mx-auto">
      <rect width="500" height="420" fill="#fafff8"/>
      
      {/* Заголовок */}
      <text x="250" y="25" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#2e7d32">Поперечный срез стебля</text>
      
      {/* Сердцевина - 6 */}
      <circle cx="200" cy="200" r="40" fill="#fff8e1" stroke="#ffc107" strokeWidth="1"/>
      <text x="200" y="205" textAnchor="middle" fontSize="9" fill="#333">Сердцевина</text>
      {/* Метка 6 */}
      <line x1="200" y1="240" x2="200" y2="340" stroke="#ffc107" strokeWidth="2"/>
      <circle cx="200" cy="240" r="3" fill="#ffc107"/>
      <text x="150" y="360" fontSize="14" fontWeight="bold" fill="#ffc107">6</text>
      <text x="150" y="375" fontSize="10" fill="#333">Сердцевина</text>
      <text x="150" y="388" fontSize="9" fill="#666">(запасание)</text>
      
      {/* Древесина (ксилема) - 5 */}
      <circle cx="200" cy="200" r="80" fill="none" stroke="#a1887f" strokeWidth="30"/>
      {/* Годичные кольца */}
      <circle cx="200" cy="200" r="55" fill="none" stroke="#8d6e63" strokeWidth="1"/>
      <circle cx="200" cy="200" r="65" fill="none" stroke="#8d6e63" strokeWidth="1"/>
      <circle cx="200" cy="200" r="75" fill="none" stroke="#8d6e63" strokeWidth="1"/>
      {/* Метка 5 */}
      <line x1="280" y1="200" x2="370" y2="200" stroke="#795548" strokeWidth="2"/>
      <circle cx="280" cy="200" r="3" fill="#795548"/>
      <text x="380" y="195" fontSize="14" fontWeight="bold" fill="#795548">5</text>
      <text x="380" y="208" fontSize="10" fill="#333">Древесина</text>
      <text x="380" y="220" fontSize="10" fill="#333">(ксилема)</text>
      
      {/* Камбий - 4 */}
      <circle cx="200" cy="200" r="95" fill="none" stroke="#4caf50" strokeWidth="6"/>
      {/* Метка 4 */}
      <line x1="295" y1="145" x2="370" y2="100" stroke="#4caf50" strokeWidth="2"/>
      <circle cx="292" cy="148" r="3" fill="#4caf50"/>
      <text x="380" y="95" fontSize="14" fontWeight="bold" fill="#4caf50">4</text>
      <text x="380" y="108" fontSize="10" fill="#333">Камбий</text>
      <text x="380" y="120" fontSize="9" fill="#666">(рост в толщину)</text>
      
      {/* Луб (флоэма) - 3 */}
      <circle cx="200" cy="200" r="110" fill="none" stroke="#81c784" strokeWidth="20"/>
      {/* Метка 3 */}
      <line x1="310" y1="130" x2="370" y2="70" stroke="#388e3c" strokeWidth="2"/>
      <circle cx="307" cy="133" r="3" fill="#388e3c"/>
      <text x="380" y="65" fontSize="14" fontWeight="bold" fill="#388e3c">3</text>
      <text x="380" y="78" fontSize="10" fill="#333">Луб</text>
      <text x="380" y="90" fontSize="10" fill="#333">(флоэма)</text>
      
      {/* Кора - 1 */}
      <circle cx="200" cy="200" r="135" fill="none" stroke="#5d4037" strokeWidth="20"/>
      {/* Метка 1 */}
      <line x1="335" y1="120" x2="420" y2="50" stroke="#5d4037" strokeWidth="2"/>
      <circle cx="332" cy="123" r="3" fill="#5d4037"/>
      <text x="425" y="45" fontSize="14" fontWeight="bold" fill="#5d4037">1</text>
      <text x="425" y="58" fontSize="10" fill="#333">Кора</text>
      
      {/* Пробка - 2 */}
      <circle cx="200" cy="200" r="145" fill="none" stroke="#8d6e63" strokeWidth="5"/>
      {/* Метка 2 */}
      <line x1="100" y1="80" x2="50" y2="50" stroke="#8d6e63" strokeWidth="2"/>
      <circle cx="103" cy="83" r="3" fill="#8d6e63"/>
      <text x="15" y="45" fontSize="14" fontWeight="bold" fill="#8d6e63">2</text>
      <text x="15" y="58" fontSize="10" fill="#333">Пробка</text>
      
      {/* Сосуды ксилемы */}
      <g fill="#bcaaa4">
        {[...Array(8)].map((_, i) => (
          <circle key={i} cx={200 + 55 * Math.cos(i * Math.PI / 4)} cy={200 + 55 * Math.sin(i * Math.PI / 4)} r="5"/>
        ))}
      </g>
      
      {/* Ситовидные трубки флоэмы */}
      <g fill="#a5d6a7">
        {[...Array(10)].map((_, i) => (
          <circle key={i} cx={200 + 100 * Math.cos(i * Math.PI / 5)} cy={200 + 100 * Math.sin(i * Math.PI / 5)} r="4"/>
        ))}
      </g>
      
      {/* Схема направления тока веществ */}
      <rect x="300" y="250" width="180" height="140" fill="#f5f5f5" rx="5" stroke="#ddd"/>
      <text x="390" y="270" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#333">Направление тока</text>
      
      {/* Вверх - вода */}
      <line x1="340" y1="340" x2="340" y2="290" stroke="#2196f3" strokeWidth="3" markerEnd="url(#arrowBlue)"/>
      <text x="320" y="355" fontSize="9" fill="#2196f3">Вода ↑</text>
      <text x="360" y="310" fontSize="8" fill="#2196f3">Ксилема</text>
      
      {/* Вниз - орг. вещества */}
      <line x1="420" y1="290" x2="420" y2="340" stroke="#4caf50" strokeWidth="3" markerEnd="url(#arrowGreen)"/>
      <text x="400" y="285" fontSize="9" fill="#4caf50">Орг. в-ва ↓</text>
      <text x="440" y="320" fontSize="8" fill="#4caf50">Флоэма</text>
      
      {/* Легенда */}
      <rect x="20" y="360" width="270" height="55" fill="#f5f5f5" rx="5" stroke="#ddd"/>
      <text x="30" y="378" fontSize="9" fill="#5d4037" fontWeight="bold">1-2 — Кора и пробка: защита</text>
      <text x="30" y="390" fontSize="9" fill="#388e3c" fontWeight="bold">3 — Луб (флоэма): орг. вещества ↓</text>
      <text x="30" y="402" fontSize="9" fill="#4caf50" fontWeight="bold">4 — Камбий: рост в толщину</text>
      <text x="165" y="378" fontSize="9" fill="#795548" fontWeight="bold">5 — Древесина: вода ↑</text>
      <text x="165" y="390" fontSize="9" fill="#ffc107" fontWeight="bold">6 — Сердцевина: запасание</text>
      
      {/* Стрелки */}
      <defs>
        <marker id="arrowBlue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <path d="M0,0 L0,6 L9,3 z" fill="#2196f3"/>
        </marker>
        <marker id="arrowGreen" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <path d="M0,0 L0,6 L9,3 z" fill="#4caf50"/>
        </marker>
      </defs>
    </svg>
  )
}

// ============================================
// 7. ДИАГРАММА СОСТАВА ПОЧВЫ
// ============================================
export function SoilOrganismsChart() {
  return (
    <svg viewBox="0 0 450 300" className="w-full max-w-md mx-auto">
      <rect width="450" height="300" fill="#fafff8"/>
      
      {/* Заголовок */}
      <text x="225" y="25" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#2e7d32">Состав почвенных организмов</text>
      
      {/* Круговая диаграмма */}
      <g transform="translate(150, 160)">
        {/* Бактерии - 70% */}
        <path d="M 0 0 L 0 -100 A 100 100 0 1 1 -95.1 30.9 Z" fill="#4caf50"/>
        <text x="20" y="-30" fontSize="12" fontWeight="bold" fill="#fff">70%</text>
        
        {/* Грибы - 15% */}
        <path d="M 0 0 L -95.1 30.9 A 100 100 0 0 1 -58.8 -80.9 Z" fill="#8bc34a"/>
        <text x="-70" y="10" fontSize="10" fontWeight="bold" fill="#fff">15%</text>
        
        {/* Простейшие - 10% */}
        <path d="M 0 0 L -58.8 -80.9 A 100 100 0 0 1 -30.9 -95.1 Z" fill="#cddc39"/>
        <text x="-50" y="-65" fontSize="10" fontWeight="bold" fill="#333">10%</text>
        
        {/* Круглые черви - 5% */}
        <path d="M 0 0 L -30.9 -95.1 A 100 100 0 0 1 0 -100 Z" fill="#ffeb3b"/>
        <text x="-15" y="-85" fontSize="9" fontWeight="bold" fill="#333">5%</text>
      </g>
      
      {/* Легенда */}
      <g transform="translate(280, 80)">
        <rect x="0" y="0" width="15" height="15" fill="#4caf50"/>
        <text x="20" y="12" fontSize="11" fill="#333">Бактерии (70%)</text>
        
        <rect x="0" y="25" width="15" height="15" fill="#8bc34a"/>
        <text x="20" y="37" fontSize="11" fill="#333">Грибы (15%)</text>
        
        <rect x="0" y="50" width="15" height="15" fill="#cddc39"/>
        <text x="20" y="62" fontSize="11" fill="#333">Простейшие (10%)</text>
        
        <rect x="0" y="75" width="15" height="15" fill="#ffeb3b"/>
        <text x="20" y="87" fontSize="11" fill="#333">Черви (5%)</text>
      </g>
      
      {/* Вывод */}
      <text x="225" y="280" textAnchor="middle" fontSize="10" fill="#666">Бактерии — основа почвенной биоты</text>
    </svg>
  )
}

// ============================================
// 8. ГРАФИК ФОТОСИНТЕЗА
// ============================================
export function PhotosynthesisGraph() {
  return (
    <svg viewBox="0 0 450 300" className="w-full max-w-md mx-auto">
      <rect width="450" height="300" fill="#fafff8"/>
      
      {/* Заголовок */}
      <text x="225" y="25" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#2e7d32">Зависимость фотосинтеза от света</text>
      
      {/* Оси */}
      <line x1="60" y1="250" x2="400" y2="250" stroke="#333" strokeWidth="2"/>
      <line x1="60" y1="250" x2="60" y2="50" stroke="#333" strokeWidth="2"/>
      
      {/* Подписи осей */}
      <text x="230" y="280" textAnchor="middle" fontSize="11" fill="#333">Интенсивность света →</text>
      <text x="25" y="150" textAnchor="middle" fontSize="11" fill="#333" transform="rotate(-90, 25, 150)">Скорость фотосинтеза</text>
      
      {/* Сетка */}
      <g stroke="#ddd" strokeWidth="1">
        {[...Array(5)].map((_, i) => (
          <line key={i} x1="60" y1={70 + i * 40} x2="400" y2={70 + i * 40}/>
        ))}
      </g>
      
      {/* Кривая */}
      <path d="M 60 240 Q 100 200 150 150 Q 200 100 280 80 Q 350 75 400 75" 
            fill="none" stroke="#4caf50" strokeWidth="3"/>
      
      {/* Точка насыщения */}
      <circle cx="280" cy="80" r="5" fill="#d32f2f"/>
      <line x1="280" y1="80" x2="280" y2="250" stroke="#d32f2f" strokeWidth="1" strokeDasharray="5,3"/>
      <text x="285" y="70" fontSize="10" fill="#d32f2f">Точка насыщения</text>
      
      {/* Плато */}
      <line x1="280" y1="75" x2="400" y2="75" stroke="#ff9800" strokeWidth="2" strokeDasharray="5,3"/>
      <text x="340" y="65" fontSize="9" fill="#ff9800">Плато</text>
      
      {/* Зоны */}
      <text x="120" y="230" fontSize="9" fill="#666">Световое</text>
      <text x="120" y="242" fontSize="9" fill="#666">ограничение</text>
      
      <text x="340" y="230" fontSize="9" fill="#666">Насыщение</text>
      <text x="340" y="242" fontSize="9" fill="#666">(CO₂, t°)</text>
      
      {/* Вывод */}
      <rect x="100" y="260" width="250" height="25" fill="#e8f5e9" rx="5"/>
      <text x="225" y="277" textAnchor="middle" fontSize="10" fill="#2e7d32">Скорость перестаёт расти после насыщения</text>
    </svg>
  )
}

// ============================================
// 9. КРУГОВОРОТ ВЕЩЕСТВ
// ============================================
export function NutrientCycleSvg() {
  return (
    <svg viewBox="0 0 500 380" className="w-full max-w-lg mx-auto">
      <rect width="500" height="380" fill="#fafff8"/>
      
      {/* Заголовок */}
      <text x="250" y="25" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#2e7d32">Круговорот веществ в природе</text>
      
      {/* Солнце */}
      <circle cx="250" cy="70" r="30" fill="#ffc107"/>
      <g stroke="#ffc107" strokeWidth="2">
        {[...Array(8)].map((_, i) => (
          <line key={i} x1="250" y1="30" x2="250" y2="15" transform={`rotate(${i * 45} 250 70)`} />
        ))}
      </g>
      <text x="250" y="75" textAnchor="middle" fontSize="10" fill="#333">Солнце</text>
      
      {/* Стрелка от солнца */}
      <line x1="250" y1="100" x2="250" y2="130" stroke="#ffc107" strokeWidth="3" markerEnd="url(#arrowYellow)"/>
      
      {/* Продуценты (растения) */}
      <g transform="translate(250, 170)">
        <ellipse cx="0" cy="0" rx="60" ry="35" fill="#4caf50"/>
        <text x="0" y="5" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="bold">ПРОДУЦЕНТЫ</text>
        <text x="0" y="18" textAnchor="middle" fontSize="8" fill="#fff">(растения)</text>
      </g>
      {/* Треугольник растений */}
      <path d="M 230 150 L 250 120 L 270 150 Z" fill="#66bb6a"/>
      <rect x="245" y="150" width="10" height="20" fill="#8d6e63"/>
      
      {/* Стрелка направо - консументы */}
      <path d="M 310 170 Q 350 170 380 200" fill="none" stroke="#2196f3" strokeWidth="3" markerEnd="url(#arrowBlue)"/>
      
      {/* Консументы (животные) */}
      <g transform="translate(400, 230)">
        <ellipse cx="0" cy="0" rx="60" ry="35" fill="#2196f3"/>
        <text x="0" y="5" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="bold">КОНСУМЕНТЫ</text>
        <text x="0" y="18" textAnchor="middle" fontSize="8" fill="#fff">(животные)</text>
      </g>
      {/* Силуэт животного */}
      <ellipse cx="400" cy="205" rx="15" ry="10" fill="#64b5f6"/>
      <circle cx="410" cy="200" r="5" fill="#64b5f6"/>
      
      {/* Стрелка вниз - редуценты */}
      <path d="M 400 265 Q 400 300 350 320" fill="none" stroke="#795548" strokeWidth="3" markerEnd="url(#arrowBrown)"/>
      
      {/* Редуценты (бактерии, грибы) */}
      <g transform="translate(250, 330)">
        <ellipse cx="0" cy="0" rx="60" ry="35" fill="#795548"/>
        <text x="0" y="5" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="bold">РЕДУЦЕНТЫ</text>
        <text x="0" y="18" textAnchor="middle" fontSize="8" fill="#fff">(бактерии, грибы)</text>
      </g>
      
      {/* Стрелка налево - к продуцентам */}
      <path d="M 190 330 Q 120 320 100 280 Q 80 240 100 200 Q 120 170 190 170" fill="none" stroke="#4caf50" strokeWidth="3" markerEnd="url(#arrowGreen2)"/>
      
      {/* Минеральные вещества */}
      <text x="70" y="250" fontSize="10" fill="#4caf50" transform="rotate(-90, 70, 250)">Минеральные вещества</text>
      
      {/* Органические вещества */}
      <text x="350" y="195" fontSize="9" fill="#2196f3">Орг. вещества →</text>
      
      {/* CO2 и O2 */}
      <text x="300" y="115" fontSize="9" fill="#666">CO₂</text>
      <path d="M 290 120 Q 260 130 250 145" fill="none" stroke="#666" strokeWidth="1" strokeDasharray="3,2"/>
      
      <text x="200" y="115" fontSize="9" fill="#66bb6a">O₂</text>
      <path d="M 210 120 Q 230 130 240 145" fill="none" stroke="#66bb6a" strokeWidth="1" strokeDasharray="3,2"/>
      
      {/* Определения стрелок */}
      <defs>
        <marker id="arrowYellow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <path d="M0,0 L0,6 L9,3 z" fill="#ffc107"/>
        </marker>
        <marker id="arrowBlue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <path d="M0,0 L0,6 L9,3 z" fill="#2196f3"/>
        </marker>
        <marker id="arrowBrown" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <path d="M0,0 L0,6 L9,3 z" fill="#795548"/>
        </marker>
        <marker id="arrowGreen2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <path d="M0,0 L0,6 L9,3 z" fill="#4caf50"/>
        </marker>
      </defs>
    </svg>
  )
}

// ============================================
// 10. СРАВНЕНИЕ КЛЕТОК
// ============================================
export function CellComparisonSvg() {
  return (
    <svg viewBox="0 0 500 350" className="w-full max-w-lg mx-auto">
      <rect width="500" height="350" fill="#fafff8"/>
      
      {/* Заголовок */}
      <text x="250" y="25" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#2e7d32">Растительная и животная клетки</text>
      
      {/* Растительная клетка */}
      <g transform="translate(80, 100)">
        <rect x="0" y="0" width="140" height="140" fill="#e8f5e9" stroke="#5d4037" strokeWidth="6" rx="5"/>
        <text x="70" y="160" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#2e7d32">Растительная</text>
        
        {/* Вакуоль */}
        <ellipse cx="70" cy="70" rx="45" ry="40" fill="#e3f2fd" stroke="#64b5f6" strokeWidth="1"/>
        
        {/* Ядро */}
        <ellipse cx="100" cy="45" rx="20" ry="18" fill="#fff3e0" stroke="#e65100" strokeWidth="1"/>
        
        {/* Хлоропласты */}
        <ellipse cx="30" cy="50" rx="12" ry="7" fill="#66bb6a" stroke="#388e3c" strokeWidth="1"/>
        <ellipse cx="110" cy="100" rx="12" ry="7" fill="#66bb6a" stroke="#388e3c" strokeWidth="1"/>
        
        {/* Клеточная стенка - подпись */}
        <line x1="-5" y1="10" x2="-30" y2="-10" stroke="#5d4037" strokeWidth="1"/>
        <text x="-70" y="-5" fontSize="8" fill="#5d4037">Клет. стенка ✓</text>
        
        {/* Хлоропласт - подпись */}
        <line x1="30" y1="58" x2="30" y2="80" stroke="#388e3c" strokeWidth="1"/>
        <text x="15" y="92" fontSize="8" fill="#388e3c">Хлоропласты ✓</text>
      </g>
      
      {/* Животная клетка */}
      <g transform="translate(280, 100)">
        <ellipse cx="70" cy="70" rx="65" ry="65" fill="#fce4ec" stroke="#e91e63" strokeWidth="3"/>
        <text x="70" y="160" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#c2185b">Животная</text>
        
        {/* Ядро */}
        <ellipse cx="70" cy="60" rx="25" ry="22" fill="#fff3e0" stroke="#e65100" strokeWidth="1"/>
        <ellipse cx="75" cy="55" rx="8" ry="6" fill="#ffcc80"/>
        
        {/* Центриоли */}
        <g transform="translate(30, 110)">
          <rect x="0" y="0" width="8" height="3" fill="#9c27b0"/>
          <rect x="2" y="-2" width="3" height="8" fill="#9c27b0"/>
        </g>
        
        {/* Митохондрии */}
        <ellipse cx="110" cy="80" rx="15" ry="8" fill="#fff8e1" stroke="#ffc107" strokeWidth="1"/>
        <ellipse cx="40" cy="90" rx="12" ry="6" fill="#fff8e1" stroke="#ffc107" strokeWidth="1"/>
        
        {/* Центриоли - подпись */}
        <line x1="35" y1="105" x2="10" y2="125" stroke="#9c27b0" strokeWidth="1"/>
        <text x="-20" y="138" fontSize="8" fill="#9c27b0">Центриоли ✓</text>
      </g>
      
      {/* Таблица сравнения */}
      <g transform="translate(50, 280)">
        <rect x="0" y="0" width="400" height="60" fill="#f5f5f5" stroke="#ddd" strokeWidth="1"/>
        
        {/* Заголовки */}
        <text x="100" y="15" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#333">Структура</text>
        <text x="230" y="15" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#2e7d32">Растительная</text>
        <text x="350" y="15" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#c2185b">Животная</text>
        
        <line x1="0" y1="20" x2="400" y2="20" stroke="#ddd"/>
        
        {/* Строки */}
        <text x="100" y="35" textAnchor="middle" fontSize="9" fill="#333">Клеточная стенка</text>
        <text x="230" y="35" textAnchor="middle" fontSize="9" fill="#4caf50">✓ Есть</text>
        <text x="350" y="35" textAnchor="middle" fontSize="9" fill="#e91e63">✗ Нет</text>
        
        <text x="100" y="50" textAnchor="middle" fontSize="9" fill="#333">Хлоропласты</text>
        <text x="230" y="50" textAnchor="middle" fontSize="9" fill="#4caf50">✓ Есть</text>
        <text x="350" y="50" textAnchor="middle" fontSize="9" fill="#e91e63">✗ Нет</text>
        
        <text x="100" y="65" textAnchor="middle" fontSize="9" fill="#333">Центриоли</text>
        <text x="230" y="65" textAnchor="middle" fontSize="9" fill="#e91e63">✗ Нет</text>
        <text x="350" y="65" textAnchor="middle" fontSize="9" fill="#4caf50">✓ Есть</text>
      </g>
    </svg>
  )
}

// ============================================
// ЭКСПОРТ ВСЕХ КОМПОНЕНТОВ
// ============================================
export const biologyDiagrams = {
  flower: FlowerStructureSvg,
  leaf: LeafStructureSvg,
  root: RootZonesSvg,
  cell: PlantCellSvg,
  mushroom: MushroomStructureSvg,
  stem: StemStructureSvg,
  soilChart: SoilOrganismsChart,
  photosynthesisGraph: PhotosynthesisGraph,
  nutrientCycle: NutrientCycleSvg,
  cellComparison: CellComparisonSvg,
}
