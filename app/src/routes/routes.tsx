import React, { ReactElement } from 'react';
import Home from '../pages/Home/Home';
import Games from '../pages/Games/Games';

export interface IRoute {
    path: string;
    element: ReactElement;
}

export const routes: Array<IRoute> = [
    {
        path: '/',
        element: <Home path='/' />,
    },
    {
        path: '/games',
        element: <Games path='/games' />,
    },
];