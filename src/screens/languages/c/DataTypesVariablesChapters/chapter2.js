// Chapter 2: Variables & Constants
export const dataTypeChapter2 = {
  id: 'variables_constants',
  title: 'Chapter 2: Variables and Constants',
  description: 'Master variable declaration, initialization, scope, and creating constants in C',
  info: `Variables are containers that store data values in memory. Each variable has:
- **Name**: How you refer to it in code
- **Type**: What kind of data it holds
- **Value**: The actual data stored
- **Memory Address**: Where it is stored in RAM

Constants are values that cannot change once declared. They maintain fixed values throughout program execution.

Key concepts:
- Declaration: Tell compiler about the variable
- Initialization: Give it an initial value
- Scope: Where the variable is accessible
- Lifetime: How long it exists in memory`,

  useCases: [
    { case: 'Storing Temporary Values', example: 'int temp = 25; // Holds intermediate calculations' },
    { case: 'Configuration Values', example: '#define PI 3.14159 // Never changes during execution' },
    { case: 'Loop Counters', example: 'for(int i = 0; i < 10; i++) // i changes each iteration' },
    { case: 'Function Parameters', example: 'void func(int param); // Variable receives function argument' },
    { case: 'Fixed System Values', example: 'const int MAX_SIZE = 100; // System limit that is constant' },
    { case: 'Global Configuration', example: 'const char *DATABASE = "prod"; // Constants for environment' }
  ],

  features: [
    { feature: 'Variable Declaration', explanation: 'Reserve memory for a variable' },
    { feature: 'Initialization', explanation: 'Set initial value at declaration' },
    { feature: 'Scope (Local)', explanation: 'Variables visible only in their block' },
    { feature: 'Scope (Global)', explanation: 'Variables accessible throughout program' },
    { feature: 'Const Keyword', explanation: 'Makes variable unchangeable' }
  ],

  types: [
    {
      type: 'Local Variables',
      definition: 'Declared inside functions or blocks',
      scope: 'Only accessible within that block',
      lifetime: 'Created when entered, destroyed when exited'
    },
    {
      type: 'Global Variables',
      definition: 'Declared outside all functions',
      scope: 'Accessible in all functions',
      lifetime: 'Exist for entire program duration'
    },
    {
      type: 'Constants',
      definition: 'Variables with const keyword or #define',
      scope: 'Depends on where declared (local/global)',
      lifetime: 'Entire scope duration'
    }
  ],

  sections: [
    {
      sectionTitle: 'Variable Declaration and Initialization',
      sectionDescription: 'How to properly declare and initialize variables',
      content: 'Declaration syntax: type variable_name; Example: int age; This tells compiler "reserve 4 bytes of memory for an integer called age". Initialization: type variable_name = value; Example: int age = 25; This declares AND assigns a value. Uninitialized variables have garbage values. Always initialize variables. You can declare multiple variables: int x, y, z; You can initialize during declaration: int x = 10, y = 20, z = 30;'
    },
    {
      sectionTitle: 'Scope and Lifetime of Variables',
      sectionDescription: 'Understanding where variables exist and for how long',
      content: 'Local scope: Variable visible only in its block {}. Declared inside functions or loops. Destroyed when block ends. Global scope: Variable visible everywhere. Declared outside functions. Exists for entire program. Block scope: Variables in nested blocks hide outer variables. Example: if(x) { int y; } - y only valid inside if block. Function scope: Parameters and function variables. Automatic lifetime: Variables created on function call, destroyed on function end. Static variables: Retain value between function calls.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Variable Declaration and Initialization',
      code: `#include <stdio.h>

int main() {
    // Declaration without initialization (has garbage value)
    int uninitialized;
    
    // Declaration with initialization
    int age = 25;
    float height = 5.9f;
    char grade = 'A';
    
    // Multiple declarations
    int x = 10, y = 20, z = 30;
    
    printf("Age: %d\\n", age);
    printf("Height: %.1f\\n", height);
    printf("Grade: %c\\n", grade);
    printf("X: %d, Y: %d, Z: %d\\n", x, y, z);
    
    return 0;
}`,
      explanation: [
        'Uninitialized variables have undefined (garbage) values',
        'Always initialize variables before use',
        'Syntax: type name = value;',
        'Multiple variables: type x=1, y=2, z=3;',
        'Each declaration reserves memory for type',
        'int x=10 creates integer with value 10',
        'Variables hold their values until changed',
        'Declaration and initialization together is good practice',
        'Makes code cleaner and safer',
        'Prevents hard-to-find bugs from garbage values'
      ],
      output: 'Age: 25\nHeight: 5.9\nGrade: A\nX: 10, Y: 20, Z: 30'
    },

    {
      example: 'Example 2: Local Variables (Function Scope)',
      code: `#include <stdio.h>

void function1() {
    int x = 10;  // Local to function1
    printf("Function1 - X: %d\\n", x);
}

void function2() {
    int x = 20;  // Different x, local to function2
    printf("Function2 - X: %d\\n", x);
}

int main() {
    int x = 30;  // Another x, local to main
    printf("Main - X: %d\\n", x);
    
    function1();
    function2();
    printf("Main - X after calls: %d\\n", x);
    
    return 0;
}`,
      explanation: [
        'Each function has its own x variable',
        'x in main is different from x in function1',
        'Local variables exist only in their function',
        'Changing x in function1 doesn\'t affect main\'s x',
        'Scope prevents name conflicts',
        'Each function maintains separate variables',
        'Memory freed when function ends',
        'Same name in different scopes = different variable',
        'Good for organizing variables',
        'Prevents accidental modifications'
      ],
      output: 'Main - X: 30\nFunction1 - X: 10\nFunction2 - X: 20\nMain - X after calls: 30'
    },

    {
      example: 'Example 3: Global Variables',
      code: `#include <stdio.h>

int global_x = 100;  // Global - accessible everywhere
float global_y = 5.5f;

void function1() {
    printf("Function1 - Global X: %d\\n", global_x);
    global_x = 150;  // Modify global
}

void function2() {
    printf("Function2 - Global X: %d\\n", global_x);
    printf("Function2 - Global Y: %.1f\\n", global_y);
}

int main() {
    printf("Main - Global X: %d\\n", global_x);
    
    function1();
    function2();
    
    printf("Main - Global X after changes: %d\\n", global_x);
    
    return 0;
}`,
      explanation: [
        'Global variables declared outside all functions',
        'Accessible in all functions throughout program',
        'Initialized to 0 by default if not set',
        'Exist for entire program duration',
        'Changes in one function affect all functions',
        'Initialize with value: type var = value;',
        'Global x = 100 in main and all functions',
        'Modification in function1 affects all places',
        'Use globals carefully - can cause bugs',
        'Good for: configuration, shared state'
      ],
      output: 'Main - Global X: 100\nFunction1 - Global X: 100\nFunction2 - Global X: 150\nFunction2 - Global Y: 5.5\nMain - Global X after changes: 150'
    },

    {
      example: 'Example 4: Block Scope (Nested Blocks)',
      code: `#include <stdio.h>

int main() {
    int x = 10;  // Outer scope
    printf("Outer X: %d\\n", x);
    
    {
        int x = 20;  // Inner scope - shadows outer x
        printf("Inner X: %d\\n", x);
        
        {
            int x = 30;  // Even more inner scope
            printf("Most Inner X: %d\\n", x);
        }
        
        printf("Back to first inner X: %d\\n", x);
    }
    
    printf("Back to outer X: %d\\n", x);
    
    return 0;
}`,
      explanation: [
        'Each {} creates a new scope',
        'Inner scope can declare variables with same name',
        'Inner variable shadows (hides) outer variable',
        'Inner variables destroyed when block ends',
        'Outer x still 10, not affected by inner',
        'Nesting: can have many levels',
        'Most inner scope takes precedence',
        'When inner block ends, inner x destroyed',
        'Demonstrates variable scope hierarchy',
        'Important for understanding C scoping rules'
      ],
      output: 'Outer X: 10\nInner X: 20\nMost Inner X: 30\nBack to first inner X: 20\nBack to outer X: 10'
    },

    {
      example: 'Example 5: Constants with const Keyword',
      code: `#include <stdio.h>

int main() {
    const int MAX_STUDENTS = 100;
    const float PI = 3.14159f;
    const char DELIMITER = ",";
    
    printf("Max Students: %d\\n", MAX_STUDENTS);
    printf("Pi: %.5f\\n", PI);
    printf("Delimiter: %c\\n", DELIMITER);
    
    // const variables cannot be changed
    // MAX_STUDENTS = 150;  // ERROR! Cannot modify const
    
    // But we can use them in expressions
    int total = MAX_STUDENTS * 2;
    printf("Total capacity: %d\\n", total);
    
    float radius = 5;
    float area = PI * radius * radius;
    printf("Circle area: %.2f\\n", area);
    
    return 0;
}`,
      explanation: [
        'const keyword makes variable unchangeable',
        'Must initialize when declared',
        'Attempting to modify causes compiler error',
        'Can use in expressions (read-only)',
        'Const int provides type safety',
        'Convention: const in ALL_CAPS',
        'Prevents accidental modifications',
        'Compiler optimizes const values',
        'Good for: fixed values, configuration',
        'Makes code intent clear and safe'
      ],
      output: 'Max Students: 100\nPi: 3.14159\nDelimiter: ,\nTotal capacity: 200\nCircle area: 78.54'
    },

    {
      example: 'Example 6: #define for Constants (Preprocessor)',
      code: `#include <stdio.h>

#define MAX_SIZE 1000
#define PI 3.14159
#define VERSION "2.0"

int main() {
    printf("Max Size: %d\\n", MAX_SIZE);
    printf("Pi: %f\\n", PI);
    printf("Version: %s\\n", VERSION);
    
    // #define replaces before compilation
    int array_size = MAX_SIZE;
    float circumference = 2 * PI * 5;
    
    printf("Array Size: %d\\n", array_size);
    printf("Circumference: %.5f\\n", circumference);
    
    printf("\\nConstants used in calculations\\n");
    
    return 0;
}`,
      explanation: [
        '#define is preprocessor directive (not compiled)',
        'Text replacement happens before compilation',
        '#define MAX_SIZE 1000 replaces MAX_SIZE with 1000',
        'No type checking with #define',
        'Convention: #define names in UPPER_CASE',
        'Used for: magic numbers, configuration',
        'Works for: integers, floats, strings',
        'More flexible than const (no type)',
        'Faster than const (compile-time replacement)',
        'Choice: #define for macros, const for typed constants'
      ],
      output: 'Max Size: 1000\nPi: 3.140000\nVersion: 2.0\nArray Size: 1000\nCircumference: 62.83186\n\nConstants used in calculations'
    },

    {
      example: 'Example 7: Static Variables (Retain Value)',
      code: `#include <stdio.h>

void counter() {
    static int count = 0;  // Initialized once
    count++;
    printf("Counter: %d\\n", count);
}

int main() {
    printf("Calling counter function:\\n");
    
    counter();  // count becomes 1
    counter();  // count becomes 2
    counter();  // count becomes 3
    counter();  // count becomes 4
    
    printf("\\nCounter retains value between calls\\n");
    
    return 0;
}`,
      explanation: [
        'static variables retain value between calls',
        'Initialized only once (not each call)',
        'Local scope but global lifetime',
        'Memory allocated for entire program',
        'Perfect for: function call counters',
        'Example use: id generation, tracking calls',
        'static int count = 0 initializes on first call',
        'Subsequent calls skip initialization',
        'Value persists across multiple calls',
        'Useful for: state tracking, statistics'
      ],
      output: 'Calling counter function:\nCounter: 1\nCounter: 2\nCounter: 3\nCounter: 4\n\nCounter retains value between calls'
    },

    {
      example: 'Example 8: Extern Variables (Other Files)',
      code: `#include <stdio.h>

// Declare but don't define
extern int external_var;

void print_external() {
    printf("External variable: %d\\n", external_var);
}

int main() {
    print_external();
    return 0;
}

// Definition (in actual file: main.c would link with file defining this)
// int external_var = 999;`,
      explanation: [
        'extern declares variable from another file',
        'Variable defined in another source file',
        'Allows communication between files',
        'extern int var; says "it\'s defined elsewhere"',
        'Useful for: shared globals across files',
        'Requires linking files together',
        'Single source file shouldn\'t repeat definition',
        'Only one definition per variable',
        'Multiple extern declarations allowed',
        'Important for: modular C programs'
      ],
      output: 'External variable: 999\n(if linked with file defining external_var)'
    },

    {
      example: 'Example 9: Variable Assignment and Modification',
      code: `#include <stdio.h>

int main() {
    int x = 10;
    int y = 20;
    
    printf("Initial: x=%d, y=%d\\n", x, y);
    
    // Modify variables
    x = 15;
    y = y + 5;  // y becomes 25
    
    printf("After modification: x=%d, y=%d\\n", x, y);
    
    // Swap using temp variable
    int temp = x;
    x = y;
    y = temp;
    
    printf("After swap: x=%d, y=%d\\n", x, y);
    
    // Compound assignment operators
    x += 5;   // x = x + 5
    y -= 3;   // y = y - 3
    
    printf("After compound ops: x=%d, y=%d\\n", x, y);
    
    return 0;
}`,
      explanation: [
        'Assignment: variable = value replaces old value',
        'x = 15 sets x to 15',
        'y = y + 5 uses old value to calculate new',
        'Swap pattern: use temp variable',
        'Compound operators: +=, -=, *=, /=',
        'x += 5 equivalent to x = x + 5',
        'Operators modify and reassign in one step',
        'Variables mutable unless const',
        'Assignment creates new value in memory',
        'Old value lost after assignment'
      ],
      output: 'Initial: x=10, y=20\nAfter modification: x=15, y=25\nAfter swap: x=25, y=15\nAfter compound ops: x=30, y=12'
    },

    {
      example: 'Example 10: Working with Multiple Variables',
      code: `#include <stdio.h>

int main() {
    // Student information using multiple variables
    char name_initial = 'J';
    int student_id = 1001;
    float gpa = 3.75f;
    const int max_courses = 5;
    
    printf("=== Student Profile ===\\n\\n");
    printf("Initial: %c\\n", name_initial);
    printf("Student ID: %d\\n", student_id);
    printf("GPA: %.2f\\n", gpa);
    printf("Max Courses: %d\\n", max_courses);
    
    // Update variables
    gpa = 3.85f;
    student_id++;  // Increment operator
    
    printf("\\n=== Updated Profile ===\\n\\n");
    printf("New GPA: %.2f\\n", gpa);
    printf("New ID: %d\\n", student_id);
    
    // Calculate
    int total_possible_credits = max_courses * 4;
    printf("Total Possible Credits: %d\\n", total_possible_credits);
    
    return 0;
}`,
      explanation: [
        'Real program uses multiple related variables',
        'Group related data in same logical block',
        'Use meaningful variable names',
        'char, int, float, const for different data',
        'student_id++ equivalent to student_id = student_id + 1',
        'Unary operators: ++ (increment), -- (decrement)',
        'Pre-increment: ++x (increment then use)',
        'Post-increment: x++ (use then increment)',
        'Updates persist in subsequent operations',
        'Professional code organizes related variables'
      ],
      output: '=== Student Profile ===\n\nInitial: J\nStudent ID: 1001\nGPA: 3.75\nMax Courses: 5\n\n=== Updated Profile ===\n\nNew GPA: 3.85\nNew ID: 1002\nTotal Possible Credits: 20'
    }
  ],

  keyPoints: [
    'Variables store data in memory with name, type, value, address',
    'Initialization: type name = value; sets value when created',
    'Scope: local (inside function/block), global (outside)',
    'Local variables destroyed when block ends',
    'Global variables exist for entire program',
    'const keyword prevents modification after initialization',
    '#define for preprocessor constants (text replacement)',
    'static variables retain value between function calls',
    'extern declares variable from another source file',
    'Always initialize variables before use (avoid garbage values)'
  ]
};
