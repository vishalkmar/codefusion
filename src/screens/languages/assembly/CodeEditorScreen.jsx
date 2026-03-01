import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, BackHandler, TextInput } from 'react-native';

const CodeEditorScreen = ({ onBack }) => {
  const [code, setCode] = useState(`; Assembly Code Editor\n; Try writing some code!\n\nsection .data\n  msg db "Hello, World!", 0\n\nsection .text\n  global main\nmain:\n  ; Your code here`);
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
    'Registers': `mov eax, 10\nmov ebx, eax\nadd eax, ebx`,
    'Memory': `mov eax, [ebx]\nmov [ebx], eax`,
    'Loop': `mov ecx, 5\nloop_label:\n  dec ecx\n  jnz loop_label`,
    'Stack': `push eax\npop ebx\npush ecx`,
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
                  onPress={() => { setCode(code); setOutput(''); setShowExamples(false); }}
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
            placeholder="Write Assembly code here..."
            placeholderTextColor="#999"
            multiline
            scrollEnabled={false}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.button, styles.runButton]} onPress={() => setOutput('Assembly requires assembler. This is a demo editor.')}>
            <Text style={styles.buttonText}>▶ Assemble</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.clearButton]} onPress={() => { setCode(''); setOutput(''); }}>
            <Text style={styles.buttonText}>🗑 Clear</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.outputSection}>
          <Text style={styles.sectionTitle}>📤 Output</Text>
          <View style={styles.outputBox}>
            {output ? <Text style={styles.outputText}>{output}</Text> : <Text style={styles.outputPlaceholder}>Output will appear here...</Text>}
          </View>
        </View>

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
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#1a1a1a' },
  content: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  editorSection: { marginBottom: 12 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#1a1a1a' },
  examplesButton: { fontSize: 12, fontWeight: '700', color: '#0052CC', backgroundColor: '#E3F2FD', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  examplesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  exampleButton: { flex: 1, minWidth: '45%', backgroundColor: '#E3F2FD', paddingVertical: 8, paddingHorizontal: 10, borderRadius: 8, borderWidth: 1, borderColor: '#0052CC' },
  exampleButtonText: { fontSize: 12, fontWeight: '600', color: '#0052CC', textAlign: 'center' },
  codeInput: { backgroundColor: '#1e1e1e', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 12, color: '#00FF00', fontSize: 12, fontFamily: 'Courier New', minHeight: 200, borderWidth: 1, borderColor: '#444' },
  buttonRow: { flexDirection: 'row', gap: 10, marginVertical: 12 },
  button: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  runButton: { backgroundColor: '#F5A623' },
  clearButton: { backgroundColor: '#e74c3c' },
  buttonText: { fontSize: 14, fontWeight: '700', color: '#fff' },
  outputSection: { marginBottom: 12 },
  outputBox: { backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 12, minHeight: 100, borderWidth: 1, borderColor: '#E8E8E8' },
  outputText: { fontSize: 12, color: '#1a1a1a', fontFamily: 'Courier New', lineHeight: 18 },
  outputPlaceholder: { fontSize: 12, color: '#999', fontStyle: 'italic' },
  bottomSpacing: { height: 20 },
});

export default CodeEditorScreen;
