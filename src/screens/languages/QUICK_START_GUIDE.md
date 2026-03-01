/**
 * QUICK START GUIDE - Adding New Languages
 * =========================================
 * 
 * Current Structure:
 * ------------------
 * ✅ C Language - COMPLETE
 *    - LearnScreen.jsx (expandable chapters with topics)
 *    - PracticeScreen.jsx (expandable categories with questions)
 *    - CodeEditorScreen.jsx (code editor with C template)
 *    - data.js (all language data)
 * 
 * TODO - Languages to be created:
 * - JavaScript
 * - TypeScript
 * - Python
 * - Java
 * - C++
 * - Ruby
 * - Go
 * - Swift
 * - Kotlin
 * - PHP
 * - C#
 * - Objective-C
 * - R
 * - Julia
 * - MATLAB
 * - Bash
 * - PowerShell
 * - SQL
 * - Database Fundamentals
 * - Dart
 * 
 * HOW TO ADD A NEW LANGUAGE (E.g., TypeScript):
 * ==============================================
 * 
 * STEP 1: Create Folder Structure
 * --------------------------------
 * Create folder: src/screens/languages/typescript/
 * Create 4 files inside:
 * - data.js
 * - LearnScreen.jsx
 * - PracticeScreen.jsx
 * - CodeEditorScreen.jsx
 * 
 * STEP 2: Create data.js
 * ----------------------
 * Copy structure from: src/screens/languages/javascript/data.js
 * Replace:
 * - export const JavaScriptLanguageData
 * - with: export const TypeScriptLanguageData
 * - Update chapter titles and topics relevant to TypeScript
 * - Update practice questions
 * 
 * STEP 3: Create LearnScreen.jsx
 * -------------------------------
 * Copy from: src/screens/languages/c/LearnScreen.jsx
 * Replace at line 2:
 * OLD: import { CLanguageData } from './data';
 * NEW: import { TypeScriptLanguageData } from './data';
 * 
 * Replace at line 35:
 * OLD: const CLearnScreen = ({ onBack }) => {
 * NEW: const TypeScriptLearnScreen = ({ onBack }) => {
 * 
 * Replace at line 39:
 * OLD: {CLanguageData.learn.chapters.map((chapter) => (
 * NEW: {TypeScriptLanguageData.learn.chapters.map((chapter) => (
 * 
 * Replace at end:
 * OLD: export default CLearnScreen;
 * NEW: export default TypeScriptLearnScreen;
 * 
 * STEP 4: Create PracticeScreen.jsx
 * ----------------------------------
 * Do the same as LearnScreen but copy from:
 * src/screens/languages/c/PracticeScreen.jsx
 * And use TypeScriptLanguageData.practice.chapters
 * 
 * STEP 5: Create CodeEditorScreen.jsx
 * ------------------------------------
 * Copy from: src/screens/languages/c/CodeEditorScreen.jsx
 * Replace:
 * - "C Code Editor" → "TypeScript Code Editor"
 * - Default code snippet to TypeScript example:
 * 
 * ```
 * const greeting: string = "Hello, World!";
 * console.log(greeting);
 * ```
 * 
 * - "CCodeEditorScreen" → "TypeScriptCodeEditorScreen" (2 places)
 * 
 * STEP 6: Update LanguageActionScreen.jsx
 * ----------------------------------------
 * File: src/screens/appMainScreens/LanguageActionScreen.jsx
 * 
 * Add imports at the top (after the C imports):
 * ```
 * import TypeScriptLearnScreen from '../languages/typescript/LearnScreen';
 * import TypeScriptPracticeScreen from '../languages/typescript/PracticeScreen';
 * import TypeScriptCodeEditorScreen from '../languages/typescript/CodeEditorScreen';
 * ```
 * 
 * Add these conditions before the final return statement (after C conditions):
 * ```
 * // Show Learn Screen for TypeScript
 * if (currentView === 'learn' && languageId === 'typescript') {
 *   return <TypeScriptLearnScreen onBack={handleBackFromScreen} />;
 * }
 * 
 * // Show Practice Screen for TypeScript
 * if (currentView === 'practice' && languageId === 'typescript') {
 *   return <TypeScriptPracticeScreen onBack={handleBackFromScreen} />;
 * }
 * 
 * // Show Code Editor for TypeScript
 * if (currentView === 'code' && languageId === 'typescript') {
 *   return <TypeScriptCodeEditorScreen onBack={handleBackFromScreen} />;
 * }
 * ```
 * 
 * STEP 7: Update languages/index.js
 * ---------------------------------
 * Add these exports:
 * ```
 * // TypeScript Language
 * export { default as TypeScriptLearnScreen } from './typescript/LearnScreen';
 * export { default as TypeScriptPracticeScreen } from './typescript/PracticeScreen';
 * export { default as TypeScriptCodeEditorScreen } from './typescript/CodeEditorScreen';
 * ```
 * 
 * THAT'S IT! 🎉
 * =============
 * TypeScript is now fully integrated into your CodeFusion app!
 * 
 * KEY POINTS:
 * ===========
 * ✓ Each language has its own folder with 4 files
 * ✓ All files follow the same structure (LearnScreen, PracticeScreen, CodeEditorScreen, data.js)
 * ✓ Back button automatically works on all screens
 * ✓ Data is separated from UI (data.js contains all content)
 * ✓ Navigation between screens is handled in LanguageActionScreen
 * ✓ State management prevents data loss when navigating
 * 
 * TESTING YOUR NEW LANGUAGE:
 * ==========================
 * 1. Run the app: npm start or yarn android
 * 2. Navigate to C Programs → Select TypeScript
 * 3. Click on Learn / Practice / Code Editor buttons
 * 4. Test back button navigation
 * 5. Verify all content loads correctly
 */
