import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, BackHandler, TextInput } from 'react-native';

const CodeEditorScreen = ({ onBack }) => {
  const [code, setCode] = useState(`// Kotlin Code Editor\n// Write some code!\n\nfun main() {\n    println("Hello, Kotlin!")\n}`);
  const [output, setOutput] = useState('');
  const [showExamples, setShowExamples] = useState(false);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  const examples = {
    'Hello World': `println("Hello, Kotlin!")`,
    'Variables': `val name = "Alice"\nval age = 25\nprintln("$name is $age")`,
    'Extension': `val list = listOf(1, 2, 3, 4, 5)\nval doubled = list.map { it * 2 }`,
    'When': `val num = 5\nwhen (num) {\n    1 -> println("One")\n    else -> println("Other")\n}`,
    'Data Class': `data class User(val name: String, val age: Int)`,
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerIcon}>💻</Text>
          <Text style={styles.headerTitle}>Code Editor</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.editorSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>📝 Editor</Text>
            <TouchableOpacity onPress={() => setShowExamples(!showExamples)}>
              <Text style={styles.examplesButton}>Examples</Text>
            </TouchableOpacity>
          </View>

          {showExamples && (
            <View style={styles.examplesGrid}>
              {Object.entries(examples).map(([name, code]) => (
                <TouchableOpacity
                  key={name}
                  style={styles.exampleButton}
                  onPress={() => {
                    setCode(code);
                    setOutput('');
                    setShowExamples(false);
                  }}
                >
                  <Text style={styles.exampleButtonText}>{name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <TextInput
            style={styles.codeInput}
            value={code}
            onChangeText={setCode}
            placeholder="Write your Kotlin code here..."
            placeholderTextColor="#999"
            multiline
            scrollEnabled={false}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.runButton]}
            onPress={() => {
              setOutput('Kotlin code execution requires a server. This is a demo editor.\n\nIn production, code would be compiled and executed on JVM.');
            }}
          >
            <Text style={styles.buttonText}>▶ Run Code</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.clearButton]}
            onPress={() => {
              setCode('');
              setOutput('');
            }}
          >
            <Text style={styles.buttonText}>✕ Clear</Text>
          </TouchableOpacity>
        </View>

        {output && (
          <View style={styles.outputSection}>
            <Text style={styles.sectionTitle}>📤 Output</Text>
            <View style={styles.outputBox}>
              <Text style={styles.outputText}>{output}</Text>
            </View>
          </View>
        )}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E8E8E8' },
  backButton: { padding: 8, marginLeft: -8 },
  backButtonText: { fontSize: 16, fontWeight: '700', color: '#0052CC' },
  headerContent: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerIcon: { fontSize: 28 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1F2937' },
  content: { flex: 1, padding: 16 },
  editorSection: { marginBottom: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1F2937' },
  examplesButton: { fontSize: 13, fontWeight: '600', color: '#0052CC', backgroundColor: '#DBEAFE', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 4 },
  examplesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  exampleButton: { backgroundColor: '#E0E7FF', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 4 },
  exampleButtonText: { fontSize: 12, fontWeight: '600', color: '#4C1D95' },
  codeInput: { backgroundColor: '#1F2937', color: '#F3F4F6', fontSize: 13, padding: 12, borderRadius: 8, fontFamily: 'Courier New', minHeight: 200, lineHeight: 18 },
  buttonRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  button: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  runButton: { backgroundColor: '#10B981' },
  clearButton: { backgroundColor: '#EF4444' },
  buttonText: { fontSize: 14, fontWeight: '700', color: '#fff' },
  outputSection: { marginBottomVertical: 16 },
  outputBox: { backgroundColor: '#1F2937', borderRadius: 8, padding: 12, minHeight: 100 },
  outputText: { color: '#F3F4F6', fontSize: 13, fontFamily: 'Courier New', lineHeight: 18 },
  bottomSpacing: { height: 20 },
});

export default CodeEditorScreen;
