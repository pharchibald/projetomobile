import React, { useState, useEffect } from 'react';
import { View, StatusBar, BackHandler, Platform } from 'react-native';
import Index from './src/screens/Index';
import Login from './src/screens/Login';
import Dashboard from './src/screens/Dashboard';
export default function App() {
  const [screen, setScreen] = useState('index');
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'index') return false;
      setScreen('index'); return true;
    });
    return () => sub.remove();
  }, [screen]);
  return <View style={{flex:1, backgroundColor:'#F8FAFC', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 48, paddingBottom:32}}>
    <StatusBar barStyle="dark-content" />
    {screen === 'index' && <Index onStart={() => setScreen('login')} />}
    {screen === 'login' && <Login onBack={() => setScreen('index')} onSuccess={() => setScreen('dashboard')} />}
    {screen === 'dashboard' && <Dashboard onLogout={() => setScreen('index')} />}
  </View>;
}
