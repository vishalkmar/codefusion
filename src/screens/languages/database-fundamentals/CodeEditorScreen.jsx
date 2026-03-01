import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TextInput, TouchableOpacity, BackHandler } from 'react-native';

const CodeEditorScreen = ({ onBack }) => {
  const [code, setCode] = useState('-- Database Design Pattern\nCREATE TABLE users (\n  id INT PRIMARY KEY,\n  name VARCHAR(100)\n);');
  const [selectedExample, setSelectedExample] = useState('design');
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  const examples = {
    design: { name: 'Schema Design', code: '-- Database Design Pattern\nCREATE TABLE users (\n  id INT PRIMARY KEY,\n  name VARCHAR(100)\n);' },
    relationship: { name: 'Relationships', code: '-- One-to-Many Relationship\nCREATE TABLE orders (\n  id INT PRIMARY KEY,\n  user_id INT,\n  FOREIGN KEY (user_id) REFERENCES users(id)\n);' },
    normalization: { name: 'Normalization', code: '-- First Normal Form (1NF)\n-- Remove repeating groups\n-- Each cell contains single value\n-- Unique primary key' },
    indexing: { name: 'Indexing', code: '-- Create Index\nCREATE INDEX idx_user_email\nON users(email);\n\n-- Improves query performance' },
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}><Text style={styles.backButtonText}>← Back</Text></TouchableOpacity>
        <View style={styles.headerContent}><Text style={styles.headerIcon}>⚙️</Text><Text style={styles.headerTitle}>Database Concepts</Text></View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.editorCardContainer}>
          <Text style={styles.sectionTitle}>📝 Design Patterns</Text>
          <TextInput style={styles.codeInput} value={code} onChangeText={setCode} multiline numberOfLines={8} fontFamily="monospace" placeholderTextColor="#999" />
        </View>

        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.runButton}>
            <Text style={styles.runButtonText}>▶️ Visualize (Demo)</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.outputContainer}>
          <Text style={styles.outputLabel}>📊 Structure Preview:</Text>
          <View style={styles.outputBox}><Text style={styles.outputText}>Schema visualization</Text></View>
        </View>

        <View style={styles.examplesSection}>
          <Text style={styles.sectionTitle}>💡 Key Concepts</Text>
          {Object.entries(examples).map(([key, example]) => (
            <TouchableOpacity key={key} style={[styles.exampleButton, selectedExample === key && styles.exampleButtonActive]} onPress={() => { setSelectedExample(key); setCode(example.code); }}>
              <Text style={[styles.exampleButtonText, selectedExample === key && styles.exampleButtonTextActive]}>{example.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>🎯 Database Fundamentals Tips</Text>
          <Text style={styles.tipText}>• <Text style={styles.tipCode}>Primary Key</Text> uniquely identifies each record</Text>
          <Text style={styles.tipText}>• <Text style={styles.tipCode}>Foreign Key</Text> maintains referential integrity</Text>
          <Text style={styles.tipText}>• Normalization reduces data redundancy</Text>
          <Text style={styles.tipText}>• Indexing improves query performance</Text>
          <Text style={styles.tipText}>• ACID properties ensure reliability</Text>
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
