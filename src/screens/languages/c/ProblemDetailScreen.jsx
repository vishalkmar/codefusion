import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Clipboard,
  Alert,
} from 'react-native';

const ProblemDetailScreen = ({ problem, onBack }) => {
  const [selectedSolution, setSelectedSolution] = useState(0);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (code) => {
    Clipboard.setString(code);
    setCopied(true);
    Alert.alert('Copied!', 'Code copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };
  if (!problem) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Problem not found</Text>
          <TouchableOpacity onPress={onBack} style={styles.backButtonContainer}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{problem.title}</Text>
          <Text style={styles.description}>{problem.description}</Text>
        </View>

        {/* Problem ID Badge */}
        <View style={styles.badgeContainer}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>ID: {problem.id}</Text>
          </View>
        </View>

        {/* C Program Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>📝 C Program</Text>
            <TouchableOpacity
              style={styles.copyButton}
              onPress={() => {
                const solutionArray = problem.alternativeSolutions || [{ title: 'Solution', code: problem.cProgram }];
                copyToClipboard(solutionArray[selectedSolution].code);
              }}
            >
              <Text style={styles.copyButtonText}>📋 Copy</Text>
            </TouchableOpacity>
          </View>

          {/* Alternative Solutions Tabs */}
          {problem.alternativeSolutions && problem.alternativeSolutions.length > 1 && (
            <View style={styles.solutionTabs}>
              {problem.alternativeSolutions.map((solution, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.solutionTab,
                    selectedSolution === index && styles.solutionTabActive
                  ]}
                  onPress={() => setSelectedSolution(index)}
                >
                  <Text style={[
                    styles.solutionTabText,
                    selectedSolution === index && styles.solutionTabTextActive
                  ]}>
                    {solution.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <View style={styles.codeContainer}>
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
              <Text style={styles.code}>
                {problem.alternativeSolutions 
                  ? problem.alternativeSolutions[selectedSolution].code 
                  : problem.cProgram}
              </Text>
            </ScrollView>
          </View>
        </View>

        {/* Step-by-Step Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👣 Step-by-Step Explanation</Text>
          <View style={styles.stepsContainer}>
            {problem.stepByStep && problem.stepByStep.map((step, index) => (
              <View key={index} style={styles.stepItem}>
                <View style={styles.stepNumberContainer}>
                  <Text style={styles.stepNumber}>{index + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Dry Run Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔄 Dry Run</Text>
          <View style={styles.dryRunContainer}>
            {problem.dryRun && problem.dryRun.map((run, index) => (
              <View key={index} style={styles.dryRunItem}>
                <Text style={styles.dryRunLabel}>Test Case {index + 1}:</Text>
                <Text style={styles.dryRunInput}>Input: {run.input}</Text>
                
                <View style={styles.executionContainer}>
                  <Text style={styles.executionLabel}>Execution:</Text>
                  {run.execution && run.execution.map((exec, execIndex) => (
                    <Text key={execIndex} style={styles.executionStep}>• {exec}</Text>
                  ))}
                </View>

                <Text style={styles.dryRunOutput}>Output: {run.output}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Output Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📤 Expected Output</Text>
          <View style={styles.outputContainer}>
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
              <Text style={styles.outputText}>{problem.output}</Text>
            </ScrollView>
          </View>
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
    paddingBottom: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#EF4444',
    marginBottom: 20,
  },
  header: {
    marginBottom: 24,
  },
  backButton: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0052CC',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  description: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
    lineHeight: 18,
  },
  badgeContainer: {
    marginBottom: 20,
  },
  badge: {
    backgroundColor: '#E0E7FF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4F46E5',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  codeContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#0052CC',
  },
  code: {
    fontFamily: 'Courier New',
    fontSize: 11,
    color: '#00FF00',
    lineHeight: 16,
  },
  stepsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
  },
  stepItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  stepNumberContainer: {
    width: 28,
    height: 28,
    backgroundColor: '#10B981',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  stepNumber: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  stepText: {
    flex: 1,
    fontSize: 12,
    color: '#333',
    lineHeight: 17,
  },
  dryRunContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  dryRunItem: {
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  dryRunLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  dryRunInput: {
    fontSize: 12,
    color: '#666',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    marginBottom: 8,
    fontFamily: 'Courier New',
  },
  executionContainer: {
    marginBottom: 8,
  },
  executionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 6,
  },
  executionStep: {
    fontSize: 11,
    color: '#555',
    marginBottom: 4,
    paddingLeft: 8,
  },
  dryRunOutput: {
    fontSize: 12,
    color: '#10B981',
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    fontFamily: 'Courier New',
  },
  outputContainer: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  outputText: {
    fontFamily: 'Courier New',
    fontSize: 11,
    color: '#00FF00',
    lineHeight: 16,
  },
  bottomSpacer: {
    height: 40,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  copyButton: {
    backgroundColor: '#0052CC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  copyButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  solutionTabs: {
    flexDirection: 'row',
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: '#E5E7EB',
    padding: 4,
  },
  solutionTab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  solutionTabActive: {
    backgroundColor: '#0052CC',
  },
  solutionTabText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#666',
  },
  solutionTabTextActive: {
    color: '#FFFFFF',
  },
});

export default ProblemDetailScreen;
