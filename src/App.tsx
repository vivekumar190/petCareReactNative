import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider, MD3LightTheme } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { AppProvider } from './context/AppContext';
import { Navigation } from './navigation/Navigation';

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#2196F3',
    secondary: '#4CAF50',
    error: '#F44336',
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <AppProvider>
            <Navigation />
          </AppProvider>
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
