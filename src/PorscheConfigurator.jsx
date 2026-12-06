import React, { useState, useRef } from 'react';
import './PorscheConfigurator.css';

// ============================================================================
// 1. ИМПОРТЫ КАРТИНОК ИЗ ПАПКИ src/img/ (поменяй имена/расширения под свои)
// ============================================================================
// Главная карусель (5 моделей)
import targaImg from './img/porsche/models/targa.png';
import carreraSImg from './img/porsche/models/carrera-s.png';
import gt3RsImg from './img/porsche/models/gt3-rs.png';
import stImg from './img/porsche/models/st.png';
import dakarImg from './img/porsche/models/dakar.png';

// 8 ракурсов внутри конфигуратора (стрелки < >)
import view1Img from './img/porsche/views/view-1.png';
import view2Img from './img/porsche/views/view-2.png';
import view3Img from './img/porsche/views/view-3.png';
import view4Img from './img/porsche/views/view-4.png';
import view5Img from './img/porsche/views/view-5.png';
import view6Img from './img/porsche/views/view-6.png';
import view7Img from './img/porsche/views/view-7.png';
import view8Img from './img/porsche/views/view-8.png';

// Миниатюры в выезжающих карточках опций
import colorRedImg from './img/porsche/options/color-red.png';
import colorSilverImg from './img/porsche/options/color-silver.png';
import colorGreyImg from './img/porsche/options/color-grey.png';
import wheelClassicImg from './img/porsche/options/wheel-classic.png';
import wheelExclusiveImg from './img/porsche/options/wheel-exclusive.png';
import wheelSpyderImg from './img/porsche/options/wheel-spyder.png';

// Вид спереди для модального окна цены
import front911Img from './img/porsche/front-911.png';
import top911Img from './img/porsche/top-911.png';

const IMAGES = {
    models: {
        targa: targaImg,
        carreraS: carreraSImg,
        gt3Rs: gt3RsImg,
        st: stImg,
        dakar: dakarImg,
    },
    views: [
        view1Img,
        view2Img,
        view3Img,
        view4Img,
        view5Img,
        view6Img,
        view7Img,
        view8Img,
    ],
    options: {
        colorRed: colorRedImg,
        colorSilver: colorSilverImg,
        colorGrey: colorGreyImg,
        wheelClassic: wheelClassicImg,
        wheelExclusive: wheelExclusiveImg,
        wheelSpyder: wheelSpyderImg,
    },
    front911: front911Img,
    top911: top911Img,
};

// ==========================================
// 2. ДАННЫЕ МОДЕЛЕЙ ДЛЯ ГЛАВНОЙ КАРУСЕЛИ
// ==========================================
const PORSCHE_MODELS = [
    {
        id: 'targa-4-gts',
        name: '911 Targa 4 GTS',
        priceFormatted: 'from £ 138,000.00',
        basePrice: 138000,
        optionsSum: 14200,
        image: IMAGES.models.targa,
        specs: {
            models: '911',
            body: ['Targa'],
            transmission: ['Manual', 'PDK'],
            seats: ['2', '4 - 5'],
            drive: ['All wheel drive'],
            fuel: ['Petrol'],
        },
    },
    {
        id: 'carrera-s',
        name: '911 Carrera S',
        priceFormatted: 'from £ 110,000.00',
        basePrice: 110000,
        optionsSum: 15356,
        image: IMAGES.models.carreraS,
        specs: {
            models: '911',
            body: ['Coupe', 'Cabriolet', 'Targa'],
            transmission: ['Manual', 'PDK'],
            seats: ['2'],
            drive: ['All wheel drive'],
            fuel: ['Petrol'],
        },
    },
    {
        id: 'gt3-rs',
        name: '911 GT3 RS',
        priceFormatted: 'from £ 192,600.00',
        basePrice: 192600,
        optionsSum: 18900,
        image: IMAGES.models.gt3Rs,
        specs: {
            models: '911',
            body: ['Coupe'],
            transmission: ['PDK'],
            seats: ['2'],
            drive: ['Rear wheel drive'],
            fuel: ['Petrol'],
        },
    },
    {
        id: '911-st',
        name: '911 S/T',
        priceFormatted: 'from £ 231,600.00',
        basePrice: 231600,
        optionsSum: 12400,
        image: IMAGES.models.st,
        specs: {
            models: '911',
            body: ['Coupe'],
            transmission: ['Manual'],
            seats: ['2'],
            drive: ['Rear wheel drive'],
            fuel: ['Petrol'],
        },
    },
    {
        id: '911-dakar',
        name: '911 Dakar',
        priceFormatted: 'from £ 173,000.00',
        basePrice: 173000,
        optionsSum: 16500,
        image: IMAGES.models.dakar,
        specs: {
            models: '911',
            body: ['Coupe'],
            transmission: ['PDK'],
            seats: ['2'],
            drive: ['All wheel drive'],
            fuel: ['Petrol'],
        },
    },
];

