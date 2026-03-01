import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  BackHandler,
} from 'react-native';

const TopicDetailScreen = ({ topic, onBack }) => {
  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  // Safety check - if topic doesn't exist, show error or go back
  if (!topic || !topic.title) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.errorText}>Content not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header with Back Button */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButtonContainer}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.topicTitle}>{topic.title}</Text>
        </View>

        {/* Information Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📖 Introduction & Explanation</Text>
          <Text style={styles.sectionContent}>{topic.info}</Text>
        </View>

        {/* Use Cases Section */}
        {topic.useCases && topic.useCases.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>💡 Use Cases with Examples</Text>
            <View style={styles.listContainer}>
              {topic.useCases.map((item, index) => (
                <View key={index} style={styles.caseCard}>
                  <Text style={styles.caseName}>{item.case || item}</Text>
                  {item.example && (
                    <Text style={styles.caseExample}>
                      {'\n'}Example: {item.example}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Features Section */}
        {topic.features && topic.features.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>✨ Features Explained</Text>
            <View style={styles.listContainer}>
              {topic.features.map((item, index) => (
                <View key={index} style={styles.featureCard}>
                  <Text style={styles.featureName}>
                    {index + 1}. {item.feature || item}
                  </Text>
                  {item.example && (
                    <Text style={styles.featureExample}>
                      {'\n'}💬 {item.example}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Tricks & Tips Section */}
        {topic.tricks && topic.tricks.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🎯 Tricks & Tips</Text>
            <View style={styles.listContainer}>
              {topic.tricks.map((trick, index) => (
                <View key={index} style={styles.trickCard}>
                  <Text style={styles.trickTitle}>Tip {index + 1}: {trick.trick}</Text>
                  {trick.description && (
                    <Text style={styles.trickContent}>{trick.description}</Text>
                  )}
                  {trick.example && (
                    <View style={styles.trickCodeBox}>
                      <Text style={styles.trickCode}>{trick.example}</Text>
                    </View>
                  )}
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Types Section */}
        {topic.types && topic.types.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🔷 Types and Classifications</Text>
            <View style={styles.listContainer}>
              {topic.types.map((item, index) => (
                <View key={index} style={styles.featureCard}>
                  <Text style={styles.featureName}>{item.type}</Text>
                  {item.definition && (
                    <Text style={styles.featureExample}>
                      {'\n'}📝 Definition: {item.definition}
                    </Text>
                  )}
                  {item.syntax && (
                    <Text style={styles.featureExample}>
                      {'\n'}💻 Syntax: {item.syntax}
                    </Text>
                  )}
                  {item.explanation && (
                    <Text style={styles.featureExample}>
                      {'\n'}{item.explanation}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Sections with Additional Content */}
        {topic.sections && topic.sections.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📚 Key Sections</Text>
            <View style={styles.listContainer}>
              {topic.sections.map((section, index) => (
                <View key={index} style={styles.caseCard}>
                  <Text style={styles.caseName}>{section.sectionTitle}</Text>
                  {section.sectionDescription && (
                    <Text style={styles.caseExample}>
                      {'\n'}{section.sectionDescription}
                    </Text>
                  )}
                  {section.content && (
                    <Text style={styles.caseExample}>
                      {'\n'}{section.content}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Multiple Code Examples */}
        {topic.codeExamples && topic.codeExamples.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>💻 Code Examples</Text>
            {topic.codeExamples.map((example, index) => (
              <View key={index} style={styles.exampleContainer}>
                <Text style={styles.exampleTitle}>{example.example}</Text>
                <View style={styles.codeContainer}>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <Text style={styles.codeText}>{example.code}</Text>
                  </ScrollView>
                </View>
                {example.explanation && (
                  <View style={styles.explanationBox}>
                    <Text style={styles.explanationTitle}>📝 Explanation:</Text>
                    {example.explanation.map((line, lineIdx) => (
                      <Text key={lineIdx} style={styles.explanationLine}>
                        • {line}
                      </Text>
                    ))}
                  </View>
                )}
                {example.output && (
                  <View style={styles.outputContainer}>
                    <Text style={styles.outputTitle}>📤 Output:</Text>
                    <Text style={styles.outputText}>{example.output}</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Fallback for old code format */}
        {topic.code && !topic.codeExamples && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>💻 Code Example</Text>
            <View style={styles.codeContainer}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <Text style={styles.codeText}>{topic.code}</Text>
              </ScrollView>
            </View>
          </View>
        )}

        {/* Output Section */}
        {topic.output && !topic.codeExamples && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📤 Output Result</Text>
            <View style={styles.outputContainer}>
              <Text style={styles.outputText}>{topic.output}</Text>
            </View>
          </View>
        )}

        {/* Real-World Applications */}
        {topic.realWorldApplications && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🌍 Real-World Applications</Text>
            <Text style={styles.sectionContent}>{topic.realWorldApplications}</Text>
          </View>
        )}

        {/* Key Points / Summary */}
        {topic.keyPoints && topic.keyPoints.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>✅ Key Points Summary</Text>
            <View style={styles.listContainer}>
              {topic.keyPoints.map((point, index) => (
                <View key={index} style={styles.keyPointItem}>
                  <Text style={styles.keyPointBullet}>✓</Text>
                  <Text style={styles.keyPointText}>{point}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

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
  header: {
    marginBottom: 24,
  },
  backButtonContainer: {
    marginBottom: 12,
  },
  backButton: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0052CC',
  },
  topicTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1a1a1a',
    lineHeight: 32,
  },
  section: {
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0052CC',
    marginBottom: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionContent: {
    fontSize: 14,
    color: '#444',
    fontWeight: '500',
    lineHeight: 22,
  },
  listContainer: {
    gap: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: 18,
    color: '#0052CC',
    marginRight: 10,
    marginTop: -2,
  },
  listText: {
    fontSize: 13,
    color: '#555',
    fontWeight: '500',
    flex: 1,
    lineHeight: 20,
  },
  keyPointItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#f0f8ff',
    padding: 10,
    borderRadius: 6,
    borderLeftWidth: 3,
    borderLeftColor: '#28a745',
    marginBottom: 4,
  },
  keyPointBullet: {
    fontSize: 16,
    color: '#28a745',
    marginRight: 10,
    fontWeight: 'bold',
    marginTop: -2,
  },
  keyPointText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
    flex: 1,
    lineHeight: 18,
  },
  caseCard: {
    backgroundColor: '#f8f9ff',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#0052CC',
  },
  caseName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0052CC',
    marginBottom: 4,
  },
  caseExample: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
    lineHeight: 18,
  },
  featureCard: {
    backgroundColor: '#f8f9ff',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#28a745',
  },
  featureName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#28a745',
    marginBottom: 4,
  },
  featureExample: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
    lineHeight: 18,
  },
  trickCard: {
    backgroundColor: '#fff8f0',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#ff9800',
    marginBottom: 8,
  },
  trickTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#ff9800',
    marginBottom: 6,
  },
  trickContent: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
    lineHeight: 18,
    marginBottom: 8,
  },
  trickCodeBox: {
    backgroundColor: '#1e1e1e',
    borderRadius: 6,
    padding: 10,
    marginTop: 8,
  },
  trickCode: {
    fontSize: 10,
    color: '#d4d4d4',
    fontFamily: 'Courier New',
    lineHeight: 16,
  },
  exampleContainer: {
    marginBottom: 20,
    borderRadius: 8,
    overflow: 'hidden',
  },
  exampleTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0052CC',
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  codeContainer: {
    backgroundColor: '#1e1e1e',
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    overflow: 'hidden',
  },
  codeText: {
    fontSize: 11,
    color: '#d4d4d4',
    fontFamily: 'Courier New',
    lineHeight: 18,
  },
  explanationBox: {
    backgroundColor: '#e7f3ff',
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#0052CC',
  },
  explanationTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0052CC',
    marginBottom: 6,
  },
  explanationLine: {
    fontSize: 11,
    color: '#333',
    fontWeight: '500',
    lineHeight: 18,
    marginBottom: 4,
  },
  outputContainer: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#0052CC',
    marginVertical: 8,
  },
  outputTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0052CC',
    marginBottom: 8,
  },
  outputText: {
    fontSize: 12,
    color: '#1a1a1a',
    fontFamily: 'Courier New',
    lineHeight: 18,
  },
  bottomSpacer: {
    height: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default TopicDetailScreen;
