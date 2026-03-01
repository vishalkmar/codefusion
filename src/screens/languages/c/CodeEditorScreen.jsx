import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  BackHandler,
  ScrollView,
} from 'react-native';

const CCodeEditorScreen = ({ onBack }) => {
  const [code, setCode] = useState(`#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`);
  const [output, setOutput] = useState('Hello, World!');

  // Handle Android back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  const handleRun = () => {
    // TODO: Send code to backend for execution
    setOutput('Program executed successfully!\n\nNote: Code execution features coming soon.');
  };

  const handleReset = () => {
    setCode(`#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`);
    setOutput('');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>C Code Editor</Text>
        <Text style={styles.subtitle}>Write, Run & Learn</Text>
      </View>

      {/* Code Editor Section */}
      <View style={styles.editorSection}>
        <Text style={styles.sectionTitle}>Code</Text>
        <View style={styles.editorContainer}>
          <ScrollView scrollEnabled={true} nestedScrollEnabled={true}>
            <TextInput
              style={styles.codeInput}
              value={code}
              onChangeText={setCode}
              multiline={true}
              scrollEnabled={false}
              editable={true}
              fontFamily="monospace"
            />
          </ScrollView>
        </View>
      </View>

      {/* Output Section */}
      <View style={styles.outputSection}>
        <Text style={styles.sectionTitle}>Output</Text>
        <View style={styles.outputContainer}>
          <ScrollView scrollEnabled={true}>
            <Text style={styles.outputText}>{output || 'Output will appear here...'}</Text>
          </ScrollView>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.runButton} onPress={handleRun}>
          <Text style={styles.runButtonText}>▶ RUN</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.resetButtonText}>⟲ RESET</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e1e',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#2d2d2d',
    borderBottomWidth: 1,
    borderBottomColor: '#3d3d3d',
  },
  backButton: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0052CC',
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
  editorSection: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  editorContainer: {
    flex: 1,
    backgroundColor: '#2d2d2d',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3d3d3d',
    padding: 12,
    overflow: 'hidden',
  },
  codeInput: {
    fontSize: 12,
    color: '#d4d4d4',
    fontFamily: 'monospace',
    backgroundColor: '#2d2d2d',
    minHeight: 150,
  },
  outputSection: {
    flex: 0.8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#3d3d3d',
  },
  outputContainer: {
    flex: 1,
    backgroundColor: '#2d2d2d',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3d3d3d',
    padding: 12,
    overflow: 'hidden',
  },
  outputText: {
    fontSize: 12,
    color: '#4ec9b0',
    fontFamily: 'monospace',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#3d3d3d',
  },
  runButton: {
    flex: 1,
    backgroundColor: '#0052CC',
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0052CC',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  runButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  resetButton: {
    flex: 1,
    backgroundColor: '#3d3d3d',
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#4d4d4d',
  },
  resetButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
});

export default CCodeEditorScreen;