// ==========================================
// КАТЕГОРИИ ВНИЗУ (открываются ТОЛЬКО colours и wheels)
// ==========================================
const BOTTOM_CATEGORIES = [
    { id: 'colours', label: 'Colours', interactive: true },
    { id: 'wheels', label: 'Wheels', interactive: true },
    { id: 'materials', label: 'Materials', interactive: false },
    { id: 'seats', label: 'Seats', interactive: false },
    { id: 'options', label: 'Options', interactive: false },
    { id: 'technology', label: 'Technology', interactive: false },
    { id: 'packages', label: 'Packages', interactive: false },
    { id: 'accessories', label: 'Accessories', interactive: false },
];

// Статичное содержимое карточек строго как на макете
const CONFIG_CARDS = [
    {
        id: 'colours',
        title: 'Exterior Colours',
        priceChip: '+2,207',
        interactive: true,
        items: [
            { id: 'red', label: 'Carmine Red', img: IMAGES.options.colorRed, pos: 'side' },
            { id: 'silver', label: 'Ice Grey Metallic', img: IMAGES.options.colorSilver, pos: 'center' },
            { id: 'grey', label: 'Arctic Grey', img: IMAGES.options.colorGrey, pos: 'side' },
        ],
    },
    {
        id: 'wheels',
        title: 'Wheels',
        priceChip: '+1,931',
        interactive: true,
        items: [
            { id: 'classic', label: 'Carrera Classic wheels', img: IMAGES.options.wheelClassic, pos: 'side' },
            { id: 'exclusive', label: 'Carrera Exclusive Design Wheels', img: IMAGES.options.wheelExclusive, pos: 'center' },
            { id: 'spyder', label: 'Spyder Design wheels', img: IMAGES.options.wheelSpyder, pos: 'side' },
        ],
    },
    {
        id: 'materials',
        title: 'Interior Colours & Materials',
        priceChip: '+7,613',
        interactive: false,
        items: [
            {
                id: 'beige',
                label: 'Beige leather',
                swatch: 'linear-gradient(180deg, #c2beb9 50%, #e7e4e0 50%)',
                pos: 'far-left',
            },
            {
                id: 'crayon',
                label: 'Crayon two-tone leather',
                swatch: 'linear-gradient(180deg, #8b8d91 50%, #e2e3e5 50%)',
                pos: 'side',
            },
            {
                id: 'heritage',
                label: 'Heritage Design Classic leather',
                swatch: 'linear-gradient(180deg, #111111 49%, #9d6638 49%)',
                pos: 'center',
            },
            {
                id: 'bordeaux',
                label: 'Bordeaux Red leather',
                swatch: '#b28f93',
                stitched: true,
                pos: 'side',
            },
            {
                id: 'truffle',
                label: 'Truffle Brown leather',
                swatch: '#c8c5c3',
                stitched: true,
                pos: 'far-right',
            },
        ],
    },
];

const ALL_MODELS_LIST = ['718', '911', 'Taycan', 'Panamera', 'Macan', 'Cayenne'];
const ALL_BODY_LIST = ['Coupe', 'Cabriolet', 'Targa', 'Roadster', 'SUV', 'Sport Turismo', 'Cross Turismo'];
const ALL_TRANS_LIST = ['Manual', 'Tiptronic', 'PDK', '2-speed transmission', '1-speed transmission'];
const ALL_SEATS_LIST = ['2', '4 - 5'];
const ALL_DRIVE_LIST = ['Rear wheel drive', 'All wheel drive'];
const ALL_FUEL_LIST = ['Petrol', 'Hybrid', 'Electric'];

