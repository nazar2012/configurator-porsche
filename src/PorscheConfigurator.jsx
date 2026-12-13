import React, { useState, useRef, useEffect } from 'react';
import driftSoundFile from './img/porsche/drift.mp3';
import './PorscheConfigurator.css';

// ============================================================================
// 1. ИМПОРТЫ КАРТИНОК ИЗ ПАПКИ src/img/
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

import redView1 from './img/porsche/views/view-1-red.jpeg';
import redView2 from './img/porsche/views/view-2-red.jpeg';
import redView3 from './img/porsche/views/view-3-red.jpeg';
import redView4 from './img/porsche/views/view-4-red.jpeg';
import redView5 from './img/porsche/views/view-5-red.jpeg';
import redView6 from './img/porsche/views/view-6-red.jpeg';

import greyView1 from './img/porsche/views/view-1-grey.jpeg';
import greyView2 from './img/porsche/views/view-2-grey.jpeg';
import greyView3 from './img/porsche/views/view-3-grey.jpeg';
import greyView4 from './img/porsche/views/view-4-grey.jpeg';
import greyView5 from './img/porsche/views/view-5-grey.jpeg';
import greyView6 from './img/porsche/views/view-6-grey.jpeg';

// Миниатюры в выезжающих карточках опций
import colorRedImg from './img/porsche/options/color-red.jpeg';
import colorSilverImg from './img/porsche/options/color-silver.png';
import colorGreyImg from './img/porsche/options/color-grey.jpeg';
import wheelClassicImg from './img/porsche/options/wheel-classic.png';
import wheelExclusiveImg from './img/porsche/options/wheel-exclusive.png';
import wheelSpyderImg from './img/porsche/options/wheel-spyder.png';

// Классические диски (1, 3, 4 ракурсы)
import classicSilver1 from './img/porsche/views/view-1-classic.jpeg';
import classicSilver3 from './img/porsche/views/view-3-classic.jpeg';
import classicSilver4 from './img/porsche/views/view-4-classic.jpeg';

import classicRed1 from './img/porsche/views/view-1-red-classic.jpeg';
import classicRed3 from './img/porsche/views/view-3-red-classic.jpeg';
import classicRed4 from './img/porsche/views/view-4-red-classic.jpeg';

import classicGrey1 from './img/porsche/views/view-1-grey-classic.jpeg';
import classicGrey3 from './img/porsche/views/view-3-grey-classic.jpeg';
import classicGrey4 from './img/porsche/views/view-4-grey-classic.jpeg';

// Диски Spyder Design (1, 3, 4 ракурсы)
import spyderSilver1 from './img/porsche/views/view-1-spyder.jpeg';
import spyderSilver3 from './img/porsche/views/view-3-spyder.png';
import spyderSilver4 from './img/porsche/views/view-4-spyder.jpeg';

import spyderRed1 from './img/porsche/views/view-1-red-spyder.jpeg';
import spyderRed3 from './img/porsche/views/view-3-red-spyder.jpeg';
import spyderRed4 from './img/porsche/views/view-4-red-spyder.jpeg';

import spyderGrey1 from './img/porsche/views/view-1-grey-spyder.jpeg';
import spyderGrey3 from './img/porsche/views/view-3-grey-spyder.jpeg';
import spyderGrey4 from './img/porsche/views/view-4-grey-spyder.jpeg';

// Варианты цвета салона (базовые сиденья Adaptive 18-way — 7 и 8 ракурсы)
import beigeView7 from './img/porsche/views/view-7-beige.jpeg';
import beigeView8 from './img/porsche/views/view-8-beige.jpeg';

import crayonView7 from './img/porsche/views/view-7-crayon.jpeg';
import crayonView8 from './img/porsche/views/view-8-crayon.jpeg';

import bordeauxView7 from './img/porsche/views/view-7-bordeaux.jpeg';
import bordeauxView8 from './img/porsche/views/view-8-bordeaux.jpeg';

import truffleView7 from './img/porsche/views/view-7-truffle.jpeg';
import truffleView8 from './img/porsche/views/view-8-truffle.jpeg';

// Full Bucket Seats (Carbon):
import heritageFullBucket8 from './img/porsche/views/view-8-full-bucket.jpeg';
import beigeFullBucket8 from './img/porsche/views/view-8-beige-full-bucket.jpeg';
import crayonFullBucket8 from './img/porsche/views/view-8-crayon-full-bucket.jpeg';
import bordeauxFullBucket8 from './img/porsche/views/view-8-bordeaux-full-bucket.jpeg';
import truffleFullBucket8 from './img/porsche/views/view-8-truffle-full-bucket.jpeg';

// Folding Bucket Seats:
import heritageFoldingBucket8 from './img/porsche/views/view-8-folding-bucket.jpeg';
import beigeFoldingBucket8 from './img/porsche/views/view-8-beige-folding-bucket.jpeg';
import crayonFoldingBucket8 from './img/porsche/views/view-8-crayon-folding-bucket.jpeg';
import bordeauxFoldingBucket8 from './img/porsche/views/view-8-bordeaux-folding-bucket.jpeg';
import truffleFoldingBucket8 from './img/porsche/views/view-8-truffle-folding-bucket.jpeg';

// Вид спереди и сверху для модального окна цены и дрифта
import front911Img from './img/porsche/front-911.png';
import top911Img from './img/porsche/top-911.png';
import top911RedImg from './img/porsche/top-911-red.png';
import top911GreyImg from './img/porsche/top-911-grey.png';

import seatFullBucketImg from './img/porsche/options/seat-full-bucket.png';
import seatAdaptive18Img from './img/porsche/options/seat-adaptive-18.png';
import seatFoldingBucketImg from './img/porsche/options/seat-folding-bucket.png';

// Миниатюры для карточки Options (карбоновый капот)
import optionHoodStandardImg from './img/porsche/options/hood-standard.jpeg';
import optionHoodCarbonImg from './img/porsche/options/hood-carbon.jpeg';

// View 2 (индекс 1) — 3 фото по цветам
import carbonHoodSilver2 from './img/porsche/views/hood/view-2-carbon-hood.jpeg';
import carbonHoodRed2 from './img/porsche/views/hood/view-2-red-carbon-hood.jpeg';
import carbonHoodGrey2 from './img/porsche/views/hood/view-2-grey-carbon-hood.jpeg';

// View 6 (индекс 5) — 3 фото по цветам
import carbonHoodSilver6 from './img/porsche/views/hood/view-6-carbon-hood.jpeg';
import carbonHoodRed6 from './img/porsche/views/hood/view-6-red-carbon-hood.jpeg';
import carbonHoodGrey6 from './img/porsche/views/hood/view-6-grey-carbon-hood.jpeg';

