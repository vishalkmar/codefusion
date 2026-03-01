// FunctionsChapters/chapter7.js - Scope (Local and Global)

export const functionsChapter7 = {
  id: 'functions_chapter_7',
  title: 'Scope (Local and Global)',
  info: `Scope refers to the region of code where a variable is accessible and can be used. Understanding scope is crucial for writing correct, maintainable programs and avoiding name conflicts. Local scope variables are defined within a function and exist only during that function's execution, being destroyed when the function returns. Global scope variables are defined outside any function and exist throughout the program's lifetime. Block scope variables (with curly braces) are accessible only within that block. Global variables can be accessed from any function but make code less modular and harder to test. Local variables provide better encapsulation and prevent unintended interactions. Variable shadowing occurs when a local variable has the same name as a global variable, hiding the global in that scope. Proper scope management prevents naming conflicts, reduces bugs from unexpected variable modifications, and improves code maintainability. Static variables maintain their value between function calls despite local scope. Understanding scope hierarchy and lifetime of variables is essential for professional programming.`,
  
  useCases: [
    'Using local variables to encapsulate function-specific data',
    'Managing global constants and configuration accessible throughout program',
    'Preventing naming conflicts through proper scope management',
    'Creating static local variables that retain values between calls',
    'Organizing code with clear variable visibility and ownership',
    'Debugging scope-related issues and variable shadowing problems'
  ],

  features: [
    'Local variables have block scope and lifetime limited to function execution',
    'Global variables accessible from all functions throughout program',
    'Variables shadow (hide) outer scope variables of same name',
    'Static local variables retain values between function calls',
    'Extern keyword allows access to global variables from other files',
    'Function parameters are local to the function'
  ],

  tricks: [
    {
      title: 'Local Variable Shadowing',
      code: `int globalVar = 100;  // Global scope

void demonstrateShadowing() {
    int globalVar = 200;  // Local shadows global
    printf("%d\\n", globalVar);  // Prints 200 (local)
}

int main() {
    printf("%d\\n", globalVar);  // Prints 100 (global)
    demonstrateShadowing();       // Prints 200 (local)
    printf("%d\\n", globalVar);  // Prints 100 (global) again
}`,
      explanation: 'Local variables with same name as globals shadow (hide) the globals. Use different names or explicitly reference globals to avoid confusion.'
    },
    {
      title: 'Static Local Variables',
      code: `void counter() {
    static int count = 0;  // Initialized once, persists between calls
    count++;
    printf("Count: %d\\n", count);
}

int main() {
    counter();  // Prints: Count: 1
    counter();  // Prints: Count: 2
    counter();  // Prints: Count: 3
}`,
      explanation: 'Static local variables maintain their value between function calls. Initialization occurs only once on first call.'
    },
    {
      title: 'Global vs Local Performance',
      code: `int globalCounter = 0;  // Global - slower access

void addLocalEfficient(int amount) {
    int result = globalCounter;      // Read global once
    result += amount;
    globalCounter = result;           // Write global once
}

void addGlobalInefficient(int amount) {
    globalCounter += amount;          // Direct global access
}`,
      explanation: 'Global variable access is slightly slower than local due to memory access patterns. Copy to local, modify, then store back for efficiency.'
    },
    {
      title: 'Block Scope Variables',
      code: `void blockScopeExample() {
    int x = 10;
    printf("%d\\n", x);  // 10
    
    {  // New block
        int x = 20;  // Local to this block
        printf("%d\\n", x);  // 20
    }  // x goes out of scope
    
    printf("%d\\n", x);  // 10 (outer x is back)
}`,
      explanation: 'Variables declared in braces have scope limited to that block. Creating new blocks intentionally controls variable visibility.'
    },
    {
      title: 'Function Parameters as Local Variables',
      code: `// Parameters are local to function
void squareNumber(int num) {
    // num is local to this function
    num = num * num;
    printf("%d\\n", num);
}

int main() {
    int value = 5;
    squareNumber(value);  // num receives copy of value
    printf("%d\\n", value);  // Still 5 (not modified)
}`,
      explanation: 'Function parameters are local variables initialized with argument values. They don\'t affect original variables (call by value).'
    }
  ],

  codeExamples: [
    {
      title: 'Local vs Global Scope',
      code: `#include <stdio.h>

// Global variable - accessible from all functions
int globalCount = 10;

void localScopeExample() {
    // Local variable - exists only within this function
    int localCount = 5;
    
    printf("Inside localScopeExample:\\n");
    printf("  globalCount: %d\\n", globalCount);
    printf("  localCount: %d\\n", localCount);
    
    globalCount++;       // Modify global
    localCount++;        // Modify local
}

void anotherFunction() {
    printf("\\nInside anotherFunction:\\n");
    printf("  globalCount: %d\\n", globalCount);
    // printf("  localCount: %d\\n", localCount);  // ERROR - not in scope
}

int main() {
    printf("Scope Demonstration\\n");
    printf("===================\\n\\n");
    
    printf("Initial globalCount: %d\\n", globalCount);
    
    localScopeExample();
    anotherFunction();
    
    printf("\\nFinal globalCount: %d\\n", globalCount);
    printf("(localCount from first function is no longer accessible)\\n");
    
    return 0;
}`,
      explanation: 'Shows global variable accessible everywhere and maintaining changes, while local variable only exists within its function.',
      output: 'Scope Demonstration\n===================\n\nInitial globalCount: 10\nInside localScopeExample:\n  globalCount: 10\n  localCount: 5\n\nInside anotherFunction:\n  globalCount: 11\n\nFinal globalCount: 11\n(localCount from first function is no longer accessible)'
    },
    {
      title: 'Variable Shadowing Example',
      code: `#include <stdio.h>

int name = 0;  // Global variable

void functionOne() {
    printf("In functionOne:\\n");
    printf("  Global name variable: %d\\n", name);
}

void functionTwo() {
    int name = 100;  // Local variable shadows global
    printf("\\nIn functionTwo:\\n");
    printf("  Local name variable: %d\\n", name);
    printf("  (This shadows the global name)\\n");
}

int main() {
    printf("Variable Shadowing\\n");
    printf("===================\\n\\n");
    
    name = 50;  // Set global
    
    functionOne();
    functionTwo();
    
    printf("\\nBack in main:\\n");
    printf("  Global name variable: %d\\n", name);
    printf("  (Still 50, unaffected by functionTwo's local)\\n");
    
    return 0;
}`,
      explanation: 'Demonstrates how local variable with same name hides global. Shows shadowing effect and how functions have independent name spaces.',
      output: 'Variable Shadowing\n===================\n\nIn functionOne:\n  Global name variable: 50\n\nIn functionTwo:\n  Local name variable: 100\n  (This shadows the global name)\n\nBack in main:\n  Global name variable: 50\n  (Still 50, unaffected by functionTwo\'s local)'
    },
    {
      title: 'Static Local Variables Retaining State',
      code: `#include <stdio.h>

void generateID() {
    static int nextID = 1000;  // Initialized once
    
    printf("Generated ID: %d\\n", nextID);
    nextID++;  // Increments persist between calls
}

void resetableCounter(int reset) {
    static int count = 0;
    
    if (reset) {
        count = 0;
    } else {
        count++;
    }
    
    printf("Counter: %d\\n", count);
}

int main() {
    printf("Static Local Variables\\n");
    printf("======================\\n\\n");
    
    printf("Generate Sequential IDs:\\n");
    generateID();
    generateID();
    generateID();
    
    printf("\\nResetable Counter:\\n");
    resetableCounter(0);  // Increment
    resetableCounter(0);  // Increment
    resetableCounter(1);  // Reset
    resetableCounter(0);  // Increment from 0
    
    return 0;
}`,
      explanation: 'Static local variables maintain their state between function calls. Useful for counters, IDs, and maintaining history.',
      output: 'Static Local Variables\n======================\n\nGenerate Sequential IDs:\nGenerated ID: 1000\nGenerated ID: 1001\nGenerated ID: 1002\n\nResetable Counter:\nCounter: 1\nCounter: 2\nCounter: 0\nCounter: 1'
    },
    {
      title: 'Scope Levels and Block Scoping',
      code: `#include <stdio.h>

void scopeLevelsExample() {
    int level1 = 1;
    printf("Level 1: %d\\n", level1);
    
    {  // Block 1 - nested scope
        int level2 = 2;
        printf("Level 2: %d (can see level1=%d)\\n", level2, level1);
        
        {  // Block 2 - deeper nesting
            int level3 = 3;
            printf("Level 3: %d (can see level2=%d, level1=%d)\\n", 
                   level3, level2, level1);
            
            int level1 = 10;  // Shadows outer level1
            printf("Shadowed level1: %d\\n", level1);
        }  // level3 and shadowed level1 destroyed
        
        printf("Back to Level 2: level1=%d (shadow gone)\\n", level1);
    }  // level2 destroyed
    
    printf("Back to Level 1: %d\\n", level1);
}

int main() {
    printf("Scope Levels and Shadowing\\n");
    printf("==========================\\n\\n");
    
    scopeLevelsExample();
    
    return 0;
}`,
      explanation: 'Shows nested block scoping, showing how inner scopes can see outer scope variables and how shadowing works at different nesting levels.',
      output: 'Scope Levels and Shadowing\n==========================\n\nLevel 1: 1\nLevel 2: 2 (can see level1=1)\nLevel 3: 3 (can see level2=2, level1=1)\nShadowed level1: 10\nBack to Level 2: level1=1 (shadow gone)\nBack to Level 1: 1'
    }
  ],

  realWorldApplications: `Object-oriented languages use scope through private/public access modifiers to enforce encapsulation. Module systems in large projects rely on scope to prevent name collisions. Graphics libraries use local variables for per-frame state and global for configuration. Game engines use static local variables for resource caches between frames. Operating systems use scope to isolate process memory spaces and system calls. Database systems use global connections managed carefully to prevent access conflicts. Web frameworks use request scope for temporary data and application scope for shared resources. Embedded systems use static local variables for sensor readings persistence. Financial systems use global transaction locks and local temporary calculations. Multi-threaded applications must carefully manage scope to prevent race conditions on global variables.`
};
