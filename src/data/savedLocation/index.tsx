import { ReactNode } from 'react';
import { HomeLocation, WorkLocation } from '../../utils/icons';

export const savedLocationData: Array<{
  id: number;
  title: string;
  number: string;
  pickUpLocation: string;
  dropLocation: string;
  icon: ReactNode;
}> = [
    {
      id: 0,
      title: 'Home',
      number: '+91 25632 56931',
      pickUpLocation: '220 Yonge St, Toronto, ON M5B 2H1, Canada',
      dropLocation: '17600 Yonge St, Newmarket, ON L3Y 4Z1, Canada',
      icon: <HomeLocation />,
    },
    {
      id: 0,
      title: 'Work',
      number: '+91 25632 56931',
      pickUpLocation: '220 Yonge St, Toronto, ON M5B 2H1, Canada',
      dropLocation: '17600 Yonge St, Newmarket, ON L3Y 4Z1, Canada',
      icon: <WorkLocation />,
    },
  ];
