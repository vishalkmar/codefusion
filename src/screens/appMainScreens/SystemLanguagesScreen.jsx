import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput,
  BackHandler,
} from 'react-native';

const SystemLanguagesScreen = ({ onBack, onLanguageSelect }) => {
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('explore');

  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  const languages = [
    {
      id: 'c',
      title: 'C',
      desc: 'The original system programming language',
      detail: 'Compilers: GCC, Clang, MSVC',
      icon: '🔵',
    },
    {
      id: 'cpp',
      title: 'C++',
      desc: 'An extension of C with object-oriented features',
      detail: 'Compilers: GCC, Clang, MSVC',
      icon: '🔵',
    },
    {
      id: 'rust',
      title: 'Rust',
      desc: 'A modern, memory-safe and fast system language',
      detail: 'Compiler: rustc',
      icon: '⚙️',
    },
    {
      id: 'assembly',
      title: 'Assembly',
      desc: 'Low-level language with direct hardware access',
      detail: 'Assemblers: NASM, MASM, GAS',
      icon: '💻',
    },
  ];

  const filteredLanguages = languages.filter(lang =>
    lang.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header with Back */}
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>

        {/* Title */}
        <View style={styles.header}>
          <Text style={styles.mainTitle}>System</Text>
          <Text style={styles.subtitle}>Languages</Text>
          <Text style={styles.description}>
            Low-level, high-performance programming languages used for system and hardware development.
          </Text>
        </View>

        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <Text style={styles.illustrationText}>⚙️</Text>
        </View>

        {/* Languages List */}
        <View style={styles.languagesContainer}>
          {filteredLanguages.map(language => (
            <TouchableOpacity
              key={language.id}
              style={styles.languageCard}
              activeOpacity={0.7}
              onPress={() => onLanguageSelect && onLanguageSelect(language.id)}
            >
              <View style={styles.languageContent}>
                <Text style={styles.languageIcon}>{language.icon}</Text>
                <View style={styles.languageTextContainer}>
                  <Text style={styles.languageTitle}>{language.title}</Text>
                  <Text style={styles.languageDesc}>{language.desc}</Text>
                  <Text style={styles.languageDetail}>{language.detail}</Text>
                </View>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search system languages..."
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🔍</Text>
          <Text style={[styles.navLabel, styles.navLabelActive]}>Explore</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>❤️</Text>
          <Text style={styles.navLabel}>Favorites</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FF',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
  },
  backButton: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0052CC',
    marginBottom: 16,
  },
  header: {
    marginBottom: 24,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#008B8B',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    marginTop: 8,
  },
  illustrationContainer: {
    height: 120,
    backgroundColor: '#E8F4F8',
    borderRadius: 16,
    marginBottom: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustrationText: {
    fontSize: 60,
  },
  languagesContainer: {
    gap: 12,
    marginBottom: 24,
  },
  languageCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  languageContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  languageIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  languageTextContainer: {
    flex: 1,
  },
  languageTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  languageDesc: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
    marginBottom: 2,
  },
  languageDetail: {
    fontSize: 11,
    color: '#999',
    fontWeight: '400',
  },
  arrow: {
    fontSize: 24,
    color: '#ccc',
    marginLeft: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1a1a1a',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingBottom: 8,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  navIcon: {
    fontSize: 22,
    marginBottom: 4,
  },
  navLabel: {
    fontSize: 10,
    color: '#999',
    fontWeight: '600',
  },
  navLabelActive: {
    color: '#008B8B',
  },
});

export default SystemLanguagesScreen;