// Заглушка-силуэт, если PNG ещё не подложен
const PorscheFallbackImg = ({ src, alt, className, label }) => {
    const [failed, setFailed] = useState(false);

    if (!failed && src) {
        return (
            <img
                src={src}
                alt={alt}
                className={className}
                draggable="false"
                onError={() => setFailed(true)}
            />
        );
    }

    return (
        <div className={`porsche-svg-fallback ${className || ''}`}>
            <svg viewBox="0 0 800 260" width="100%" height="100%">
                <ellipse cx="400" cy="222" rx="340" ry="18" fill="rgba(0,0,0,0.14)" />
                <path
                    d="M85,178 C85,148 125,132 195,122 L310,74 C375,56 495,58 565,86 L675,128 C725,138 745,158 745,182 L732,198 L95,198 Z"
                    fill="#d4d6da"
                    stroke="#9ca3af"
                    strokeWidth="2"
                />
                <path
                    d="M318,80 C378,64 485,66 550,90 L638,125 L235,126 Z"
                    fill="#374151"
                />
                <circle cx="205" cy="195" r="38" fill="#1f2937" stroke="#6b7280" strokeWidth="5" />
                <circle cx="205" cy="195" r="20" fill="#e5e7eb" />
                <circle cx="605" cy="195" r="38" fill="#1f2937" stroke="#6b7280" strokeWidth="5" />
                <circle cx="605" cy="195" r="20" fill="#e5e7eb" />
            </svg>
            {label && <span className="fallback-badge">{label}</span>}
        </div>
    );
};

