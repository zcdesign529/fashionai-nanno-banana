import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Login from '../pages/Login';
import Register from '../pages/Register';
import StyleDetail from '../pages/StyleDetail';
import MaterialLibrary from '../pages/MaterialLibrary';
import Collection from '../pages/Collection';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'style/:id',
        element: <StyleDetail />,
      },
      {
        path: 'materials',
        element: <MaterialLibrary />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'register',
        element: <Register />, 
      },
      {
        path: 'collection',
        element: <Collection />,
      }
    ],
  },
]);