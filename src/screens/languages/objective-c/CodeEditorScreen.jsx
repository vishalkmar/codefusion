import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TextInput, TouchableOpacity, BackHandler } from 'react-native';

const CodeEditorScreen = ({ onBack }) => {
  const [code, setCode] = useState('#import <Foundation/Foundation.h>\nint main() {\n    NSLog(@"Hello, Objective-C!");\n    return 0;\n}');
  const [selectedExample, setSelectedExample] = useState('hello');
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  const examples = {
    hello: { name: 'Hello World', code: '#import <Foundation/Foundation.h>\nint main() {\n    NSLog(@"Hello, Objective-C!");\n    return 0;\n}' },
    variables: { name: 'Variables', code: 'NSString *name = @"Objective-C";\nNSInteger age = 10;\nNSLog(@"%@ is %ld", name, age);' },
    array: { name: 'Array', code: 'NSArray *arr = @[@1, @2, @3, @4, @5];\nfor (NSNumber *num in arr) {\n    NSLog(@"%@", num);\n}' },
    class: { name: 'Class', code: '@interface Person : NSObject\n@property NSString *name;\n@end' },
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}><Text style={styles.backButtonText}>← Back</Text></TouchableOpacity>
        <View style={styles.headerContent}><Text style={styles.headerIcon}>⚙️</Text><Text style={styles.headerTitle}>Code Editor - Objective-C</Text></View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.editorCardContainer}>
          <Text style={styles.sectionTitle}>📝 Code Editor</Text>
          <TextInput style={styles.codeInput} value={code} onChangeText={setCode} multiline numberOfLines={8} fontFamily="monospace" placeholderTextColor="#999" />
        </View>

        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.runButton}>
            <Text style={styles.runButtonText}>▶️ Run Code (Demo)</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.outputContainer}>
          <Text style={styles.outputLabel}>📤 Output:</Text>
          <View style={styles.outputBox}><Text style={styles.outputText}>Code execution simulated on device</Text></View>
        </View>

        <View style={styles.examplesSection}>
          <Text style={styles.sectionTitle}>💡 Example Programs</Text>
          {Object.entries(examples).map(([key, example]) => (
            <TouchableOpacity key={key} style={[styles.exampleButton, selectedExample === key && styles.exampleButtonActive]} onPress={() => { setSelectedExample(key); setCode(example.code); }}>
              <Text style={[styles.exampleButtonText, selectedExample === key && styles.exampleButtonTextActive]}>{example.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>🎯 Objective-C Tips & Tricks</Text>
          <Text style={styles.tipText}>• Use <Text style={styles.tipCode}>NSLog()</Text> to print output</Text>
          <Text style={styles.tipText}>• Always use <Text style={styles.tipCode}>{"@\"string\""}</Text> for literals</Text>
          <Text style={styles.tipText}>• Use <Text style={styles.tipCode}>@property</Text> for attributes</Text>
          <Text style={styles.tipText}>• Methods use square brackets: <Text style={styles.tipCode}>[object method]</Text></Text>
          <Text style={styles.tipText}>• Always include appropriate <Text style={styles.tipCode}>#import</Text> statements</Text>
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
  scrollContent: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#1a1a1a', marginBottom: 12 },
  editorCardContainer: { backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 12 },
  codeInput: { backgroundColor: '#1e1e1e', color: '#E8E8E8', borderRadius: 8, padding: 12, fontFamily: 'monospace', fontSize: 11, lineHeight: 16, minHeight: 140 },
  buttonsRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  runButton: { flex: 1, backgroundColor: '#F5A623', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  runButtonText: { fontSize: 14, fontWeight: '700', color: '#fff' },
  outputContainer: { backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 16 },
  outputLabel: { fontSize: 14, fontWeight: '700', color: '#1a1a1a', marginBottom: 8 },
  outputBox: { backgroundColor: '#1e1e1e', borderRadius: 8, padding: 12, minHeight: 60 },
  outputText: { color: '#4EC94E', fontFamily: 'monospace', fontSize: 12, lineHeight: 16 },
  examplesSection: { backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 16 },
  exampleButton: { paddingVertical: 10, paddingHorizontal: 12, backgroundColor: '#F0F0F0', borderRadius: 8, marginBottom: 8 },
  exampleButtonActive: { backgroundColor: '#F5A623' },
  exampleButtonText: { fontSize: 13, fontWeight: '600', color: '#666' },
  exampleButtonTextActive: { color: '#fff' },
  tipsContainer: { backgroundColor: '#FFF3E0', borderLeftWidth: 4, borderLeftColor: '#F5A623', borderRadius: 12, padding: 12, marginBottom: 12 },
  tipsTitle: { fontSize: 14, fontWeight: '700', color: '#1a1a1a', marginBottom: 8 },
  tipText: { fontSize: 12, color: '#333', lineHeight: 18, marginBottom: 4 },
  tipCode: { backgroundColor: '#FFE0B2', color: '#E65100', fontFamily: 'monospace', fontWeight: '700' },
  bottomSpacing: { height: 20 },
});

export default CodeEditorScreen;