export default function PorscheConfigurator() {
    // Состояния главного экрана и карусели моделей
    const [screen, setScreen] = useState('overview');
    const [modelIndex, setModelIndex] = useState(1);
    const [dragOffset, setDragOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const dragStartX = useRef(0);
    const didDragRef = useRef(false);

    // Состояния конфигуратора и ракурсов
    const [viewIndex, setViewIndex] = useState(0);
    const [slideDir, setSlideDir] = useState('next');
    // Может быть только 'colours', 'wheels' или null
    const [activeDrawer, setActiveDrawer] = useState(null);
    const [priceModalOpen, setPriceModalOpen] = useState(false);

    // Свайп между Colours и Wheels
    const [drawerDragOffset, setDrawerDragOffset] = useState(0);
    const [isDrawerDragging, setIsDrawerDragging] = useState(false);
    const drawerDragStartX = useRef(0);
    const drawerDidDragRef = useRef(false);

    const selectedModel = PORSCHE_MODELS[modelIndex];
    const totalPrice = selectedModel.basePrice + selectedModel.optionsSum;
    const activeCardIndex = activeDrawer === 'colours' ? 0 : activeDrawer === 'wheels' ? 1 : -1;

    const formatGBP = (num) =>
        `£${num.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    // Свайп на главной
    const handleOverviewPointerDown = (e) => {
        setIsDragging(true);
        didDragRef.current = false;
        dragStartX.current = e.clientX;
    };

    const handleOverviewPointerMove = (e) => {
        if (!isDragging) return;
        const dx = e.clientX - dragStartX.current;
        if (Math.abs(dx) > 6) didDragRef.current = true;
        setDragOffset(dx);
    };

    const handleOverviewPointerUp = () => {
        if (!isDragging) return;
        setIsDragging(false);

        if (dragOffset < -70 && modelIndex < PORSCHE_MODELS.length - 1) {
            setModelIndex((prev) => prev + 1);
        } else if (dragOffset > 70 && modelIndex > 0) {
            setModelIndex((prev) => prev - 1);
        }
        setDragOffset(0);
    };

    const openCarConfigurator = (idx) => {
        if (didDragRef.current) return;
        if (idx !== modelIndex) {
            setModelIndex(idx);
            return;
        }

        // Открываем конфигуратор ТОЛЬКО для 911 Carrera S
        if (PORSCHE_MODELS[idx].id !== 'carrera-s') return;

        setViewIndex(0);
        setActiveDrawer(null);
        setPriceModalOpen(false);
        setScreen('configurator');
    };

    // Стрелки 8 ракурсов
    const handleNextView = () => {
        setSlideDir('next');
        setViewIndex((prev) => (prev + 1) % IMAGES.views.length);
    };

    const handlePrevView = () => {
        setSlideDir('prev');
        setViewIndex((prev) => (prev - 1 + IMAGES.views.length) % IMAGES.views.length);
    };

    // Открываем ТОЛЬКО colours и wheels
    const toggleCategoryDrawer = (cat) => {
        if (!cat.interactive) return;
        setActiveDrawer((prev) => (prev === cat.id ? null : cat.id));
    };

    const handleDrawerPointerDown = (e) => {
        setIsDrawerDragging(true);
        drawerDidDragRef.current = false;
        drawerDragStartX.current = e.clientX;
    };

    const handleDrawerPointerMove = (e) => {
        if (!isDrawerDragging) return;
        const dx = e.clientX - drawerDragStartX.current;
        if (Math.abs(dx) > 6) drawerDidDragRef.current = true;
        setDrawerDragOffset(dx);
    };

    const handleDrawerPointerUp = () => {
        if (!isDrawerDragging) return;
        setIsDrawerDragging(false);

        if (drawerDragOffset < -60 && activeCardIndex === 0) {
            setActiveDrawer('wheels');
        } else if (drawerDragOffset > 60 && activeCardIndex === 1) {
            setActiveDrawer('colours');
        }
        setDrawerDragOffset(0);
    };
    const isInteriorView = screen === 'configurator' && viewIndex >= 6;

    return (
        <div className={`porsche-app ${isInteriorView ? 'has-interior-bg' : ''}`}>
            {/* ВЕРХНЯЯ ШАПКА */}
            <header className="porsche-topbar">
                <button type="button" className="burger-btn" aria-label="Menu">
                    <span />
                    <span />
                    <span />
                </button>

                <PorscheLogo />

                <div className="topbar-right">
                    <button type="button" className="user-circle-btn" aria-label="Account">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                        </svg>
                    </button>
                    <button type="button" className="find-center-pill">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polygon points="3 11 22 2 13 21 11 13 3 11" />
                        </svg>
                        <span>Find Porsche Center</span>
                    </button>
                </div>
            </header>

            {/* ЭКРАН 1: MODEL OVERVIEW */}
            {screen === 'overview' && (
                <main className="overview-screen">
                    <div className="overview-heading">
                        <span className="overview-subtitle">Model overview</span>
                        <h1 className="overview-title">{selectedModel.name}</h1>
                        <p className="overview-price">{selectedModel.priceFormatted}</p>
                    </div>

                    <div
                        className="overview-carousel-viewport"
                        onPointerDown={handleOverviewPointerDown}
                        onPointerMove={handleOverviewPointerMove}
                        onPointerUp={handleOverviewPointerUp}
                        onPointerCancel={handleOverviewPointerUp}
                    >
                        <div
                            className="overview-carousel-track"
                            style={{
                                transform: `translate3d(calc(50vw - (var(--slide-w) / 2) - (${modelIndex} * var(--slide-w)) + ${dragOffset}px), 0, 0)`,
                                transition: isDragging ? 'none' : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                            }}
                        >
                            {PORSCHE_MODELS.map((car, idx) => {
                                const isCenter = idx === modelIndex;
                                const isConfigurable = isCenter && car.id === 'carrera-s';
                                return (
                                    <div
                                        key={car.id}
                                        className={`overview-slide ${isCenter ? 'is-center' : 'is-side'} ${isConfigurable ? 'is-clickable' : ''
                                            }`}
                                        onClick={() => openCarConfigurator(idx)}
                                    >
                                        <PorscheFallbackImg
                                            src={car.image}
                                            alt={car.name}
                                            className="overview-car-img"
                                            label={car.name}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="overview-specs-grid">
                        <div className="spec-col">
                            <h4>Models</h4>
                            <ul>
                                {ALL_MODELS_LIST.map((m) => {
                                    const active = selectedModel.specs.models === m;
                                    return (
                                        <li key={m} className={active ? 'active' : 'muted'}>
                                            {!active && <span className="plus">+</span>}
                                            {m}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        <div className="spec-col">
                            <h4>Body Design</h4>
                            <ul>
                                {ALL_BODY_LIST.map((b) => {
                                    const active = selectedModel.specs.body.includes(b);
                                    return (
                                        <li key={b} className={active ? 'active' : 'muted'}>
                                            {!active && <span className="plus">+</span>}
                                            {b}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        <div className="spec-col">
                            <h4>Transmission</h4>
                            <ul>
                                {ALL_TRANS_LIST.map((t) => {
                                    const active = selectedModel.specs.transmission.includes(t);
                                    return (
                                        <li key={t} className={active ? 'active' : 'muted'}>
                                            {!active && <span className="plus">+</span>}
                                            {t}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        <div className="spec-col">
                            <h4>Seats</h4>
                            <ul>
                                {ALL_SEATS_LIST.map((s) => {
                                    const active = selectedModel.specs.seats.includes(s);
                                    return (
                                        <li key={s} className={active ? 'active' : 'muted'}>
                                            {!active && <span className="plus">+</span>}
                                            {s}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        <div className="spec-col">
                            <h4>Drive</h4>
                            <ul>
                                {ALL_DRIVE_LIST.map((d) => {
                                    const active = selectedModel.specs.drive.includes(d);
                                    return (
                                        <li key={d} className={active ? 'active' : 'muted'}>
                                            {!active && <span className="plus">+</span>}
                                            {d}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        <div className="spec-col">
                            <h4>Fuel Type</h4>
                            <ul>
                                {ALL_FUEL_LIST.map((f) => {
                                    const active = selectedModel.specs.fuel.includes(f);
                                    return (
                                        <li key={f} className={active ? 'active' : 'muted'}>
                                            {!active && <span className="plus">+</span>}
                                            {f}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                </main>
            )}

            {/* ЭКРАН 2: ВНУТРИ КОНФИГУРАТОРА */}
            {screen === 'configurator' && (
                <main className="config-screen">
                    <div className="config-subbar">
                        <button
                            type="button"
                            className="back-overview-btn"
                            onClick={() => setScreen('overview')}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                                <path d="M19 12H5M11 6l-6 6 6 6" />
                            </svg>
                            <span>Model overview</span>
                        </button>

                        <h1 className="config-model-title">{selectedModel.name}</h1>

                        <div className="save-config-static">
                            <span>Save configuration</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                                <path d="M12 3v12M8 7l4-4 4 4M4 17v3h16v-3" />
                            </svg>
                        </div>
                    </div>

                    <div className="config-stage">
                        <button
                            type="button"
                            className="stage-arrow-btn left"
                            onClick={handlePrevView}
                            aria-label="Previous angle"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>

                        <div className="stage-car-frame">
                            <div
                                key={viewIndex}
                                className={`stage-car-anim ${slideDir === 'next' ? 'slide-from-right' : 'slide-from-left'}`}
                            >
                                <PorscheFallbackImg
                                    src={IMAGES.views[viewIndex]}
                                    alt={`${selectedModel.name} view ${viewIndex + 1}`}
                                    className={`config-car-img ${viewIndex >= 6 ? 'is-interior' : 'is-exterior'}`}
                                    label={`${selectedModel.name} — Ракурс ${viewIndex + 1} / 8`}
                                />
                            </div>
                        </div>

                        <button
                            type="button"
                            className="stage-arrow-btn right"
                            onClick={handleNextView}
                            aria-label="Next angle"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>
                    </div>

                    {/* Выезжающая карусель карточек (ТОЛЬКО Colours и Wheels) */}
                    {activeDrawer && (activeDrawer === 'colours' || activeDrawer === 'wheels') && (
                        <div className="cards-drawer-overlay" onClick={() => setActiveDrawer(null)}>
                            <div
                                className="cards-drawer-viewport"
                                onClick={(e) => e.stopPropagation()}
                                onPointerDown={handleDrawerPointerDown}
                                onPointerMove={handleDrawerPointerMove}
                                onPointerUp={handleDrawerPointerUp}
                                onPointerCancel={handleDrawerPointerUp}
                            >
                                <div
                                    className="cards-drawer-track"
                                    style={{
                                        transform: `translate3d(calc(50vw - (var(--opt-card-w) / 2) - (${activeCardIndex} * (var(--opt-card-w) + var(--opt-card-gap))) + ${drawerDragOffset}px), 0, 0)`,
                                        transition: isDrawerDragging
                                            ? 'none'
                                            : 'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1)',
                                    }}
                                >
                                    {CONFIG_CARDS.map((card) => {
                                        const isFocused = card.id === activeDrawer;

                                        return (
                                            <div
                                                key={card.id}
                                                className={`option-card ${isFocused ? 'is-focused' : 'is-side'} ${!card.interactive ? 'is-locked' : ''
                                                    }`}
                                                onClick={() => {
                                                    if (!drawerDidDragRef.current && card.interactive) {
                                                        setActiveDrawer(card.id);
                                                    }
                                                }}
                                            >
                                                <div className="option-card-header">
                                                    <span className="option-card-title">{card.title}</span>
                                                    <span className="price-chip">{card.priceChip}</span>
                                                </div>

                                                <div className={`option-showcase showcase-${card.id}`}>
                                                    {card.items.map((item) => (
                                                        <div key={item.id} className={`showcase-item pos-${item.pos}`}>
                                                            <div className="showcase-visual">
                                                                {item.img && (
                                                                    <img
                                                                        src={item.img}
                                                                        alt={item.label}
                                                                        draggable="false"
                                                                        onError={(e) => (e.target.style.display = 'none')}
                                                                    />
                                                                )}
                                                                {item.type === 'wheel' && (
                                                                    <span className="wheel-circle" />
                                                                )}
                                                                {item.swatch && (
                                                                    <span
                                                                        className={`leather-swatch ${item.stitched ? 'is-stitched' : ''}`}
                                                                        style={{ background: item.swatch }}
                                                                    />
                                                                )}
                                                            </div>
                                                            <span className="showcase-label">{item.label}</span>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="card-check-badge">✓</div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Нижняя панель */}
                    <footer className="config-bottombar">
                        <div className="tech-data-pill">
                            <span>Technical Data</span>
                            <svg width="18" height="10" viewBox="0 0 36 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M2 12h32M6 12l4-6h14l6 6" />
                            </svg>
                        </div>

                        <nav className="category-icons-row">
                            {BOTTOM_CATEGORIES.map((cat) => {
                                const isActive = activeDrawer === cat.id;
                                return (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        disabled={!cat.interactive}
                                        className={`cat-icon-item ${isActive ? 'active' : ''} ${!cat.interactive ? 'is-disabled' : ''
                                            }`}
                                        onClick={() => toggleCategoryDrawer(cat)}
                                    >
                                        <span className="cat-circle">
                                            <CategorySvg id={cat.id} />
                                        </span>
                                        <span className="cat-label">{cat.label}</span>
                                    </button>
                                );
                            })}
                        </nav>

                        <button
                            type="button"
                            className="total-price-box"
                            onClick={() => setPriceModalOpen(true)}
                        >
                            <span className="total-price-caption">Total Price</span>
                            <span className="total-price-amount">{formatGBP(totalPrice)}</span>
                        </button>
                    </footer>

                    {/* Модалка цены */}
                    {priceModalOpen && (
                        <div className="price-modal-backdrop" onClick={() => setPriceModalOpen(false)}>
                            <div className="price-modal-card" onClick={(e) => e.stopPropagation()}>
                                <button
                                    type="button"
                                    className="modal-close-x"
                                    onClick={() => setPriceModalOpen(false)}
                                    aria-label="Close"
                                >
                                    ✕
                                </button>

                                <div className="modal-hero-911">
                                    <div className="modal-bg-911">911</div>
                                    <PorscheFallbackImg
                                        src={IMAGES.front911}
                                        alt="911 Front"
                                        className="modal-front-car"
                                        label="Front 911 PNG"
                                    />
                                </div>

                                <div className="modal-price-details">
                                    <h3>Price information</h3>
                                    <div className="price-row muted">
                                        <span>Base Price</span>
                                        <span>{formatGBP(selectedModel.basePrice)}</span>
                                    </div>
                                    <div className="price-row muted border-bottom">
                                        <span>Sum of selected options</span>
                                        <span>{formatGBP(selectedModel.optionsSum)}</span>
                                    </div>
                                    <div className="price-row total">
                                        <span>Total Price</span>
                                        <span>{formatGBP(totalPrice)}</span>
                                    </div>
                                </div>

                                <div className="modal-bottom-actions">
                                    <span className="modal-link-static">
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                                            <polygon points="3 11 22 2 13 21 11 13 3 11" />
                                        </svg>
                                        <span>Find Porsche Center</span>
                                    </span>

                                    <span className="modal-link-static">
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                                            <path d="M12 15V3M8 11l4 4 4-4M4 17v3h16v-3" />
                                        </svg>
                                        <span>Save configuration</span>
                                    </span>

                                    <div className="modal-order-pill">
                                        <span>Order Now</span>
                                        <img
                                            src={IMAGES.top911}
                                            alt="Porsche 911 top view"
                                            className="order-btn-car-img"
                                            draggable="false"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            )}
        </div>
    );
}

function PorscheLogo() {
    return (
        <svg
            className="porsche-wordmark-svg"
            viewBox="0 0 670 54"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="PORSCHE"
        >
            {/* P */}
            <path
                d="M4 50V10C4 6.68629 6.68629 4 10 4H72C78.6274 4 84 9.37258 84 16V24C84 30.6274 78.6274 36 72 36H14V50H4ZM14 13V27H69C71.7614 27 74 24.7614 74 22V18C74 15.2386 71.7614 13 69 13H14Z"
                fill="currentColor"
            />
            {/* O */}
            <path
                d="M112 4H170C176.627 4 182 9.37258 182 16V38C182 44.6274 176.627 50 170 50H112C105.373 50 100 44.6274 100 38V16C100 9.37258 105.373 4 112 4ZM110 18V36C110 38.7614 112.239 41 115 41H167C169.761 41 172 38.7614 172 36V18C172 15.2386 169.761 13 167 13H115C112.239 13 110 15.2386 110 18Z"
                fill="currentColor"
            />
            {/* R */}
            <path
                d="M198 50V10C198 6.68629 200.686 4 204 4H266C272.627 4 278 9.37258 278 16V23C278 28.8 273.88 33.64 268.4 34.76L279 50H266.5L256.5 35.5H208V50H198ZM208 13V26.5H263C265.761 26.5 268 24.2614 268 21.5V18C268 15.2386 265.761 13 263 13H208Z"
                fill="currentColor"
            />
            {/* S */}
            <path
                d="M306 4H374V13H309C306.239 13 304 15.2386 304 18C304 20.7614 306.239 23 309 23H362C368.627 23 374 28.3726 374 35V38C374 44.6274 368.627 50 362 50H294V41H359C361.761 41 364 38.7614 364 36C364 33.2386 361.761 31 359 31H306C299.373 31 294 25.6274 294 19V16C294 9.37258 299.373 4 306 4Z"
                fill="currentColor"
            />
            {/* C */}
            <path
                d="M402 4H468V13H405C402.239 13 400 15.2386 400 18V36C400 38.7614 402.239 41 405 41H468V50H402C395.373 50 390 44.6274 390 38V16C390 9.37258 395.373 4 402 4Z"
                fill="currentColor"
            />
            {/* H */}
            <path
                d="M484 4H494V22.5H554V4H564V50H554V31.5H494V50H484V4Z"
                fill="currentColor"
            />
            {/* E */}
            <path
                d="M592 4H666V13H595C592.239 13 590 15.2386 590 18V22.5H660V31.5H590V36C590 38.7614 592.239 41 595 41H666V50H592C585.373 50 580 44.6274 580 38V16C580 9.37258 585.373 4 592 4Z"
                fill="currentColor"
            />
        </svg>
    );
}

function CategorySvg({ id }) {
    switch (id) {
        case 'colours':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                </svg>
            );
        case 'wheels':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
                </svg>
            );
        case 'materials':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                    <polyline points="2 12 12 17 22 12" />
                </svg>
            );
        case 'seats':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M7 18v-6a3 3 0 0 1 3-3h1l2-5h3l-1 6h2a2 2 0 0 1 2 2v6H7z" />
                </svg>
            );
        case 'options':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="2" />
                    <path d="M12 3v7M5 16l5-3M19 16l-5-3" />
                </svg>
            );
        case 'technology':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <rect x="4" y="6" width="16" height="12" rx="2" />
                    <path d="M9 6V3M15 6V3M9 21v-3M15 21v-3" />
                </svg>
            );
        case 'packages':
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 8v8M8 12h8" />
                </svg>
            );
        default:
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M6 7h12l1 13H5L6 7z" />
                    <path d="M9 7V5a3 3 0 0 1 6 0v2" />
                </svg>
            );
    }
}