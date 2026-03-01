import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  BackHandler,
  TextInput,
  Animated,
} from 'react-native';

const CodeEditorScreen = ({ onBack }) => {
  const [code, setCode] = useState(`// JavaScript Code Editor\n// Try writing some code!\n\nfunction helloWorld() {\n  console.log("Hello, World!");\n}\n\nhelloWorld();`);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [showExamples, setShowExamples] = useState(false);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  const runCode = () => {
    setIsRunning(true);
    try {
      // Capture console.log output
      let consoleOutput = '';
      const originalLog = console.log;

      console.log = (...args) => {
        consoleOutput += args.join(' ') + '\n';
      };

      // Execute the code
      eval(code);

      // Restore console.log
      console.log = originalLog;

      setOutput(consoleOutput || 'Code executed successfully!');
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    }
    setIsRunning(false);
  };

  const clearCode = () => {
    setCode('');
    setOutput('');
  };

  const loadExample = (example) => {
    setCode(example);
    setOutput('');
    setShowExamples(false);
  };

  const examples = {
    'Hello World': `function hello() {
  console.log("Hello, World!");
}
hello();`,
    'Variables': `let name = "JavaScript";
let version = 2024;
console.log("Language: " + name);
console.log("Year: " + version);`,
    'Array Methods': `const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
console.log("Doubled:", doubled);
console.log("Evens:", evens);`,
    'For Loop': `for (let i = 1; i <= 5; i++) {
  console.log("Number: " + i);
}`,
    'Object': `const person = {
  name: "John",
  age: 30,
  city: "New York"
};
console.log(person.name);
console.log(person.age);`,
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
        {/* Editor Section */}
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
                  onPress={() => loadExample(code)}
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
            placeholder="Write your JavaScript code here..."
            placeholderTextColor="#999"
            multiline
            scrollEnabled={false}
            textAlignVertical="top"
          />
        </View>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.runButton]}
            onPress={runCode}
            disabled={isRunning}
          >
            <Text style={styles.buttonText}>▶ Run Code</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.clearButton]}
            onPress={clearCode}
          >
            <Text style={styles.buttonText}>🗑 Clear</Text>
          </TouchableOpacity>
        </View>

        {/* Output Section */}
        <View style={styles.outputSection}>
          <Text style={styles.sectionTitle}>📤 Output</Text>
          <View style={styles.outputBox}>
            {output ? (
              <Text style={styles.outputText}>{output}</Text>
            ) : (
              <Text style={styles.outputPlaceholder}>Output will appear here...</Text>
            )}
          </View>
        </View>

        {/* Tips Section */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>💡 Tips</Text>
          <Text style={styles.tipsText}>
            • Use console.log() to print output{'\n'}
            • Remember semicolons{'\n'}
            • Try array methods like map, filter, reduce{'\n'}
            • Functions make code reusable{'\n'}
            • Objects store related data together
          </Text>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0052CC',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIcon: {
    fontSize: 28,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1a1a1a',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  editorSection: {
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1a1a1a',
  },
  examplesButton: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0052CC',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  examplesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  exampleButton: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#E3F2FD',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#0052CC',
  },
  exampleButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0052CC',
    textAlign: 'center',
  },
  codeInput: {
    backgroundColor: '#1e1e1e',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: '#00FF00',
    fontSize: 12,
    fontFamily: 'Courier New',
    minHeight: 200,
    borderWidth: 1,
    borderColor: '#444',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  runButton: {
    backgroundColor: '#F5A623',
  },
  clearButton: {
    backgroundColor: '#e74c3c',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  outputSection: {
    marginBottom: 12,
  },
  outputBox: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    minHeight: 100,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  outputText: {
    fontSize: 12,
    color: '#1a1a1a',
    fontFamily: 'Courier New',
    lineHeight: 18,
  },
  outputPlaceholder: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  tipsSection: {
    backgroundColor: '#FFF3CD',
    borderLeftWidth: 4,
    borderLeftColor: '#F5A623',
    borderRadius: 10,
    padding: 12,
    marginBottom: 24,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 12,
    color: '#333',
    lineHeight: 18,
  },
  bottomSpacing: {
    height: 20,
  },
});

export default CodeEditorScreen;
