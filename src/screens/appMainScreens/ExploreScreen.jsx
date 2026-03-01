import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput,
  Image,
  BackHandler,
} from 'react-native';

const ExploreScreen = ({ onSelectCategory, onLogout }) => {
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('explore');

  // Handle Android back button - go to welcome screen
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      // For ExploreScreen, we don't go back - it's the main screen
      // Returning false allows the default back behavior
      return false;
    });
    return () => backHandler.remove();
  }, []);

  const categories = [
    {
      id: 'system',
      title: 'System Languages',
      desc: 'C, C++, Rust, Assembly...',
      icon: '🔧',
      color: '#4B7BFF',
    },
    {
      id: 'web',
      title: 'Web-Oriented Languages',
      desc: 'JavaScript, TypeScript, PHP...',
      icon: '🌐',
      color: '#FFD60A',
    },
    {
      id: 'mobile',
      title: 'Mobile Dev Languages',
      desc: 'Kotlin, Swift, Dart, Objective-C...',
      icon: '📱',
      color: '#FF6B6B',
    },
    {
      id: 'ai',
      title: 'AI / ML Languages',
      desc: 'Python, R, Julia, MATLAB...',
      icon: '🤖',
      color: '#4ECDC4',
    },
    {
      id: 'scripting',
      title: 'Scripting Languages',
      desc: 'Bash, PowerShell, Groovy...',
      icon: '⚙️',
      color: '#45B7D1',
    },
    {
      id: 'database',
      title: 'Database Languages',
      desc: 'SQL, PL/SQL, T-SQL...',
      icon: '💾',
      color: '#2ECC71',
    },
  ];

  const filteredCategories = categories.filter(cat =>
    cat.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.mainTitle}>Explore</Text>
          <Text style={styles.subtitle}>Programming Languages</Text>
          <Text style={styles.description}>
            Learn and discover languages for every purpose.
          </Text>
        </View>

        {/* Illustration Placeholder */}
        <View style={styles.illustrationContainer}>
          <Text style={styles.illustrationText}>💻</Text>
        </View>

        {/* Categories */}
        <View style={styles.categoriesContainer}>
          {filteredCategories.map(category => (
            <TouchableOpacity
              key={category.id}
              style={[styles.categoryCard, { borderLeftColor: category.color }]}
              onPress={() => onSelectCategory(category.id)}
              activeOpacity={0.7}
            >
              <View style={styles.categoryContent}>
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <View style={styles.categoryTextContainer}>
                  <Text style={styles.categoryTitle}>{category.title}</Text>
                  <Text style={styles.categoryDesc}>{category.desc}</Text>
                </View>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for languages..."
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('home')}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={[styles.navLabel, activeTab === 'home' && styles.navLabelActive]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('explore')}>
          <Text style={styles.navIcon}>🔍</Text>
          <Text style={[styles.navLabel, activeTab === 'explore' && styles.navLabelActive]}>Explore</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('favorites')}>
          <Text style={styles.navIcon}>❤️</Text>
          <Text style={[styles.navLabel, activeTab === 'favorites' && styles.navLabelActive]}>Favorites</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={onLogout}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={[styles.navLabel, activeTab === 'profile' && styles.navLabelActive]}>Profile</Text>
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
  categoriesContainer: {
    gap: 12,
    marginBottom: 24,
  },
  categoryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  categoryContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  categoryTextContainer: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  categoryDesc: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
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

export default ExploreScreen;
