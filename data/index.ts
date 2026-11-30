import { AdvantagesType, IndividuallyType, PriceType } from '@/types'

export const cards: PriceType[] = [
  {
    id: 1,
    name: 'Online',
    price: '36 000 грн',
    sale: false,
    saleText: null,
    description: [
      {
        id: 1,
        text: 'Теоретичний курс навчання на платформі Zoom',
        subtext: 'Безкоштовно',
        freeOfCharge: true,
      },
      {
        id: 2,
        text: 'Практичний курс навчання ( 40 годин водіння )',
        subtext: '900 грн/год',
        freeOfCharge: false,
      },
      { id: 3, text: 'Паливо (ПММ)', subtext: null, freeOfCharge: false },
      { id: 4, text: 'Література (ПДР)', subtext: null, freeOfCharge: false },
      { id: 5, text: 'Внесок від 6000 грн.', subtext: null, freeOfCharge: false },
    ],
  },
  {
    id: 2,
    name: 'Standard',
    price: '36 000 грн',
    sale: false,
    saleText: null,
    description: [
      {
        id: 1,
        text: 'Теоретичний курс навчання на платформі Zoom',
        subtext: 'Безкоштовно',
        freeOfCharge: true,
      },
      {
        id: 2,
        text: 'Практичний курс навчання ( 40 годин водіння )',
        subtext: '900 грн/год',
        freeOfCharge: false,
      },
      { id: 3, text: 'Паливо (ПММ)', subtext: null, freeOfCharge: false },
      { id: 4, text: 'Література (ПДР)', subtext: null, freeOfCharge: false },
      { id: 5, text: 'Внесок від 6000 грн.', subtext: null, freeOfCharge: false },
    ],
  },
  {
    id: 3,
    name: 'Теорія',
    price: '6 000 грн',
    sale: false,
    saleText: null,
    description: [
      {
        id: 1,
        text: 'Повний курс тільки теорії в класі або в Zoom',
        subtext: '6000 грн',
        freeOfCharge: false,
      },
      { id: 2, text: 'Література (ПДР)', subtext: null, freeOfCharge: false },
      { id: 3, text: 'Внесок від 6000 грн.', subtext: null, freeOfCharge: false },
    ],
  },
  {
    id: 4,
    name: 'Практика',
    price: '900 грн',
    sale: false,
    saleText: null,
    description: [
      {
        id: 1,
        text: 'Одне практичне заняття (тривалістю 60 хв)',
        subtext: '900 грн',
        freeOfCharge: false,
      },
      { id: 3, text: 'Паливо (ПММ)', subtext: null, freeOfCharge: false },
    ],
  },
]

export const advantages: AdvantagesType[] = [
  {
    icon: '/icons/calendar.svg',
    position: '1',
    name: 'Час',
    content:
      'Підбирайте для себе найбільш зручний графік навчання теорії у класі або онлайн, а також індивідуальний час для водіння.',
  },
  {
    icon: '/icons/coin.svg',
    position: '2',
    name: 'Комфортна вартість',
    content:
      'Ви завжди можете вибрати тільки теорію, а потім по бажанню обрати найбільш оптимальний для вас пакет практичних занять.',
  },
  {
    icon: '/icons/time.svg',
    position: '3',
    name: 'Графік оплати',
    content:
      'Вам не потрібно оплачувати заздалегідь. Приходьте на першу лекцію безкоштовно. Оплата може бути частковою.',
  },
  {
    icon: '/icons/book.svg',
    position: '4',
    name: 'Література',
    content: 'Підручник для теоретичних лекцій входить у вартість будь якого з пакетів навчання.',
  },
]

export const individuals: IndividuallyType[] = [
  {
    type: 'Механіка',
    price: '900 грн',
    time: 'за 60 хвилин',
  },
  {
    type: 'Автомат',
    price: '900 грн',
    time: 'за 60 хвилин',
  },
]
