/**
 * LANGUAGE SCREENS STRUCTURE GUIDE
 * ================================
 * 
 * Each language has its own folder with 4 files:
 * 
 * src/screens/languages/
 * ├── c/
 * │   ├── data.js                  → Language data (chapters, topics, questions)
 * │   ├── LearnScreen.jsx          → Learning topics with expandable chapters
 * │   ├── PracticeScreen.jsx       → Practice questions with categories
 * │   └── CodeEditorScreen.jsx     → Code editor for writing/testing code
 * ├── javascript/
 * │   ├── data.js
 * │   ├── LearnScreen.jsx
 * │   ├── PracticeScreen.jsx
 * │   └── CodeEditorScreen.jsx
 * ├── python/
 * │   ├── data.js
 * │   ├── LearnScreen.jsx
 * │   ├── PracticeScreen.jsx
 * │   └── CodeEditorScreen.jsx
 * └── ... (repeat for all other languages)
 * 
 * NAVIGATION FLOW:
 * ===============
 * 
 * 1. User selects a language → LanguageActionScreen shows (3 circular options)
 * 2. User clicks Learn → LearnScreen shows (scrollable chapters with topics)
 * 3. User clicks Practice → PracticeScreen shows (scrollable categories with questions)
 * 4. User clicks Code Editor → CodeEditorScreen shows (code editor with Run/Reset buttons)
 * 5. Back button works on all screens with proper state management
 * 
 * STEPS TO ADD A NEW LANGUAGE:
 * ============================
 * 
 * 1. Create folder: src/screens/languages/[language_id]/
 *    Example: src/screens/languages/typescript/
 * 
 * 2. Copy these files from C language and modify:
 *    - data.js (change chapter titles, topics, and questions)
 *    - LearnScreen.jsx (usually same structure)
 *    - PracticeScreen.jsx (usually same structure)
 *    - CodeEditorScreen.jsx (change default code snippet to language)
 * 
 * 3. Update LanguageActionScreen.jsx:
 *    - Import the new screens at the top
 *    - Add condition in handleRender to show screens for new language
 * 
 * EXAMPLE FOR TYPESCRIPT:
 * =======================
 * 
 * In LanguageActionScreen.jsx, add these imports:
 * ```
 * import TypeScriptLearnScreen from '../languages/typescript/LearnScreen';
 * import TypeScriptPracticeScreen from '../languages/typescript/PracticeScreen';
 * import TypeScriptCodeEditorScreen from '../languages/typescript/CodeEditorScreen';
 * ```
 * 
 * Then add these conditions in the render:
 * ```
 * if (currentView === 'learn' && languageId === 'typescript') {
 *   return <TypeScriptLearnScreen onBack={handleBackFromScreen} />;
 * }
 * 
 * if (currentView === 'practice' && languageId === 'typescript') {
 *   return <TypeScriptPracticeScreen onBack={handleBackFromScreen} />;
 * }
 * 
 * if (currentView === 'code' && languageId === 'typescript') {
 *   return <TypeScriptCodeEditorScreen onBack={handleBackFromScreen} />;
 * }
 * ```
 * 
 * FEATURES:
 * =========
 * ✅ Proper folder structure for each language
 * ✅ Back button works on all screens
 * ✅ State management for navigation
 * ✅ Scrollable content for chapters and topics
 * ✅ Expandable topics/questions
 * ✅ Code editor with syntax highlighting (coming soon)
 * ✅ Run and Reset functionality (can be extended with backend)
 */
