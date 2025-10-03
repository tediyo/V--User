import { ReactNode } from 'react';
import { Home, Office } from '../../../../utils/icons/index';
import color from '../../../../themes/appColors';

export const favData: Array<{ id: number; title: string; icon: ReactNode }> =
    [
        {
            id: 0,
            title: 'Home',
            icon: <Home colors={color.whiteColor} />,
        },
        {
            id: 1,
            title: 'Office',
            icon: <Office colors={color.whiteColor} />,
        },
    ];
