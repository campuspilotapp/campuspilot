import React from 'react';
import AppRoutes from './routes/AppRoutes';
import LoginScreen from './components/layout/LoginScreen';
import {usePortal} from './context/PortalContext';
export default function App(){const {authenticated}=usePortal();return <><AppRoutes/>{!authenticated&&<LoginScreen/>}</>;}
