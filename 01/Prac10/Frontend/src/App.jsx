import { useState } from 'react';
import './App.css'
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import Home from './Components/Pages/Home';
import Services from './Components/Pages/Services';
import Contact from './Components/Pages/Contact';
import About from './Components/Pages/About';
import PageNotFound from './Components/Pages/PageNotFound';
import AppDataProvider from './Context/AppDataProvider';

function App() {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Home />,
      errorElement: <PageNotFound />
    },
    {
      path: '/services',
      element: <Services />,
    },
    {
      path: '/contact',
      element: <Contact />,
    },
    {
      path: '/about',
      element: <About />,
    }
  ]);

  return (
    <>
      <AppDataProvider>
        <RouterProvider router={router} />
      </AppDataProvider>
    </>
  )
}

export default App
