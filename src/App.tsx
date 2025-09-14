import React from 'react';
import logo from './logo.svg';
import './App.css';
import { createTheme, Divider, MantineProvider } from '@mantine/core';
import { Slider } from '@mantine/core';
import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/notifications/styles.css';
import { BrowserRouter, Routes,Route, Navigate } from 'react-router-dom';
import HomePage from './Components/Pages/HomePage';
import FindJobs from './Components/Pages/FindJobs';
import Header from './Components/Header/Header';
import Footer from './Components/Footer/Footer';
import FindTalent from './Components/Pages/FindTalent';
import TalentProfile from './Components/Pages/TalentProfile';
import PostJobPage from './Components/Pages/PostJobPage';
import '@mantine/core/styles.css';
// ‼️ import tiptap styles after core package styles
import '@mantine/tiptap/styles.css';
import JobDescPage from './Components/Pages/JobDescPage';

import ApplyJobPage from './Components/Pages/ApplyJobPage';
import CompanyPage from './Components/Pages/CompanyPage';
import PostedJob from './Components/Pages/PostedJobPage';
import JobHistoryPage from './Components/Pages/JobHistoryPage';
import SignUpPage from './Components/Pages/SignUpPage';
import ProfilePage from './Components/Pages/ProfilePage';
import {Notifications, notifications} from '@mantine/notifications'
import { Provider } from 'react-redux';
import Store from './Store';
import AppRoutes from './Components/Pages/AppRoutes';

function App() {
    const theme=createTheme({
      colors:{
        'bright-sun': ['#fffbeb','#fff3c6','#ffe588','#ffd149','#ffbd20','#f99b07','#dd7302','#b75006','#943c0c','#7a330d','#461902',
        ],
      'mine-shaft': ['#f6f6f6','#e7e7e7','#d1d1d1','#b0b0b0','#888888','#6d6d6d','#5d5d5d','#4f4f4f','#454545','#3d3d3d','#2d2d2d',
      ],
      

      },
      fontFamily:"poppins, sans-serif",
      primaryColor:"bright-sun",
      focusRing:"never",
      primaryShade:4,
    })

    
  return (
    
    <Provider store={Store}>
      <MantineProvider defaultColorScheme='dark' theme={theme}>
        <Notifications position="top-right" zIndex={1000}/>
          <AppRoutes/>
      </MantineProvider>
      </Provider>
  );
}

export default App;