// View 3 (индекс 2) — 9 фото (3 цвета × 3 вида дисков)
import carbonHoodSilver3Exclusive from './img/porsche/views/hood/view-3-carbon-hood.jpeg';
import carbonHoodSilver3Classic from './img/porsche/views/hood/view-3-classic-carbon-hood.jpeg';
import carbonHoodSilver3Spyder from './img/porsche/views/hood/view-3-spyder-carbon-hood.jpeg';

import carbonHoodRed3Exclusive from './img/porsche/views/hood/view-3-red-carbon-hood.jpeg';
import carbonHoodRed3Classic from './img/porsche/views/hood/view-3-red-classic-carbon-hood.jpeg';
import carbonHoodRed3Spyder from './img/porsche/views/hood/view-3-red-spyder-carbon-hood.jpeg';

import carbonHoodGrey3Exclusive from './img/porsche/views/hood/view-3-grey-carbon-hood.jpeg';
import carbonHoodGrey3Classic from './img/porsche/views/hood/view-3-grey-classic-carbon-hood.jpeg';
import carbonHoodGrey3Spyder from './img/porsche/views/hood/view-3-grey-spyder-carbon-hood.jpeg';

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
    redViews: [
        redView1,
        redView2,
        redView3,
        redView4,
        redView5,
        redView6,
    ],
    greyViews: [
        greyView1,
        greyView2,
        greyView3,
        greyView4,
        greyView5,
        greyView6,
    ],
    options: {
        colorRed: colorRedImg,
        colorSilver: colorSilverImg,
        colorGrey: colorGreyImg,
        wheelClassic: wheelClassicImg,
        wheelExclusive: wheelExclusiveImg,
        wheelSpyder: wheelSpyderImg,
        seatFullBucket: seatFullBucketImg,
        seatAdaptive18: seatAdaptive18Img,
        seatFoldingBucket: seatFoldingBucketImg,
        hoodStandard: optionHoodStandardImg,
        hoodCarbon: optionHoodCarbonImg,
    },
    carbonHoodViewsByColor: {
        silver: {
            view2: carbonHoodSilver2,
            view6: carbonHoodSilver6,
            view3ByWheel: {
                exclusive: carbonHoodSilver3Exclusive,
                classic: carbonHoodSilver3Classic,
                spyder: carbonHoodSilver3Spyder,
            },
        },
        red: {
            view2: carbonHoodRed2,
            view6: carbonHoodRed6,
            view3ByWheel: {
                exclusive: carbonHoodRed3Exclusive,
                classic: carbonHoodRed3Classic,
                spyder: carbonHoodRed3Spyder,
            },
        },
        grey: {
            view2: carbonHoodGrey2,
            view6: carbonHoodGrey6,
            view3ByWheel: {
                exclusive: carbonHoodGrey3Exclusive,
                classic: carbonHoodGrey3Classic,
                spyder: carbonHoodGrey3Spyder,
            },
        },
    },
    front911: front911Img,
    top911: top911Img,
    top911ByColor: {
        silver: top911Img,
        red: top911RedImg,
        grey: top911GreyImg,
    },
    wheelViewsByColor: {
        classic: {
            silver: {
                0: classicSilver1,
                2: classicSilver3,
                3: classicSilver4,
            },
            red: {
                0: classicRed1,
                2: classicRed3,
                3: classicRed4,
            },
            grey: {
                0: classicGrey1,
                2: classicGrey3,
                3: classicGrey4,
            },
        },
        spyder: {
            silver: {
                0: spyderSilver1,
                2: spyderSilver3,
                3: spyderSilver4,
            },
            red: {
                0: spyderRed1,
                2: spyderRed3,
                3: spyderRed4,
            },
            grey: {
                0: spyderGrey1,
                2: spyderGrey3,
                3: spyderGrey4,
            },
        },
    },
    // Базовые ракурсы салона (Adaptive Sports Seats Plus 18-way)
    interiorViewsById: {
        beige: [beigeView7, beigeView8],
        crayon: [crayonView7, crayonView8],
        heritage: [view7Img, view8Img],
        bordeaux: [bordeauxView7, bordeauxView8],
        truffle: [truffleView7, truffleView8],
    },

    seat8ViewByInteriorAndSeat: {
        'full-bucket': {
            beige: beigeFullBucket8, // замени на beigeFullBucket8
            crayon: crayonFullBucket8, // замени на crayonFullBucket8
            heritage: heritageFullBucket8, // замени на heritageFullBucket8
            bordeaux: bordeauxFullBucket8, // замени на bordeauxFullBucket8
            truffle: truffleFullBucket8, // замени на truffleFullBucket8
        },
        'folding-bucket': {
            beige: beigeFoldingBucket8, // замени на beigeFoldingBucket8
            crayon: crayonFoldingBucket8, // замени на crayonFoldingBucket8
            heritage: heritageFoldingBucket8, // замени на heritageFoldingBucket8
            bordeaux: bordeauxFoldingBucket8, // замени на bordeauxFoldingBucket8
            truffle: truffleFoldingBucket8, // замени на truffleFoldingBucket8
        },
    },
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

// Доплата за цвета кузова, диски, отделку салона и сиденья
const COLOR_PRICES = {
    silver: 0,
    red: 2207,
    grey: 0,
};

const WHEEL_PRICES = {
    exclusive: 0,
    classic: 1931,
    spyder: 2560,
};

const INTERIOR_PRICES = {
    beige: 3250,
    crayon: 3680,
    heritage: 0,
    bordeaux: 3420,
    truffle: 4150,
};

const SEAT_PRICES = {
    'adaptive-18': 0,
    'full-bucket': 4210,
    'folding-bucket': 3580,
};

const OPTION_HOOD_PRICES = {
    standard: 0,
    carbon: 3450,
};

// ==========================================
// КАТЕГОРИИ ВНИЗУ (открываются Colours, Wheels, Materials и Seats)
// ==========================================
const BOTTOM_CATEGORIES = [
    { id: 'colours', label: 'Colours', interactive: true },
    { id: 'wheels', label: 'Wheels', interactive: true },
    { id: 'materials', label: 'Materials', interactive: true },
    { id: 'seats', label: 'Seats', interactive: true },
    { id: 'options', label: 'Options', interactive: true },
    { id: 'technology', label: 'Technology', interactive: false },
    { id: 'packages', label: 'Packages', interactive: false },
    { id: 'accessories', label: 'Accessories', interactive: false },
];

