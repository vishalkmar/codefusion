/**
 * CodeByte - Premium Application with App Store Style Onboarding
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState, useEffect } from 'react';
import { StatusBar, StyleSheet, BackHandler } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  SplashScreen,
  ChoosePlanScreen,
  SubscriptionScreen,
  MainScreen,
} from './src/screens';

type AppState = 'splash' | 'choosePlan' | 'subscription' | 'main';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F5F7FF"
        translucent={false}
      />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const [appState, setAppState] = useState<AppState>('splash');
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'premium'>('free');

  // Handle back button
  useEffect(() => {
    const backAction = () => {
      // Don't allow back from splash screen
      if (appState === 'splash') {
        return false;
      }
      
      // Navigate back based on current screen
      if (appState === 'subscription') {
        setAppState('choosePlan');
        return true;
      }
      
      if (appState === 'main') {
        // Go back to choose plan
        setAppState('choosePlan');
        return true;
      }
      
      // Default: allow back to exit
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [appState]);

  const handleSplashComplete = () => {
    setAppState('choosePlan');
  };

  const handleSelectPlan = () => {
    // User selected premium plan
    setSelectedPlan('premium');
    setAppState('subscription');
  };

  const handleSelectFree = () => {
    // User selected free plan
    setSelectedPlan('free');
    setAppState('main');
  };

  const handlePaymentComplete = () => {
    // Payment successful, go to main screen
    setAppState('main');
  };

  const handleBackToPlans = () => {
    setAppState('choosePlan');
  };

  const handleLogout = () => {
    // Reset to splash screen
    setAppState('splash');
  };

  return (
    <>
      {appState === 'splash' && (
        <SplashScreen onSplashComplete={handleSplashComplete} />
      )}
      {appState === 'choosePlan' && (
        <ChoosePlanScreen
          onSelectPlan={handleSelectPlan}
          onSelectFree={handleSelectFree}
        />
      )}
      {appState === 'subscription' && (
        <SubscriptionScreen
          onPaymentComplete={handlePaymentComplete}
          onBack={handleBackToPlans}
        />
      )}
      {appState === 'main' && (
        <MainScreen plan={selectedPlan} onLogout={handleLogout} />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});

export default App;


