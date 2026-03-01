import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  BackHandler,
} from 'react-native';
import { LanguageDetails } from './TechIcons';

// System Languages
import CLearnScreen from '../languages/c/LearnScreen';
import CPracticeScreen from '../languages/c/PracticeScreen';
import CCodeEditorScreen from '../languages/c/CodeEditorScreen';
import CppLearnScreen from '../languages/cpp/LearnScreen';
import CppPracticeScreen from '../languages/cpp/PracticeScreen';
import CppCodeEditorScreen from '../languages/cpp/CodeEditorScreen';
import RustLearnScreen from '../languages/rust/LearnScreen';
import RustPracticeScreen from '../languages/rust/PracticeScreen';
import RustCodeEditorScreen from '../languages/rust/CodeEditorScreen';
import AssemblyLearnScreen from '../languages/assembly/LearnScreen';
import AssemblyPracticeScreen from '../languages/assembly/PracticeScreen';
import AssemblyCodeEditorScreen from '../languages/assembly/CodeEditorScreen';
import GoLearnScreen from '../languages/go/LearnScreen';
import GoPracticeScreen from '../languages/go/PracticeScreen';
import GoCodeEditorScreen from '../languages/go/CodeEditorScreen';

// Web Languages
import JavaScriptLearnScreen from '../languages/javascript/LearnScreen';
import JavaScriptPracticeScreen from '../languages/javascript/PracticeScreen';
import JavaScriptCodeEditorScreen from '../languages/javascript/CodeEditorScreen';
import TypeScriptLearnScreen from '../languages/typescript/LearnScreen';
import TypeScriptPracticeScreen from '../languages/typescript/PracticeScreen';
import TypeScriptCodeEditorScreen from '../languages/typescript/CodeEditorScreen';
import PhpLearnScreen from '../languages/php/LearnScreen';
import PhpPracticeScreen from '../languages/php/PracticeScreen';
import PhpCodeEditorScreen from '../languages/php/CodeEditorScreen';
import PythonLearnScreen from '../languages/python/LearnScreen';
import PythonPracticeScreen from '../languages/python/PracticeScreen';
import PythonCodeEditorScreen from '../languages/python/CodeEditorScreen';
import CsharpLearnScreen from '../languages/csharp/LearnScreen';
import CsharpPracticeScreen from '../languages/csharp/PracticeScreen';
import CsharpCodeEditorScreen from '../languages/csharp/CodeEditorScreen';
import RubyLearnScreen from '../languages/ruby/LearnScreen';
import RubyPracticeScreen from '../languages/ruby/PracticeScreen';
import RubyCodeEditorScreen from '../languages/ruby/CodeEditorScreen';

// Mobile Languages
import KotlinLearnScreen from '../languages/kotlin/LearnScreen';
import KotlinPracticeScreen from '../languages/kotlin/PracticeScreen';
import KotlinCodeEditorScreen from '../languages/kotlin/CodeEditorScreen';
import JavaLearnScreen from '../languages/java/LearnScreen';
import JavaPracticeScreen from '../languages/java/PracticeScreen';
import JavaCodeEditorScreen from '../languages/java/CodeEditorScreen';
import SwiftLearnScreen from '../languages/swift/LearnScreen';
import SwiftPracticeScreen from '../languages/swift/PracticeScreen';
import SwiftCodeEditorScreen from '../languages/swift/CodeEditorScreen';
import DartLearnScreen from '../languages/dart/LearnScreen';
import DartPracticeScreen from '../languages/dart/PracticeScreen';
import DartCodeEditorScreen from '../languages/dart/CodeEditorScreen';
import ObjectivecLearnScreen from '../languages/objective-c/LearnScreen';
import ObjectivecPracticeScreen from '../languages/objective-c/PracticeScreen';
import ObjectivecCodeEditorScreen from '../languages/objective-c/CodeEditorScreen';

// AI/ML Languages
import RLearnScreen from '../languages/r/LearnScreen';
import RPracticeScreen from '../languages/r/PracticeScreen';
import RCodeEditorScreen from '../languages/r/CodeEditorScreen';
import JuliaLearnScreen from '../languages/julia/LearnScreen';
import JuliaPracticeScreen from '../languages/julia/PracticeScreen';
import JuliaCodeEditorScreen from '../languages/julia/CodeEditorScreen';
import MatlabLearnScreen from '../languages/matlab/LearnScreen';
import MatlabPracticeScreen from '../languages/matlab/PracticeScreen';
import MatlabCodeEditorScreen from '../languages/matlab/CodeEditorScreen';