export const CATEGORY_ICONS = {
    colours: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9.5 4.5L16.5 11.5L11 17L4 10L9.5 4.5Z" />
            <path d="M7.5 6.5L11.5 2.5" />
            <path d="M18.5 14C18.5 14 20.5 16.2 20.5 17.5C20.5 18.6 19.6 19.5 18.5 19.5C17.4 19.5 16.5 18.6 16.5 17.5C16.5 16.2 18.5 14 18.5 14Z" />
        </svg>
    ),
    wheels: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
            <line x1="12" y1="6" x2="12" y2="10" />
            <line x1="17.7" y1="10.2" x2="13.9" y2="11.4" />
            <line x1="15.5" y1="16.8" x2="13.2" y2="13.6" />
            <line x1="8.5" y1="16.8" x2="10.8" y2="13.6" />
            <line x1="6.3" y1="10.2" x2="10.1" y2="11.4" />
        </svg>
    ),
    materials: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 4 20 8.5 12 13 4 8.5 12 4" />
            <polyline points="4 12.5 12 17 20 12.5" />
            <polyline points="4 16.5 12 21 20 16.5" />
            <circle cx="12" cy="7" r="0.6" fill="currentColor" />
            <circle cx="9.5" cy="8.5" r="0.6" fill="currentColor" />
            <circle cx="14.5" cy="8.5" r="0.6" fill="currentColor" />
            <circle cx="12" cy="10" r="0.6" fill="currentColor" />
        </svg>
    ),
    seats: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5.5C9 4.4 10.3 3.5 12 3.5C13.7 3.5 15 4.4 15 5.5L15.8 14.5H8.2L9 5.5Z" />
            <path d="M6.5 15.5C6.5 14.7 7.2 14.5 8.2 14.5H15.8C16.8 14.5 17.5 14.7 17.5 15.5V17.5C17.5 18.6 16.6 19.5 15.5 19.5H8.5C7.4 19.5 6.5 18.6 6.5 17.5V15.5Z" />
            <line x1="10.5" y1="6.5" x2="13.5" y2="6.5" />
            <line x1="10.2" y1="9" x2="13.8" y2="9" />
            <line x1="10" y1="11.5" x2="14" y2="11.5" />
        </svg>
    ),
    options: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="8.5" />
            <circle cx="12" cy="12" r="4.5" />
            <circle cx="9" cy="9" r="1.3" fill="currentColor" />
            <circle cx="15" cy="9" r="1.3" fill="currentColor" />
            <circle cx="9" cy="15" r="1.3" fill="currentColor" />
            <circle cx="15" cy="15" r="1.3" fill="currentColor" />
        </svg>
    ),
    technology: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="6" y="8.5" width="12" height="7.5" rx="1.2" />
            <path d="M9 16V18.5H16.5V16" />
            <path d="M4 10.5H6V14H4V10.5Z" />
            <path d="M18 11H20.5V13.5H18" />
            <circle cx="8.5" cy="6" r="1" />
            <circle cx="12" cy="6" r="1" />
            <circle cx="15.5" cy="6" r="1" />
            <line x1="8.5" y1="7" x2="8.5" y2="8.5" />
            <line x1="12" y1="7" x2="12" y2="8.5" />
            <line x1="15.5" y1="7" x2="15.5" y2="8.5" />
            <line x1="9" y1="11.5" x2="15" y2="11.5" />
        </svg>
    ),
    packages: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="8.5" />
            <line x1="12" y1="8.5" x2="12" y2="15.5" />
            <line x1="8.5" y1="12" x2="15.5" y2="12" />
        </svg>
    ),
    accessories: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="10.5" y="8" width="7.5" height="10" rx="1.2" />
            <path d="M12.5 8V5.5C12.5 4.9 12.9 4.5 13.5 4.5H15C15.6 4.5 16 4.9 16 5.5V8" />
            <line x1="13" y1="8" x2="13" y2="18" />
            <line x1="15.5" y1="8" x2="15.5" y2="18" />
            <rect x="6" y="11" width="4.5" height="7" rx="1" />
            <path d="M7.3 11V9.5C7.3 9.1 7.6 8.8 8 8.8H8.5C8.9 8.8 9.2 9.1 9.2 9.5V11" />
            <line x1="12" y1="19.5" x2="12" y2="19.51" />
            <line x1="16.5" y1="19.5" x2="16.5" y2="19.51" />
            <line x1="7.5" y1="19.5" x2="7.5" y2="19.51" />
        </svg>
    ),
};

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
        interactive: true,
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
    {
        id: 'seats',
        title: 'Seats',
        priceChip: '£0',
        interactive: true,
        items: [
            {
                id: 'full-bucket',
                label: 'Full Bucket Seats (Carbon)',
                img: IMAGES.options.seatFullBucket,
                pos: 'side',
            },
            {
                id: 'adaptive-18',
                label: 'Adaptive Sports Seats Plus (18-way)',
                img: IMAGES.options.seatAdaptive18,
                pos: 'center',
            },
            {
                id: 'folding-bucket',
                label: 'Folding Bucket Seats',
                img: IMAGES.options.seatFoldingBucket,
                pos: 'side',
            },
        ],
    },
    {
        id: 'options',
        title: 'Exterior Options',
        priceChip: '£0',
        interactive: true,
        items: [
            {
                id: 'standard',
                label: 'Standard Bonnet in Exterior Colour',
                img: IMAGES.options.hoodStandard,
                pos: 'center',
            },
            {
                id: 'carbon',
                label: 'Carbon Fibre Bonnet',
                img: IMAGES.options.hoodCarbon,
                pos: 'right',
            },
        ],
    },
];

const DRAWER_ORDER = ['colours', 'wheels', 'materials', 'seats', 'options'];
const INTERIOR_ORDER = ['beige', 'crayon', 'heritage', 'bordeaux', 'truffle'];
const SEAT_ORDER = ['full-bucket', 'adaptive-18', 'folding-bucket'];

const ALL_MODELS_LIST = ['718', '911', 'Taycan', 'Panamera', 'Macan', 'Cayenne'];
const ALL_BODY_LIST = ['Coupe', 'Cabriolet', 'Targa', 'Roadster', 'SUV', 'Sport Turismo', 'Cross Turismo'];
const ALL_TRANS_LIST = ['Manual', 'Tiptronic', 'PDK', '2-speed transmission', '1-speed transmission'];
const ALL_SEATS_LIST = ['2', '4 - 5'];
const ALL_DRIVE_LIST = ['Rear wheel drive', 'All wheel drive'];
const ALL_FUEL_LIST = ['Petrol', 'Hybrid', 'Electric'];

