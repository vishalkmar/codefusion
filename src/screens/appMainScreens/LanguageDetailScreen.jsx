import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { LanguageDetails } from './TechIcons';

const LanguageDetailScreen = ({ languageId, onBack }) => {
  const language = LanguageDetails[languageId];

  if (!language) {
    return (
      <SafeAreaView style={styles.container}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.errorText}>Language not found</Text>
      </SafeAreaView>
    );
  }

  const handleLearn = () => {
    // TODO: Navigate to learning content
    console.log('Learn:', languageId);
  };

  const handlePractice = () => {
    // TODO: Navigate to practice exercises
    console.log('Practice:', languageId);
  };

  const handleCodeEditor = () => {
    // TODO: Open code editor
    console.log('Code Editor:', languageId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Back Button */}
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>

        {/* Language Header */}
        <View style={styles.headerSection}>
          <Text style={styles.languageIcon}>{language.icon}</Text>
          <Text style={styles.languageTitle}>{language.title}</Text>
          <Text style={styles.languageDescription}>{language.description}</Text>
        </View>

        {/* Features */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Features</Text>
          <View style={styles.featuresContainer}>
            {language.features?.map((feature, index) => (
              <View key={index} style={styles.featureTag}>
                <Text style={styles.featureText}>✓ {feature}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Compilers/Tools</Text>
          <Text style={styles.infoValue}>
            {language.compilers || language.assemblers || 'Standard tools'}
          </Text>
        </View>

        {/* Three Options */}
        <View style={styles.optionsContainer}>
          <Text style={styles.optionsTitle}>What would you like to do?</Text>

          {/* Learn Option */}
          <TouchableOpacity
            style={styles.optionCard}
            onPress={handleLearn}
            activeOpacity={0.7}
          >
            <View style={[styles.optionIcon, styles.learnIcon]}>
              <Text style={styles.optionIconText}>📚</Text>
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>Learn {language.title}</Text>
              <Text style={styles.optionDescription}>
                Start from basics and master the fundamentals
              </Text>
            </View>
            <Text style={styles.optionArrow}>›</Text>
          </TouchableOpacity>

          {/* Practice Option */}
          <TouchableOpacity
            style={styles.optionCard}
            onPress={handlePractice}
            activeOpacity={0.7}
          >
            <View style={[styles.optionIcon, styles.practiceIcon]}>
              <Text style={styles.optionIconText}>💪</Text>
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>Practice Problems</Text>
              <Text style={styles.optionDescription}>
                Solve real-world problems and improve your skills
              </Text>
            </View>
            <Text style={styles.optionArrow}>›</Text>
          </TouchableOpacity>

          {/* Code Editor Option */}
          <TouchableOpacity
            style={styles.optionCard}
            onPress={handleCodeEditor}
            activeOpacity={0.7}
          >
            <View style={[styles.optionIcon, styles.editorIcon]}>
              <Text style={styles.optionIconText}>💻</Text>
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>Code Editor</Text>
              <Text style={styles.optionDescription}>
                Write and execute code in real-time
              </Text>
            </View>
            <Text style={styles.optionArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
    paddingBottom: 32,
  },
  backButton: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0052CC',
    marginBottom: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 32,
    paddingVertical: 20,
  },
  languageIcon: {
    fontSize: 64,
    marginBottom: 12,
  },
  languageTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  languageDescription: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 4,
  },
  featuresSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  featureTag: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#BBDEFB',
  },
  featureText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0052CC',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
    borderLeftWidth: 4,
    borderLeftColor: '#0052CC',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  infoLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
    marginBottom: 8,
  },
  infoValue: {
    fontSize: 14,
    color: '#1a1a1a',
    fontWeight: '600',
  },
  optionsContainer: {
    marginBottom: 24,
  },
  optionsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  optionCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  optionIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  learnIcon: {
    backgroundColor: '#E8F5E9',
  },
  practiceIcon: {
    backgroundColor: '#FFF3E0',
  },
  editorIcon: {
    backgroundColor: '#E3F2FD',
  },
  optionIconText: {
    fontSize: 28,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
  optionArrow: {
    fontSize: 28,
    color: '#ddd',
    marginLeft: 8,
  },
});

export default LanguageDetailScreen;