// Scripting Languages
import BashLearnScreen from '../languages/bash/LearnScreen';
import BashPracticeScreen from '../languages/bash/PracticeScreen';
import BashCodeEditorScreen from '../languages/bash/CodeEditorScreen';
import PowershellLearnScreen from '../languages/powershell/LearnScreen';
import PowershellPracticeScreen from '../languages/powershell/PracticeScreen';
import PowershellCodeEditorScreen from '../languages/powershell/CodeEditorScreen';

// Database Languages
import SqlLearnScreen from '../languages/sql/LearnScreen';
import SqlPracticeScreen from '../languages/sql/PracticeScreen';
import SqlCodeEditorScreen from '../languages/sql/CodeEditorScreen';
import FundamentalsdbLearnScreen from '../languages/database-fundamentals/LearnScreen';
import FundamentalsdbPracticeScreen from '../languages/database-fundamentals/PracticeScreen';
import FundamentalsdbCodeEditorScreen from '../languages/database-fundamentals/CodeEditorScreen';

const LanguageActionScreen = ({ languageId, onBack }) => {
  const [currentView, setCurrentView] = useState('action'); // 'action', 'learn', 'practice', 'code'

  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (currentView !== 'action') {
        setCurrentView('action');
        return true;
      }
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack, currentView]);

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
    setCurrentView('learn');
  };

  const handlePractice = () => {
    setCurrentView('practice');
  };

  const handleCodeEditor = () => {
    setCurrentView('code');
  };

  const handleBackFromScreen = () => {
    setCurrentView('action');
  };

  // Dynamic screen renderer based on language and view
  const renderScreen = () => {
    const screenMap = {
      c: { learn: CLearnScreen, practice: CPracticeScreen, code: CCodeEditorScreen },
      cpp: { learn: CppLearnScreen, practice: CppPracticeScreen, code: CppCodeEditorScreen },
      rust: { learn: RustLearnScreen, practice: RustPracticeScreen, code: RustCodeEditorScreen },
      assembly: { learn: AssemblyLearnScreen, practice: AssemblyPracticeScreen, code: AssemblyCodeEditorScreen },
      go: { learn: GoLearnScreen, practice: GoPracticeScreen, code: GoCodeEditorScreen },
      javascript: { learn: JavaScriptLearnScreen, practice: JavaScriptPracticeScreen, code: JavaScriptCodeEditorScreen },
      typescript: { learn: TypeScriptLearnScreen, practice: TypeScriptPracticeScreen, code: TypeScriptCodeEditorScreen },
      php: { learn: PhpLearnScreen, practice: PhpPracticeScreen, code: PhpCodeEditorScreen },
      python: { learn: PythonLearnScreen, practice: PythonPracticeScreen, code: PythonCodeEditorScreen },
      csharp: { learn: CsharpLearnScreen, practice: CsharpPracticeScreen, code: CsharpCodeEditorScreen },
      ruby: { learn: RubyLearnScreen, practice: RubyPracticeScreen, code: RubyCodeEditorScreen },
      kotlin: { learn: KotlinLearnScreen, practice: KotlinPracticeScreen, code: KotlinCodeEditorScreen },
      java: { learn: JavaLearnScreen, practice: JavaPracticeScreen, code: JavaCodeEditorScreen },
      swift: { learn: SwiftLearnScreen, practice: SwiftPracticeScreen, code: SwiftCodeEditorScreen },
      dart: { learn: DartLearnScreen, practice: DartPracticeScreen, code: DartCodeEditorScreen },
      objectivec: { learn: ObjectivecLearnScreen, practice: ObjectivecPracticeScreen, code: ObjectivecCodeEditorScreen },
      r: { learn: RLearnScreen, practice: RPracticeScreen, code: RCodeEditorScreen },
      julia: { learn: JuliaLearnScreen, practice: JuliaPracticeScreen, code: JuliaCodeEditorScreen},
      matlab: { learn: MatlabLearnScreen, practice: MatlabPracticeScreen, code: MatlabCodeEditorScreen },
      bash: { learn: BashLearnScreen, practice: BashPracticeScreen, code: BashCodeEditorScreen },
      powershell: { learn: PowershellLearnScreen, practice: PowershellPracticeScreen, code: PowershellCodeEditorScreen },
      sql: { learn: SqlLearnScreen, practice: SqlPracticeScreen, code: SqlCodeEditorScreen },
      fundamentalsdb: { learn: FundamentalsdbLearnScreen, practice: FundamentalsdbPracticeScreen, code: FundamentalsdbCodeEditorScreen },
    };

    const screens = screenMap[languageId];
    if (!screens) return null;

    if (currentView === 'learn') {
      const LearnComponent = screens.learn;
      return <LearnComponent onBack={handleBackFromScreen} />;
    } else if (currentView === 'practice') {
      const PracticeComponent = screens.practice;
      return <PracticeComponent onBack={handleBackFromScreen} />;
    } else if (currentView === 'code') {
      const CodeComponent = screens.code;
      return <CodeComponent onBack={handleBackFromScreen} />;
    }
    return null;
  };

  // If not on action screen, show specific screen
  if (currentView !== 'action') {
    const Screen = renderScreen();
    if (Screen) return Screen;
  }

  // Default - Show Action Screen with 3 options
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Back Button */}
        <TouchableOpacity onPress={onBack} style={styles.backButtonContainer}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>

        {/* Language Header */}
        <View style={styles.headerSection}>
          <Text style={styles.languageIcon}>{language.icon}</Text>
          <Text style={styles.languageTitle}>{language.title}</Text>
          <Text style={styles.languageDescription}>{language.description}</Text>
        </View>



        {/* Title for Actions */}
        <Text style={styles.actionsTitle}>What would you like to do?</Text>

        {/* Three Circular Options Container */}
        <View style={styles.circularOptionsContainer}>
          {/* Learn Option */}
          <TouchableOpacity
            style={styles.circularOption}
            onPress={handleLearn}
            activeOpacity={0.8}
          >
            <View style={[styles.circle, styles.learnCircle]}>
              <Text style={styles.optionIcon}>📚</Text>
            </View>
            <Text style={styles.optionLabel}>Learn</Text>
            <Text style={styles.optionDescription}>Basics & Fundamentals</Text>
          </TouchableOpacity>

          {/* Practice Option */}
          <TouchableOpacity
            style={styles.circularOption}
            onPress={handlePractice}
            activeOpacity={0.8}
          >
            <View style={[styles.circle, styles.practiceCircle]}>
              <Text style={styles.optionIcon}>🔨</Text>
            </View>
            <Text style={styles.optionLabel}>Practice</Text>
            <Text style={styles.optionDescription}>Code Challenges</Text>
          </TouchableOpacity>

          {/* Code Editor Option */}
          <TouchableOpacity
            style={styles.circularOption}
            onPress={handleCodeEditor}
            activeOpacity={0.8}
          >
            <View style={[styles.circle, styles.editorCircle]}>
              <Text style={styles.optionIcon}>💻</Text>
            </View>
            <Text style={styles.optionLabel}>Code Editor</Text>
            <Text style={styles.optionDescription}>Write & Compile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacer} />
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
    paddingTop: 12,
    paddingBottom: 32,
  },
  backButtonContainer: {
    marginBottom: 20,
  },
  backButton: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0052CC',
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 32,
    paddingVertical: 16,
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
    marginHorizontal: 8,
  },
  featuresSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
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
    backgroundColor: '#E8F4F8',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#B8E4F0',
  },
  featureText: {
    fontSize: 12,
    color: '#008B8B',
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#e0e0e0',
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
    marginBottom: 6,
  },
  infoValue: {
    fontSize: 14,
    color: '#1a1a1a',
    fontWeight: '600',
  },
  actionsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 28,
    textAlign: 'center',
  },
  circularOptionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  circularOption: {
    alignItems: 'center',
    width: '33%',
    gap: 8,
  },
  circle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  learnCircle: {
    backgroundColor: '#4A90E2',
  },
  practiceCircle: {
    backgroundColor: '#7ED321',
  },
  editorCircle: {
    backgroundColor: '#F5A623',
  },
  optionIcon: {
    fontSize: 40,
  },
  optionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
    textAlign: 'center',
  },
  optionDescription: {
    fontSize: 11,
    color: '#666',
    fontWeight: '500',
    textAlign: 'center',
  },
  bottomSpacer: {
    height: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#e74c3c',
    textAlign: 'center',
    marginTop: 24,
  },
});

export default LanguageActionScreen;
