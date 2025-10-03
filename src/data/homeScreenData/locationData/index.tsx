import { ReactNode } from 'react';
import { Home, Office } from '../../../utils/icons/index';
import { Color } from '../../../themes/appColors';

export const locationData: Array<{ id: number; title: string; icon: ReactNode }> =
  [
    {
      id: 0,
      title: 'Home',
      icon: <Home colors={'#199675'} />,
    },
    {
      id: 1,
      title: 'Office',
      icon: <Office colors={'#199675'} />,
    },
  ];