const PorscheFallbackImg = ({ src, alt, className, label }) => {
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        setFailed(false);
    }, [src]);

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
    const [isEnteringConfig, setIsEnteringConfig] = useState(false);
    const [modelIndex, setModelIndex] = useState(1);
    const [dragOffset, setDragOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const dragStartX = useRef(0);
    const didDragRef = useRef(false);

    // Состояния конфигуратора и ракурсов
    const [viewIndex, setViewIndex] = useState(0);
    const [slideDir, setSlideDir] = useState('next');
    const [selectedColorId, setSelectedColorId] = useState('silver'); // 'silver' | 'red' | 'grey'
    const [selectedWheelId, setSelectedWheelId] = useState('exclusive'); // 'exclusive' | 'classic' | 'spyder'
    const [selectedInteriorId, setSelectedInteriorId] = useState('heritage'); // 'beige' | 'crayon' | 'heritage' | 'bordeaux' | 'truffle'
    const [selectedSeatId, setSelectedSeatId] = useState('adaptive-18'); // 'adaptive-18' | 'full-bucket' | 'folding-bucket'
    const [selectedHoodId, setSelectedHoodId] = useState('standard');
    const [activeDrawer, setActiveDrawer] = useState(null);
    const [priceModalOpen, setPriceModalOpen] = useState(false);
    const [techDataOpen, setTechDataOpen] = useState(false);
    const [techMetrics, setTechMetrics] = useState({
        power: 0,
        accel: '0.0',
        speed: 0,
        torque: 0,
    });

    // Дрифт и звук
    const [isOrdering, setIsOrdering] = useState(false);
    const driftingCarRef = useRef(null);
    const smokeRefs = useRef([]);
    const driftRafRef = useRef(null);
    const [soundEnabled, setSoundEnabled] = useState(true);
    const driftAudioRef = useRef(null);
    const audioTimersRef = useRef({ delay: null, fadeStart: null, fadeStep: null });

    // Свайп между карточками Colours / Wheels / Materials / Seats
    const [drawerDragOffset, setDrawerDragOffset] = useState(0);
    const [isDrawerDragging, setIsDrawerDragging] = useState(false);
    const drawerDragStartX = useRef(0);
    const drawerDidDragRef = useRef(false);

    const baseExteriorViews =
        selectedColorId === 'red'
            ? IMAGES.redViews
            : selectedColorId === 'grey'
                ? IMAGES.greyViews
                : IMAGES.views.slice(0, 6);

    const wheelMap =
        selectedWheelId !== 'exclusive'
            ? IMAGES.wheelViewsByColor[selectedWheelId]?.[selectedColorId] ||
            IMAGES.wheelViewsByColor[selectedWheelId]?.silver
            : null;

    const hoodColorData =
        selectedHoodId === 'carbon'
            ? IMAGES.carbonHoodViewsByColor[selectedColorId] ||
            IMAGES.carbonHoodViewsByColor.silver
            : null;

    const exteriorViews = baseExteriorViews.map((defaultImg, idx) => {
        if (hoodColorData) {
            if (idx === 1 && hoodColorData.view2) return hoodColorData.view2;
            if (idx === 2) {
                return (
                    hoodColorData.view3ByWheel?.[selectedWheelId] ||
                    hoodColorData.view3ByWheel?.exclusive ||
                    defaultImg
                );
            }
            if (idx === 5 && hoodColorData.view6) return hoodColorData.view6;
        }

        if (wheelMap && wheelMap[idx]) return wheelMap[idx];
        return defaultImg;
    });

    const baseInteriorViews = IMAGES.interiorViewsById[selectedInteriorId] || [view7Img, view8Img];
    const [baseView7, baseView8] = IMAGES.interiorViewsById[selectedInteriorId] || [view7Img, view8Img];
    const customView8 =
        selectedSeatId !== 'adaptive-18'
            ? IMAGES.seat8ViewByInteriorAndSeat[selectedSeatId]?.[selectedInteriorId] || baseView8
            : baseView8;

    const interiorViews = [baseView7, customView8];

    const activeViews = [...exteriorViews, ...interiorViews];

    const selectedModel = PORSCHE_MODELS[modelIndex];

    const colorExtraPrice = COLOR_PRICES[selectedColorId] || 0;
    const wheelExtraPrice = WHEEL_PRICES[selectedWheelId] || 0;
    const interiorExtraPrice = INTERIOR_PRICES[selectedInteriorId] || 0;
    const seatExtraPrice = SEAT_PRICES[selectedSeatId] || 0;
    const hoodExtraPrice = OPTION_HOOD_PRICES[selectedHoodId] || 0;

    const totalOptionsSum =
        selectedModel.optionsSum +
        colorExtraPrice +
        wheelExtraPrice +
        interiorExtraPrice +
        seatExtraPrice +
        hoodExtraPrice;
    const totalPrice = selectedModel.basePrice + totalOptionsSum;
    const [breakdownOpen, setBreakdownOpen] = useState(false);
    const activeCardIndex = DRAWER_ORDER.indexOf(activeDrawer);
    const selectedColorObj = CONFIG_CARDS[0].items.find((i) => i.id === selectedColorId);
    const selectedWheelObj = CONFIG_CARDS[1].items.find((i) => i.id === selectedWheelId);
    const selectedInteriorObj = CONFIG_CARDS[2].items.find((i) => i.id === selectedInteriorId);
    const selectedSeatObj = CONFIG_CARDS[3].items.find((i) => i.id === selectedSeatId);
    const selectedHoodObj = CONFIG_CARDS[4].items.find((i) => i.id === selectedHoodId);

    const selectedBreakdown = [
        {
            category: 'Exterior Colour',
            label: selectedColorObj?.label || 'Ice Grey Metallic',
            price: colorExtraPrice,
        },
        {
            category: 'Wheels',
            label: selectedWheelObj?.label || 'Carrera Exclusive Design Wheels',
            price: wheelExtraPrice,
        },
        {
            category: 'Interior',
            label: selectedInteriorObj?.label || 'Heritage Design Classic leather',
            price: interiorExtraPrice,
        },
        {
            category: 'Seats',
            label: selectedSeatObj?.label || 'Adaptive Sports Seats Plus (18-way)',
            price: seatExtraPrice,
        },
        {
            category: 'Exterior Options',
            label: selectedHoodObj?.label || 'Standard Bonnet in Exterior Colour',
            price: hoodExtraPrice,
        },
    ];

    const hasCustomOptions =
        selectedColorId !== 'silver' ||
        selectedWheelId !== 'exclusive' ||
        selectedInteriorId !== 'heritage' ||
        selectedSeatId !== 'adaptive-18' ||
        selectedHoodId !== 'standard';

    const handleResetConfiguration = () => {
        setSelectedColorId('silver');
        setSelectedWheelId('exclusive');
        setSelectedInteriorId('heritage');
        setSelectedSeatId('adaptive-18');
        setSelectedHoodId('standard');
        if (viewIndex >= 6) {
            setSlideDir('prev');
            setViewIndex(0);
        }
    };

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
        if (didDragRef.current || isEnteringConfig) return;
        if (idx !== modelIndex) {
            setModelIndex(idx);
            return;
        }

        if (PORSCHE_MODELS[idx].id !== 'carrera-s') return;

        setIsEnteringConfig(true);

        setTimeout(() => {
            setViewIndex(0);
            setActiveDrawer(null);
            setPriceModalOpen(false);
            setScreen('configurator');
            setIsEnteringConfig(false);
        }, 580);
    };

    // Стрелки 8 ракурсов
    const handleNextView = () => {
        setSlideDir('next');
        setViewIndex((prev) => (prev + 1) % activeViews.length);
    };

    const handlePrevView = () => {
        setSlideDir('prev');
        setViewIndex((prev) => (prev - 1 + activeViews.length) % activeViews.length);
    };

    const focusDrawer = (drawerId) => {
        setActiveDrawer(drawerId);
        if (drawerId === 'materials' && viewIndex < 6) {
            setSlideDir('next');
            setViewIndex(6);
        } else if (drawerId === 'seats' && viewIndex !== 7) {
            setSlideDir('next');
            setViewIndex(7);
        } else if ((drawerId === 'colours' || drawerId === 'wheels') && viewIndex >= 6) {
            setSlideDir('prev');
            setViewIndex(0);
        } else if (drawerId === 'options' && ![1, 2, 5].includes(viewIndex)) {
            setSlideDir('next');
            setViewIndex(1);
        } else if ((drawerId === 'colours' || drawerId === 'wheels') && viewIndex >= 6) {
            setSlideDir('prev');
            setViewIndex(0);
        }
    };

    const toggleCategoryDrawer = (cat) => {
        if (!cat.interactive) return;
        setTechDataOpen(false);
        if (activeDrawer === cat.id) {
            setActiveDrawer(null);
        } else {
            focusDrawer(cat.id);
        }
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

        if (drawerDragOffset < -60 && activeCardIndex >= 0 && activeCardIndex < DRAWER_ORDER.length - 1) {
            focusDrawer(DRAWER_ORDER[activeCardIndex + 1]);
        } else if (drawerDragOffset > 60 && activeCardIndex > 0) {
            focusDrawer(DRAWER_ORDER[activeCardIndex - 1]);
        }
        setDrawerDragOffset(0);
    };

    const isInteriorView = screen === 'configurator' && viewIndex >= 6;

    const playPorscheDriftSound = () => {
        if (!soundEnabled || !driftAudioRef.current) return;

        const SOUND_SYNC = {
            startOffset: 6.0,
            startDelayMs: 60,
            playbackRate: 1.05,
            fadeOutAtMs: 1050,
            volume: 0.75,
        };

        clearTimeout(audioTimersRef.current.delay);
        clearTimeout(audioTimersRef.current.fadeStart);
        clearInterval(audioTimersRef.current.fadeStep);

        const audio = driftAudioRef.current;
        audio.pause();
        audio.currentTime = SOUND_SYNC.startOffset;
        audio.playbackRate = SOUND_SYNC.playbackRate;
        audio.volume = SOUND_SYNC.volume;

        audioTimersRef.current.delay = setTimeout(() => {
            audio.play().catch(() => { });

            audioTimersRef.current.fadeStart = setTimeout(() => {
                audioTimersRef.current.fadeStep = setInterval(() => {
                    if (audio.volume > 0.08) {
                        audio.volume = Math.max(0, audio.volume - 0.08);
                    } else {
                        audio.pause();
                        audio.currentTime = SOUND_SYNC.startOffset;
                        audio.volume = SOUND_SYNC.volume;
                        clearInterval(audioTimersRef.current.fadeStep);
                    }
                }, 35);
            }, SOUND_SYNC.fadeOutAtMs);
        }, SOUND_SYNC.startDelayMs);
    };

    const handleOrderDrift = () => {
        if (isOrdering) return;
        setIsOrdering(true);
        playPorscheDriftSound();

        const startTime = performance.now();
        const duration = 2650;
        let lastSpawnTime = 0;
        let poolIdx = 0;

        const smoothStep = (x) => x * x * (3 - 2 * x);
        const smootherStep = (x) => x * x * x * (x * (x * 6 - 15) + 10);

        const isMobile = window.innerWidth < 640;
        const entryX = isMobile ? 120 : 240;
        const entryY = isMobile ? -18 : -26;
        const rx = isMobile ? 52 : 86;
        const ry = isMobile ? 46 : 74;
        const exitX = isMobile ? 340 : 560;

        // Оригинальная траектория: выезд -> пончик -> уход вправо
        const getMainPoint = (p) => {
            if (p <= 0.28) {
                const k = smootherStep(p / 0.28);
                return {
                    x: k * entryX,
                    y: k * entryY,
                };
            }

            if (p <= 0.76) {
                const k = smootherStep((p - 0.28) / (0.76 - 0.28));
                const phi = k * Math.PI * 2;
                const cx = entryX;
                const cy = entryY - ry;
                return {
                    x: cx + Math.sin(phi) * rx,
                    y: cy + Math.cos(phi) * ry,
                };
            }

            const k = smoothStep((p - 0.76) / (1 - 0.76));
            return {
                x: entryX + k * exitX,
                y: entryY - k * 42,
            };
        };

        const animate = (now) => {
            const elapsed = now - startTime;
            const rawT = Math.min(elapsed / duration, 1);

            let x = 0;
            let y = 0;
            let angle = 0;
            let opacity = 1;
            let driftIntensity = 1;

            if (rawT <= 0.66) {
                // ФАЗА 1: Оригинальный дрифт без изменений (0.00 -> 0.66)
                const subT = rawT / 0.66;
                const t = smootherStep(subT);

                const curr = getMainPoint(t);
                const eps = 0.006;
                const next = getMainPoint(Math.min(1, t + eps));
                const prev = getMainPoint(Math.max(0, t - eps));

                const vx = next.x - prev.x;
                const vy = next.y - prev.y;
                const slipOffset = -12 * Math.sin(Math.PI * subT);

                x = curr.x;
                y = curr.y;
                angle = (Math.atan2(vy, vx) * 180) / Math.PI + slipOffset;
                opacity = subT > 0.90 ? Math.max(0, 1 - (subT - 0.90) / 0.10) : 1;
                driftIntensity = subT > 0.05 && subT < 0.88 ? 1 : 0;
            } else {
                // ФАЗА 2: Заезд с правого нижнего угла через низ + занос боком на кнопку (0.66 -> 1.00)
                const p = (rawT - 0.66) / 0.34;
                const k = smootherStep(p);

                const p0 = { x: isMobile ? 250 : 460, y: isMobile ? 105 : 160 };
                const p1 = { x: isMobile ? 45 : 85, y: isMobile ? 92 : 135 };
                const p2 = { x: 0, y: 0 };

                const oneMinusK = 1 - k;
                x = oneMinusK * oneMinusK * p0.x + 2 * oneMinusK * k * p1.x + k * k * p2.x;
                y = oneMinusK * oneMinusK * p0.y + 2 * oneMinusK * k * p1.y + k * k * p2.y;

                // Нос смотрит по движению влево-вверх (-160°), затем корма уходит в занос и выравнивается в 0°
                if (p < 0.48) {
                    const sub = p / 0.48;
                    angle = -162 + sub * 20;
                } else {
                    const sub = smootherStep((p - 0.48) / 0.52);
                    const whip = Math.sin(Math.PI * sub) * 18;
                    angle = -142 + sub * 142 + whip;
                }

                opacity = p < 0.12 ? p / 0.12 : 1;
                driftIntensity = p > 0.32 && p < 0.92 ? 1 : 0;
            }

            const rad = (angle * Math.PI) / 180;
            const scale = 1.45 + 0.05 * Math.sin(Math.PI * Math.min(rawT / 0.66, 1));

            if (driftingCarRef.current) {
                driftingCarRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${angle.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
                driftingCarRef.current.style.opacity = opacity.toFixed(2);
            }

            if (driftIntensity > 0 && opacity > 0.5 && now - lastSpawnTime > 46) {
                lastSpawnTime = now;
                const el = smokeRefs.current[poolIdx % 14];
                poolIdx += 1;

                if (el) {
                    const rearOffset = -22;
                    const rearX = Math.round(x + Math.cos(rad) * rearOffset);
                    const rearY = Math.round(y + Math.sin(rad) * rearOffset);
                    const driftX = Math.round(-Math.cos(rad) * 16 + (Math.random() * 10 - 5));
                    const driftY = Math.round(-Math.sin(rad) * 16 + 10);
                    const size = Math.round(22 + rawT * 18);

                    el.style.setProperty('--x', `${rearX}px`);
                    el.style.setProperty('--y', `${rearY}px`);
                    el.style.setProperty('--drift-x', `${driftX}px`);
                    el.style.setProperty('--drift-y', `${driftY}px`);
                    el.style.setProperty('--size', `${size}px`);

                    el.classList.remove('is-active');
                    void el.offsetWidth;
                    el.classList.add('is-active');
                }
            }

            if (rawT < 1) {
                driftRafRef.current = requestAnimationFrame(animate);
            }
        };

        driftRafRef.current = requestAnimationFrame(animate);

        setTimeout(() => {
            if (driftRafRef.current) cancelAnimationFrame(driftRafRef.current);
            if (driftingCarRef.current) {
                driftingCarRef.current.style.transform = 'translate3d(0px, 0px, 0) rotate(0deg) scale(1.45)';
                driftingCarRef.current.style.opacity = '1';
            }
            setIsOrdering(false);
        }, duration + 80);
    };

    useEffect(() => {
        if (!techDataOpen) return;

        let rafId;
        const startTime = performance.now();
        const duration = 680;

        const animateCounters = (now) => {
            const rawT = Math.min((now - startTime) / duration, 1);
            const ease = 1 - Math.pow(1 - rawT, 4);

            setTechMetrics({
                power: Math.round(450 * ease),
                accel: (3.5 * ease).toFixed(1),
                speed: Math.round(191 * ease),
                torque: Math.round(530 * ease),
            });

            if (rawT < 1) {
                rafId = requestAnimationFrame(animateCounters);
            }
        };

        rafId = requestAnimationFrame(animateCounters);
        return () => cancelAnimationFrame(rafId);
    }, [techDataOpen]);

    useEffect(() => {
        const audio = new Audio(driftSoundFile);
        audio.preload = 'auto';
        audio.volume = 0.7;

        const primeOffset = () => {
            audio.currentTime = 6.0;
        };
        audio.addEventListener('loadedmetadata', primeOffset, { once: true });

        driftAudioRef.current = audio;

        return () => {
            audio.removeEventListener('loadedmetadata', primeOffset);
        };
    }, []);

    return (
        <div className={`porsche-app ${viewIndex >= 6 ? 'has-interior-bg' : ''}`}>
            {/* ВЕРХНЯЯ ШАПКА */}
            <header className="porsche-topbar">
                <button type="button" className="burger-btn" aria-label="Menu">
                    <span />
                    <span />
                    <span />
                </button>

                <PorscheLogo />

                <div className="topbar-right">
                    <button
                        type="button"
                        className={`user-circle-btn sound-toggle-btn ${!soundEnabled ? 'is-muted' : ''}`}
                        onClick={() => setSoundEnabled((prev) => !prev)}
                        aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
                        title={soundEnabled ? 'Sound on' : 'Sound muted'}
                    >
                        {soundEnabled ? (
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                            </svg>
                        ) : (
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                <line x1="23" y1="9" x2="17" y2="15" />
                                <line x1="17" y1="9" x2="23" y2="15" />
                            </svg>
                        )}
                    </button>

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
                <main className={`overview-screen ${isEnteringConfig ? 'is-transitioning-out' : ''}`}>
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
                        <button
                            type="button"
                            className="overview-arrow-btn left"
                            disabled={modelIndex === 0}
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={() => setModelIndex((prev) => Math.max(0, prev - 1))}
                            aria-label="Previous model"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>

                        <button
                            type="button"
                            className="overview-arrow-btn right"
                            disabled={modelIndex === PORSCHE_MODELS.length - 1}
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={() =>
                                setModelIndex((prev) => Math.min(PORSCHE_MODELS.length - 1, prev + 1))
                            }
                            aria-label="Next model"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>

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
                                const sideDirClass = idx < modelIndex ? 'is-prev-side' : idx > modelIndex ? 'is-next-side' : '';
                                return (
                                    <div
                                        key={car.id}
                                        className={`overview-slide ${isCenter ? 'is-center' : `is-side ${sideDirClass}`} ${isConfigurable ? 'is-clickable' : ''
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

                    <div className={`config-stage ${activeDrawer ? 'has-drawer-open' : ''}`}>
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
                                key={`${selectedColorId}-${selectedWheelId}-${selectedInteriorId}-${selectedSeatId}-${selectedHoodId}-${viewIndex}`}
                                className={`stage-car-anim ${slideDir === 'next' ? 'slide-from-right' : 'slide-from-left'}`}
                            >
                                <PorscheFallbackImg
                                    src={activeViews[viewIndex]}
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

                    {/* Выезжающая карусель карточек (Colours, Wheels, Materials и Seats) */}
                    {activeDrawer && DRAWER_ORDER.includes(activeDrawer) && (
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
                                                        focusDrawer(card.id);
                                                    }
                                                }}
                                            >
                                                <div className="option-card-header">
                                                    <span className="option-card-title">{card.title}</span>
                                                    <span className="price-chip">
                                                        {card.id === 'colours'
                                                            ? COLOR_PRICES[selectedColorId] > 0
                                                                ? `+${COLOR_PRICES[selectedColorId].toLocaleString('en-GB')}`
                                                                : '£0'
                                                            : card.id === 'wheels'
                                                                ? WHEEL_PRICES[selectedWheelId] > 0
                                                                    ? `+${WHEEL_PRICES[selectedWheelId].toLocaleString('en-GB')}`
                                                                    : '£0'
                                                                : card.id === 'materials'
                                                                    ? INTERIOR_PRICES[selectedInteriorId] > 0
                                                                        ? `+${INTERIOR_PRICES[selectedInteriorId].toLocaleString('en-GB')}`
                                                                        : '£0'
                                                                    : card.id === 'seats'
                                                                        ? SEAT_PRICES[selectedSeatId] > 0
                                                                            ? `+${SEAT_PRICES[selectedSeatId].toLocaleString('en-GB')}`
                                                                            : '£0'
                                                                        : card.id === 'options'
                                                                            ? OPTION_HOOD_PRICES[selectedHoodId] > 0
                                                                                ? `+${OPTION_HOOD_PRICES[selectedHoodId].toLocaleString('en-GB')}`
                                                                                : '£0'
                                                                            : card.priceChip}
                                                    </span>
                                                </div>

                                                <div className={`option-showcase showcase-${card.id}`}>
                                                    {card.items.map((item) => {
                                                        const isColorCard = card.id === 'colours';
                                                        const isWheelCard = card.id === 'wheels';
                                                        const isMaterialCard = card.id === 'materials';
                                                        const isSeatCard = card.id === 'seats';
                                                        const isOptionCard = card.id === 'options';
                                                        const isClickableItem =
                                                            isFocused && (isColorCard || isWheelCard || isMaterialCard || isSeatCard || isOptionCard);

                                                        let dynamicPosClass = `pos-${item.pos}`;
                                                        if (isColorCard) {
                                                            const order = ['red', 'silver', 'grey'];
                                                            const centerIdx = order.indexOf(selectedColorId);
                                                            const itemIdx = order.indexOf(item.id);
                                                            const diff = (itemIdx - centerIdx + 3) % 3;

                                                            if (diff === 0) dynamicPosClass = 'pos-center';
                                                            else if (diff === 1) dynamicPosClass = 'pos-right';
                                                            else dynamicPosClass = 'pos-left';
                                                        } else if (isWheelCard) {
                                                            const order = ['classic', 'exclusive', 'spyder'];
                                                            const centerIdx = order.indexOf(selectedWheelId);
                                                            const itemIdx = order.indexOf(item.id);
                                                            const diff = (itemIdx - centerIdx + 3) % 3;

                                                            if (diff === 0) dynamicPosClass = 'pos-center';
                                                            else if (diff === 1) dynamicPosClass = 'pos-right';
                                                            else dynamicPosClass = 'pos-left';
                                                        } else if (isMaterialCard) {
                                                            const total = INTERIOR_ORDER.length;
                                                            const centerIdx = INTERIOR_ORDER.indexOf(selectedInteriorId);
                                                            const itemIdx = INTERIOR_ORDER.indexOf(item.id);
                                                            let diff = (itemIdx - centerIdx) % total;
                                                            if (diff > 2) diff -= total;
                                                            if (diff < -2) diff += total;

                                                            if (diff === 0) dynamicPosClass = 'pos-center';
                                                            else if (diff === -1) dynamicPosClass = 'pos-left';
                                                            else if (diff === 1) dynamicPosClass = 'pos-right';
                                                            else if (diff === -2) dynamicPosClass = 'pos-far-left';
                                                            else dynamicPosClass = 'pos-far-right';
                                                        } else if (isSeatCard) {
                                                            const centerIdx = SEAT_ORDER.indexOf(selectedSeatId);
                                                            const itemIdx = SEAT_ORDER.indexOf(item.id);
                                                            const diff = (itemIdx - centerIdx + 3) % 3;

                                                            if (diff === 0) dynamicPosClass = 'pos-center';
                                                            else if (diff === 1) dynamicPosClass = 'pos-right';
                                                            else dynamicPosClass = 'pos-left';
                                                        } else if (isOptionCard) {
                                                            if (item.id === selectedHoodId) dynamicPosClass = 'pos-center';
                                                            else dynamicPosClass = item.id === 'carbon' ? 'pos-right' : 'pos-left';
                                                        }

                                                        return (
                                                            <div
                                                                key={item.id}
                                                                role={isClickableItem ? 'button' : undefined}
                                                                tabIndex={isClickableItem ? 0 : undefined}
                                                                className={`showcase-item ${dynamicPosClass} ${isClickableItem ? 'is-carousel-color' : ''
                                                                    }`}
                                                                onPointerDown={(e) => {
                                                                    if (isClickableItem) e.stopPropagation();
                                                                }}
                                                                onClick={(e) => {
                                                                    if (!isClickableItem) return;
                                                                    e.stopPropagation();

                                                                    if (isColorCard) {
                                                                        setSelectedColorId(item.id);
                                                                        if (viewIndex >= 6) {
                                                                            setViewIndex(0);
                                                                        }
                                                                    } else if (isWheelCard) {
                                                                        setSelectedWheelId(item.id);
                                                                        if ((item.id === 'classic' || item.id === 'spyder') && ![0, 2, 3].includes(viewIndex)) {
                                                                            setViewIndex(0);
                                                                        } else if (viewIndex >= 6) {
                                                                            setViewIndex(0);
                                                                        }
                                                                    } else if (isMaterialCard) {
                                                                        setSelectedInteriorId(item.id);
                                                                        if (viewIndex < 6) {
                                                                            setSlideDir('next');
                                                                            setViewIndex(6);
                                                                        }
                                                                    } else if (isSeatCard) {
                                                                        setSelectedSeatId(item.id);
                                                                        if (viewIndex !== 7) {
                                                                            setSlideDir('next');
                                                                            setViewIndex(7);
                                                                        }
                                                                    } else if (isOptionCard) {
                                                                        setSelectedHoodId(item.id);
                                                                        if (![1, 2, 5].includes(viewIndex)) {
                                                                            setSlideDir('next');
                                                                            setViewIndex(1);
                                                                        }
                                                                    }
                                                                }}
                                                            >
                                                                <div className="showcase-visual">
                                                                    {item.img && (
                                                                        <PorscheFallbackImg
                                                                            src={item.img}
                                                                            alt={item.label}
                                                                        />
                                                                    )}
                                                                    {item.swatch && (
                                                                        <span
                                                                            className={`leather-swatch ${item.stitched ? 'is-stitched' : ''}`}
                                                                            style={{ background: item.swatch }}
                                                                        />
                                                                    )}
                                                                    {item.seatBadge && (
                                                                        <div className="seat-visual-box">
                                                                            <svg viewBox="0 0 80 88" className="seat-silhouette-svg" fill="none">
                                                                                <path
                                                                                    d="M27 14C27 9.5 31 6 40 6C49 6 53 9.5 53 14L56 54C56 58 53 61 49 61H31C27 61 24 58 24 54L27 14Z"
                                                                                    fill="currentColor"
                                                                                    fillOpacity="0.12"
                                                                                    stroke="currentColor"
                                                                                    strokeWidth="2.2"
                                                                                />
                                                                                <path
                                                                                    d="M31 20L32 52M49 20L48 52M33 26H47"
                                                                                    stroke="currentColor"
                                                                                    strokeWidth="1.6"
                                                                                    strokeLinecap="round"
                                                                                />
                                                                                <path
                                                                                    d="M22 65C22 62.5 24.5 61 28 61H52C55.5 61 58 62.5 58 65L60 76C60 79 57.5 81 54 81H26C22.5 81 20 79 20 76L22 65Z"
                                                                                    fill="currentColor"
                                                                                    fillOpacity="0.18"
                                                                                    stroke="currentColor"
                                                                                    strokeWidth="2.2"
                                                                                />
                                                                            </svg>
                                                                            <span className="seat-spec-chip">{item.seatBadge}</span>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                                <span className="showcase-label">{item.label}</span>
                                                            </div>
                                                        );
                                                    })}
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
                        <div className="tech-data-anchor">
                            {techDataOpen && (
                                <div className="tech-data-popover" onClick={(e) => e.stopPropagation()}>
                                    <div className="tech-popover-header">
                                        <div>
                                            <span className="tech-popover-eyebrow">Technical Data</span>
                                            <h4 className="tech-popover-title">911 Carrera S · 3.0L Twin-Turbo Flat-6</h4>
                                        </div>
                                        <button
                                            type="button"
                                            className="tech-popover-close"
                                            onClick={() => setTechDataOpen(false)}
                                            aria-label="Close Technical Data"
                                        >
                                            ✕
                                        </button>
                                    </div>

                                    <div className="tech-metrics-grid">
                                        <div className="tech-metric-item">
                                            <span className="tech-metric-val">
                                                {techMetrics.power} <small>hp</small>
                                            </span>
                                            <span className="tech-metric-label">Power (331 kW)</span>
                                        </div>

                                        <div className="tech-metric-item">
                                            <span className="tech-metric-val">
                                                {techMetrics.accel} <small>s</small>
                                            </span>
                                            <span className="tech-metric-label">0 – 62 mph</span>
                                        </div>

                                        <div className="tech-metric-item">
                                            <span className="tech-metric-val">
                                                {techMetrics.speed} <small>mph</small>
                                            </span>
                                            <span className="tech-metric-label">Top speed</span>
                                        </div>

                                        <div className="tech-metric-item">
                                            <span className="tech-metric-val">
                                                {techMetrics.torque} <small>Nm</small>
                                            </span>
                                            <span className="tech-metric-label">Max. torque</span>
                                        </div>
                                    </div>

                                    <div className="tech-popover-footer">
                                        <span>8-speed Porsche Doppelkupplung (PDK)</span>
                                        <span>Rear-wheel drive</span>
                                    </div>
                                </div>
                            )}

                            <button
                                type="button"
                                className={`tech-data-pill ${techDataOpen ? 'is-open' : ''}`}
                                onClick={() => {
                                    setActiveDrawer(null);
                                    setTechDataOpen((prev) => !prev);
                                }}
                            >
                                <span>Technical Data</span>
                                <svg width="18" height="10" viewBox="0 0 36 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M2 12h32M6 12l4-6h14l6 6" />
                                </svg>
                            </button>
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
                                            {CATEGORY_ICONS[cat.id]}
                                        </span>
                                        <span className="cat-label">{cat.label}</span>
                                    </button>
                                );
                            })}
                        </nav>

                        <button
                            type="button"
                            className="total-price-box"
                            onClick={() => {
                                setTechDataOpen(false);
                                setPriceModalOpen(true);
                            }}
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
                                        src={
                                            selectedHoodId === 'carbon'
                                                ? (IMAGES.carbonHoodViewsByColor[selectedColorId]?.view2 || IMAGES.front911)
                                                : selectedColorId === 'red'
                                                    ? redView2
                                                    : selectedColorId === 'grey'
                                                        ? greyView2
                                                        : IMAGES.front911
                                        }
                                        alt="911 Front"
                                        className="modal-front-car"
                                        label="Front 911 PNG"
                                    />
                                </div>

                                <div className="modal-price-details">
                                    <div className="modal-price-header-row">
                                        <h3>Price information</h3>
                                        {hasCustomOptions && (
                                            <button
                                                type="button"
                                                className="reset-config-btn"
                                                onClick={handleResetConfiguration}
                                            >
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                                    <path d="M3 3v5h5" />
                                                </svg>
                                                <span>Reset to standard</span>
                                            </button>
                                        )}
                                    </div>

                                    <div className="price-row muted">
                                        <span>Base Price ({selectedModel.name})</span>
                                        <span>{formatGBP(selectedModel.basePrice)}</span>
                                    </div>

                                    <div className="price-row muted">
                                        <span>Standard equipment package</span>
                                        <span>{formatGBP(selectedModel.optionsSum)}</span>
                                    </div>

                                    <div className={`price-accordion ${breakdownOpen ? 'is-open' : ''}`}>
                                        <button
                                            type="button"
                                            className="price-accordion-trigger"
                                            onClick={() => setBreakdownOpen((prev) => !prev)}
                                            aria-expanded={breakdownOpen}
                                        >
                                            <span className="price-accordion-title">
                                                What you&apos;re paying for
                                                <span className="price-accordion-count">
                                                    {selectedBreakdown.filter((i) => i.price > 0).length > 0
                                                        ? `${selectedBreakdown.filter((i) => i.price > 0).length} selected`
                                                        : 'Standard spec'}
                                                </span>
                                            </span>

                                            <svg
                                                className="price-accordion-chevron"
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <polyline points="6 9 12 15 18 9" />
                                            </svg>
                                        </button>

                                        <div className="price-accordion-body">
                                            <div className="price-accordion-inner">
                                                <div className="price-breakdown-list">
                                                    {selectedBreakdown.map((opt) => (
                                                        <div key={opt.category} className="price-breakdown-item">
                                                            <div className="price-breakdown-info">
                                                                <span className="price-breakdown-cat">{opt.category}</span>
                                                                <span className="price-breakdown-name">{opt.label}</span>
                                                            </div>
                                                            <span className={`price-breakdown-val ${opt.price > 0 ? 'is-paid' : ''}`}>
                                                                {opt.price > 0 ? `+${formatGBP(opt.price)}` : 'Included'}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="price-row muted border-bottom">
                                        <span>Sum of selected options</span>
                                        <span>{formatGBP(totalOptionsSum)}</span>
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

                                    <button
                                        type="button"
                                        className={`modal-order-pill ${isOrdering ? 'is-ordering' : ''}`}
                                        disabled={isOrdering}
                                        onClick={handleOrderDrift}
                                    >
                                        <span className="order-btn-label">
                                            {isOrdering ? 'Ordered ✓' : 'Order Now'}
                                        </span>

                                        <span className="order-car-anchor">
                                            {Array.from({ length: 14 }).map((_, i) => (
                                                <span
                                                    key={i}
                                                    ref={(el) => (smokeRefs.current[i] = el)}
                                                    className="tire-smoke-puff"
                                                />
                                            ))}
                                            <img
                                                ref={driftingCarRef}
                                                src={IMAGES.top911ByColor[selectedColorId] || IMAGES.top911}
                                                alt="Porsche 911 top view"
                                                className="order-btn-car-img drifting-porsche-car"
                                                draggable="false"
                                            />
                                        </span>
                                    </button>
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