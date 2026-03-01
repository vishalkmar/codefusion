import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  BackHandler,
} from 'react-native';
import {
  ExploreScreen,
  SystemLanguagesScreen,
  WebLanguagesScreen,
  MobileLanguagesScreen,
  AILanguagesScreen,
  ScriptingLanguagesScreen,
  DatabaseLanguagesScreen,
  LanguageActionScreen,
} from './appMainScreens';

const MainScreen = ({ plan, onLogout }) => {
  const [currentView, setCurrentView] = useState('welcome');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleHardwareBackPress);
    return () => backHandler.remove();
  }, [currentView, selectedCategory, selectedLanguage]);

  const handleHardwareBackPress = () => {
    if (currentView === 'language') {
      handleBackToCategory();
      return true;
    } else if (currentView === 'category') {
      handleBackToExplore();
      return true;
    } else if (currentView === 'explore') {
      setCurrentView('welcome');
      return true;
    }
    return false;
  };

  const handleGetStarted = () => {
    setCurrentView('explore');
  };

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentView('category');
  };

  const handleSelectLanguage = (languageId) => {
    setSelectedLanguage(languageId);
    setCurrentView('language');
  };

  const handleBackToExplore = () => {
    setSelectedCategory(null);
    setCurrentView('explore');
  };

  const handleBackToCategory = () => {
    setSelectedLanguage(null);
    setCurrentView('category');
  };

  // Welcome Screen
  if (currentView === 'welcome') {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Welcome to CodeByte</Text>
              <Text style={styles.planBadge}>
                {plan === 'free' ? 'Free Plan (With Ads)' : 'Premium Plan (No Ads)'}
              </Text>
            </View>
            <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.contentContainer}>
            <View style={styles.iconPlaceholder}>
              <Text style={styles.iconText}>CB</Text>
            </View>

            <Text style={styles.mainTitle}>Welcome to CodeByte</Text>
            <Text style={styles.mainSubtitle}>
              Your coding assistant is ready
            </Text>

            <View
              style={[
                styles.planCard,
                plan === 'premium' && styles.premiumPlanCard,
              ]}
            >
              <Text style={styles.planCardTitle}>Current Plan</Text>
              <Text style={styles.planCardValue}>
                {plan === 'free' ? 'Free' : 'Premium'}
              </Text>
              <Text style={styles.planCardFeature}>
                {plan === 'free'
                  ? '✓ With Ads\n✓ Basic Features\n✓ Limited Content'
                  : '✓ No Ads\n✓ Full Access\n✓ Premium Support'}
              </Text>
            </View>

            <View style={styles.actionsContainer}>
              <TouchableOpacity style={styles.actionButton} onPress={handleGetStarted}>
                <Text style={styles.actionButtonText}>Get Started</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.footer}>Version 1.0.0</Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Explore Screen
  if (currentView === 'explore') {
    return (
      <ExploreScreen
        onSelectCategory={handleSelectCategory}
        onLogout={onLogout}
      />
    );
  }

  // Category Detail Screens
  if (currentView === 'category') {
    switch (selectedCategory) {
      case 'system':
        return <SystemLanguagesScreen onBack={handleBackToExplore} onLanguageSelect={handleSelectLanguage} />;
      case 'web':
        return <WebLanguagesScreen onBack={handleBackToExplore} onLanguageSelect={handleSelectLanguage} />;
      case 'mobile':
        return <MobileLanguagesScreen onBack={handleBackToExplore} onLanguageSelect={handleSelectLanguage} />;
      case 'ai':
        return <AILanguagesScreen onBack={handleBackToExplore} onLanguageSelect={handleSelectLanguage} />;
      case 'scripting':
        return <ScriptingLanguagesScreen onBack={handleBackToExplore} onLanguageSelect={handleSelectLanguage} />;
      case 'database':
        return <DatabaseLanguagesScreen onBack={handleBackToExplore} onLanguageSelect={handleSelectLanguage} />;
      default:
        return <ExploreScreen onSelectCategory={handleSelectCategory} onLogout={onLogout} />;
    }
  }

  // Language Action Screen
  if (currentView === 'language') {
    return <LanguageActionScreen languageId={selectedLanguage} onBack={handleBackToCategory} />;
  }

  return null;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FF',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
    paddingVertical: 12,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  planBadge: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0052CC',
  },
  logoutButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  logoutText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#666',
  },
  contentContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  iconPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#0052CC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  iconText: {
    fontSize: 42,
    fontWeight: '800',
    color: '#fff',
  },
  mainTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 8,
    textAlign: 'center',
  },
  mainSubtitle: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    marginBottom: 28,
    textAlign: 'center',
  },
  planCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  premiumPlanCard: {
    borderColor: '#0052CC',
    backgroundColor: '#f0f5ff',
  },
  planCardTitle: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
    marginBottom: 8,
  },
  planCardValue: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0052CC',
    marginBottom: 12,
  },
  planCardFeature: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
    lineHeight: 20,
  },
  actionsContainer: {
    width: '100%',
  },
  actionButton: {
    backgroundColor: '#0052CC',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#0052CC',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#fff',
  },
  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: '#999',
    fontWeight: '400',
    marginTop: 16,
  },
});

export default MainScreen;
