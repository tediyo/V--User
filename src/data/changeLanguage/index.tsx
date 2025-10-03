import Images from '../../utils/images';

export const changeLanguageData = [
  {
    id: 0,
    title: 'English',
    image: Images.mapEngland,
    lng: 'en'

  },
  {
    id: 1,
    title: 'Arabic',
    image: Images.arabic,
    lng: 'ar'

  },
  {
    id: 2,
    title: 'French',
    image: Images.french,
    lng: 'fr'

  },
  {
    id: 3,
    title: 'Spanish',
    image: Images.spanish,
    lng: 'es'

  },
];

export const changeCurrencyData = [
  {
    id: 0,
    title: 'US dollar',
    image: Images.pound,
    currSymbol: '$',
    currValue: 1
  },
  {
    id: 1,
    title: 'Euro',
    image: Images.euro,
    currSymbol: '€',
    currValue: 0.93
  },
  {
    id: 2,
    title: 'INR',
    image: Images.rs,
    currSymbol: '₹',
    currValue: 83.36
  },
  {
    id: 3,
    title: 'Pound',
    image: Images.dollar,
    currSymbol: '£',
    currValue: 0.80
  },
];
