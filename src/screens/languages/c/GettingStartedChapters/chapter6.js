// Chapter 6: Keywords and Identifiers
export const gettingStartedChapter6 = {
  id: 'keywords_identifiers',
  title: 'Chapter 6: Keywords and Identifiers - C Language Building Blocks',
  description: 'Learn about C keywords (reserved words) and identifiers (variable names)',
  info: `Keywords are reserved words that have special meaning in C. You cannot use them as variable names. Identifiers are names you create for variables, functions, and constants.

C has 32 keywords that control program flow and structure. Understanding keywords helps you read and write correct C code. Identifiers must follow naming rules and conventions.

This chapter covers all keywords, their purposes, and rules for creating valid identifiers. Good naming improves code readability.`,

  useCases: [
    { case: 'Variable Naming', example: 'Create meaningful variable names' },
    { case: 'Code Readability', example: 'Others understand your code easily' },
    { case: 'Avoiding Errors', example: 'Prevent using reserved keywords' },
    { case: 'Following Standards', example: 'Use industry naming conventions' },
    { case: 'Debugging', example: 'Find naming conflicts quickly' },
    { case: 'Learning Concepts', example: 'Understand what each keyword does' }
  ],

  features: [
    { feature: '32 Keywords', explanation: 'Fixed set of reserved words' },
    { feature: 'Control Flow', explanation: 'if, else, while, for, switch' },
    { feature: 'Data Types', explanation: 'int, float, char, void, etc.' },
    { feature: 'Naming Rules', explanation: 'Specific requirements for identifiers' },
    { feature: 'Type Qualifiers', explanation: 'const, static, volatile' }
  ],

  types: [
    {
      type: 'Data Type Keywords',
      definition: 'Define variable types',
      example: 'int, float, char, double, void',
      use: 'Declaring variables'
    },
    {
      type: 'Control Flow Keywords',
      definition: 'Direct program execution',
      example: 'if, else, for, while, switch, break',
      use: 'Making decisions and loops'
    },
    {
      type: 'Qualifier Keywords',
      definition: 'Modify variable behavior',
      example: 'const, static, extern, volatile',
      use: 'Advanced variable control'
    }
  ],

  sections: [
    {
      sectionTitle: 'All 32 C Keywords',
      sectionDescription: 'Complete list and categories',
      content: 'Data Types: auto, char, double, float, int, long, short, signed, unsigned, void. Control Flow: break, case, continue, default, do, else, for, goto, if, return, switch, while. Qualifiers: const, extern, register, static, volatile. Other: enum, sizeof, struct, typedef, union. Each keyword has specific syntax and purpose. Cannot be used as variable/function names.'
    },
    {
      sectionTitle: 'Identifier Naming Rules',
      sectionDescription: 'What makes valid identifier names',
      content: 'Rule 1: Start with letter (a-z, A-Z) or underscore (_). Rule 2: Subsequent characters: letters, digits, underscores. Rule 3: Case sensitive (age ≠ Age ≠ AGE). Rule 4: No spaces or special characters. Rule 5: Cannot be C keyword. Rule 6: Length: effective limit ~31 characters. Example valid: myVar, _private, count123, MAX_SIZE. Example invalid: 123num (starts with digit), my-var (hyphen), my var (space), return (keyword).'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Valid and Invalid Identifiers',
      code: `#include <stdio.h>

int main() {
    // VALID identifiers - different naming styles
    int age;
    float salary;
    char name[50];
    int MAX_SIZE;
    int _private;
    int result123;
    
    // Values
    age = 25;
    salary = 50000.5;
    MAX_SIZE = 100;
    _private = 42;
    result123 = 999;
    
    printf("Valid Identifier Examples:\\n");
    printf("age = %d\\n", age);
    printf("salary = %.1f\\n", salary);
    printf("MAX_SIZE = %d\\n", MAX_SIZE);
    printf("_private = %d\\n", _private);
    printf("result123 = %d\\n", result123);
    
    // Case sensitivity demonstration
    int myVar = 10;
    int MyVar = 20;
    int MYVAR = 30;
    
    printf("\\nCase Sensitivity:\\n");
    printf("myVar = %d\\n", myVar);
    printf("MyVar = %d\\n", MyVar);
    printf("MYVAR = %d\\n", MYVAR);
    
    return 0;
}`,
      explanation: [
        'Valid names: start with letter or _',
        'Can contain letters, digits, underscores',
        'Different naming conventions shown',
        'UPPERCASE for constants by convention',
        'camelCase for variables',
        'snake_case alternative style',
        'Case sensitive: myVar ≠ MyVar',
        'All three are different variables',
        'Choose consistent style',
        'Improves code readability'
      ],
      output: 'Valid Identifier Examples:\nage = 25\nsalary = 50000.5\nMAX_SIZE = 100\n_private = 42\nresult123 = 999\n\nCase Sensitivity:\nmyVar = 10\nMyVar = 20\nMYVAR = 30'
    },

    {
      example: 'Example 2: Data Type Keywords',
      code: `#include <stdio.h>

int main() {
    // Data type keywords demonstration
    
    // Integer types
    int intValue = 100;
    short shortValue = 10;
    long longValue = 100000L;
    unsigned int posOnly = 50;
    
    printf("Integer Types:\\n");
    printf("int: %d\\n", intValue);
    printf("short: %d\\n", shortValue);
    printf("long: %ld\\n", longValue);
    printf("unsigned int: %u\\n", posOnly);
    
    // Floating point types
    float floatValue = 3.14f;
    double doubleValue = 3.14159265359;
    
    printf("\\nFloating Point Types:\\n");
    printf("float: %.2f\\n", floatValue);
    printf("double: %.11f\\n", doubleValue);
    
    // Character type
    char charValue = 'A';
    
    printf("\\nCharacter Type:\\n");
    printf("char: %c (ASCII: %d)\\n", charValue, charValue);
    
    // Void type (no value)
    printf("\\nVoid Type:\\n");
    printf("void return function (no output)\\n");
    
    return 0;
}`,
      explanation: [
        'int: standard integer',
        'short: smaller integer',
        'long: larger integer',
        'unsigned: positive only',
        'float: single precision decimal',
        'double: double precision decimal',
        'char: single character',
        'void: no value/return',
        'Different keywords different sizes',
        'Choose based on needs'
      ],
      output: 'Integer Types:\nint: 100\nshort: 10\nlong: 100000\nunsigned int: 50\n\nFloating Point Types:\nfloat: 3.14\ndouble: 3.14159265359\n\nCharacter Type:\nchar: A (ASCII: 65)\n\nVoid Type:\nvoid return function (no output)'
    },

    {
      example: 'Example 3: Control Flow Keywords',
      code: `#include <stdio.h>

int main() {
    printf("=== Control Flow Keywords ===\\n\\n");
    
    // if-else keyword
    printf("if-else:\\n");
    int score = 85;
    if (score >= 80) {
        printf("Pass!\\n");
    } else {
        printf("Fail!\\n");
    }
    
    printf("\\n");
    
    // for loop
    printf("for loop:\\n");
    for (int i = 1; i <= 3; i++) {
        printf("Iteration %d\\n", i);
    }
    
    printf("\\n");
    
    // while loop
    printf("while loop:\\n");
    int count = 0;
    while (count < 3) {
        printf("Count: %d\\n", count);
        count++;
    }
    
    printf("\\n");
    
    // switch statement
    printf("switch statement:\\n");
    int choice = 2;
    switch (choice) {
        case 1:
            printf("Option 1\\n");
            break;
        case 2:
            printf("Option 2\\n");
            break;
        case 3:
            printf("Option 3\\n");
            break;
        default:
            printf("Invalid option\\n");
            break;
    }
    
    return 0;
}`,
      explanation: [
        'if: conditional execution',
        'else: alternative branch',
        'for: counted loop',
        'while: conditional loop',
        'switch: multi-way decision',
        'case: option in switch',
        'break: exit loop/switch',
        'default: default case',
        'continue: skip iteration',
        'return: exit function'
      ],
      output: '=== Control Flow Keywords ===\n\nif-else:\nPass!\n\nfor loop:\nIteration 1\nIteration 2\nIteration 3\n\nwhile loop:\nCount: 0\nCount: 1\nCount: 2\n\nswitch statement:\nOption 2'
    },

    {
      example: 'Example 4: Qualifier Keywords',
      code: `#include <stdio.h>

// const keyword
const int FIXED_SIZE = 100;

// static keyword - local variable
void incrementCounter() {
    static int callCount = 0;  // Retains value
    callCount++;
    printf("Function called: %d times\\n", callCount);
}

int main() {
    printf("=== Qualifier Keywords ===\\n\\n");
    
    // const - cannot change
    printf("const keyword:\\n");
    const float PI = 3.14159;
    printf("PI = %.5f (cannot change)\\n", PI);
    // PI = 3.14;  // ERROR - const!
    
    printf("\\n");
    
    // static - persists
    printf("static keyword (persists across calls):\\n");
    incrementCounter();
    incrementCounter();
    incrementCounter();
    
    printf("\\n");
    
    // Signing for integers
    printf("signed vs unsigned:\\n");
    signed int negative = -10;
    unsigned int positive = 10;
    printf("signed: %d\\n", negative);
    printf("unsigned: %u\\n", positive);
    
    return 0;
}`,
      explanation: [
        'const: value cannot be modified',
        'static: persists between calls',
        'extern: defined elsewhere',
        'volatile: compiler optimize carefully',
        'register: store in CPU register',
        'signed: negative to positive',
        'unsigned: positive only',
        'Modifies variable behavior',
        'Advanced but important',
        'Improves code safety'
      ],
      output: '=== Qualifier Keywords ===\n\nconst keyword:\nPI = 3.14159 (cannot change)\n\nstatic keyword (persists across calls):\nFunction called: 1 times\nFunction called: 2 times\nFunction called: 3 times\n\nsigned vs unsigned:\nsigned: -10\nunsigned: 10'
    },

    {
      example: 'Example 5: sizeof Operator',
      code: `#include <stdio.h>

int main() {
    printf("=== sizeof Operator ===\\n\\n");
    
    // Basic types
    printf("Size of basic types (in bytes):\\n");
    printf("char: %zu\\n", sizeof(char));
    printf("int: %zu\\n", sizeof(int));
    printf("short: %zu\\n", sizeof(short));
    printf("long: %zu\\n", sizeof(long));
    printf("float: %zu\\n", sizeof(float));
    printf("double: %zu\\n", sizeof(double));
    
    printf("\\n");
    
    // User-defined types
    struct Point {
        int x;
        int y;
    };
    
    printf("User-defined types:\\n");
    printf("struct Point: %zu\\n", sizeof(struct Point));
    
    // Arrays
    printf("\\nArrays:\\n");
    int arr[10];
    printf("int[10]: %zu\\n", sizeof(arr));
    
    // Pointer sizes
    printf("\\nPointers:\\n");
    int *ptr;
    printf("int*: %zu\\n", sizeof(ptr));
    
    return 0;
}`,
      explanation: [
        'sizeof keyword returns bytes',
        'Useful for memory calculation',
        'char typically 1 byte',
        'int typically 4 bytes',
        'Varies by system and compiler',
        'Arrays: total size of elements',
        'Pointers usually 4 or 8 bytes',
        'Structs sum of members',
        'Important for memory management',
        'Platform-dependent'
      ],
      output: '=== sizeof Operator ===\n\nSize of basic types (in bytes):\nchar: 1\nint: 4\nshort: 2\nlong: 8\nfloat: 4\ndouble: 8\n\nUser-defined types:\nstruct Point: 8\n\nArrays:\nint[10]: 40\n\nPointers:\nint*: 8'
    },

    {
      example: 'Example 6: Struct and Typedef Keywords',
      code: `#include <stdio.h>

// Define structure without typedef
struct Student {
    int id;
    char name[50];
    float gpa;
};

// Define structure with typedef
typedef struct {
    int rollNo;
    char subject[50];
    float marks;
} Result;

int main() {
    printf("=== struct and typedef Keywords ===\\n\\n");
    
    // Using struct
    struct Student student1;
    student1.id = 101;
    scanf("%s", student1.name);
    student1.gpa = 3.8;
    
    printf("Student: %s\\n", student1.name);
    printf("GPA: %.1f\\n\\n", student1.gpa);
    
    // Using typedef
    Result result1;
    result1.rollNo = 101;
    strcpy(result1.subject, "Mathematics");
    result1.marks = 95;
    
    printf("Result:\\n");
    printf("Subject: %s\\n", result1.subject);
    printf("Marks: %.1f\\n", result1.marks);
    
    return 0;
}`,
      explanation: [
        'struct: combines multiple data types',
        'struct uses struct keyword always',
        'typedef: creates alias for type',
        'typedef shorter, more convenient',
        'Member access with dot (.)',
        'Pointer to struct uses arrow (->)',
        'Useful for complex data',
        'Improves code organization',
        'Less typing with typedef',
        'Choice between style preference'
      ],
      output: '=== struct and typedef Keywords ===\n\nStudent: Alice\nGPA: 3.8\n\nResult:\nSubject: Mathematics\nMarks: 95.0'
    },

    {
      example: 'Example 7: goto and Label Keywords',
      code: `#include <stdio.h>

int main() {
    printf("=== goto Keyword (avoid when possible) ===\\n\\n");
    
    int i = 0;
    
    START:  // Label
    if (i >= 5) {
        printf("Done!\\n");
        goto END;  // Jump to END label
    }
    
    printf("i = %d\\n", i);
    i++;
    goto START;  // Jump back to START
    
    END:  // Final label
    printf("Program ended.\\n");
    
    printf("\\n--- Better alternative with loop ---\\n");
    for (int j = 0; j < 5; j++) {
        printf("j = %d\\n", j);
    }
    printf("Done!\\n");
    
    return 0;
}`,
      explanation: [
        'goto jumps to label',
        'label: defined with colon',
        'goto considered bad practice',
        'Makes code hard to follow',
        'Use loops/functions instead',
        'Sometimes unavoidable (rare)',
        'Control flow becomes "spaghetti"',
        'Example shows poor vs good',
        'Loops cleaner and safer',
        'Avoid goto in modern C'
      ],
      output: '=== goto Keyword (avoid when possible) ===\n\ni = 0\ni = 1\ni = 2\ni = 3\ni = 4\nDone!\nProgram ended.\n\n--- Better alternative with loop ---\nj = 0\nj = 1\nj = 2\nj = 3\nj = 4\nDone!'
    },

    {
      example: 'Example 8: Enum Keyword for Named Constants',
      code: `#include <stdio.h>

// Enum for days of week
enum Days {
    MONDAY = 1,
    TUESDAY,
    WEDNESDAY,
    THURSDAY,
    FRIDAY,
    SATURDAY,
    SUNDAY
};

// Enum for colors
enum Colors {
    RED = 0,
    GREEN = 1,
    BLUE = 2
};

int main() {
    printf("=== enum Keyword ===\\n\\n");
    
    printf("Days of week:\\n");
    enum Days today = FRIDAY;
    printf("Today: %d\\n", today);
    
    printf("\\n");
    
    // Using enum in conditions
    printf("Day comparison:\\n");
    if (today == FRIDAY) {
        printf("Today is Friday!\\n");
    }
    
    printf("\\n");
    
    // Loop through enum
    printf("All days:\\n");
    for (int i = MONDAY; i <= SUNDAY; i++) {
        printf("Day %d\\n", i);
    }
    
    printf("\\n");
    
    // Using enum for colors
    enum Colors myColor = BLUE;
    printf("\\nColor: %d\\n", myColor);
    
    return 0;
}`,
      explanation: [
        'enum creates set of named constants',
        'Values auto-increment by default',
        'First value is 0 by default',
        'Can assign specific values',
        'More readable than magic numbers',
        'Type-safe compared to #define',
        'Useful for multiple related values',
        'Enum in conditions clear',
        'Better than numbers everywhere',
        'Industry-standard practice'
      ],
      output: '=== enum Keyword ===\n\nDays of week:\nToday: 5\n\nDay comparison:\nToday is Friday!\n\nAll days:\nDay 1\nDay 2\nDay 3\nDay 4\nDay 5\nDay 6\nDay 7\n\nColor: 2'
    },

    {
      example: 'Example 9: Union and Combined Keywords',
      code: `#include <stdio.h>

// Union - shares same memory
union Data {
    int intValue;
    float floatValue;
    char charValue;
};

int main() {
    printf("=== union Keyword ===\\n\\n");
    
    union Data data;
    
    printf("Size of union: %zu bytes\\n", sizeof(data));
    printf("Size of int: %zu\\n", sizeof(int));
    printf("Size of float: %zu\\n", sizeof(float));
    
    printf("\\n--- Union Behavior ---\\n");
    
    // Assign to int member
    data.intValue = 10;
    printf("After setting intValue = 10:\\n");
    printf("intValue: %d\\n", data.intValue);
    printf("floatValue: %f\\n", data.floatValue);
    
    printf("\\n");
    
    // Assign to float member (overwrites)
    data.floatValue = 3.14;
    printf("After setting floatValue = 3.14:\\n");
    printf("intValue: %d\\n", data.intValue);
    printf("floatValue: %f\\n", data.floatValue);
    
    printf("\\n");
    
    printf("Note: Union members share memory!\\n");
    printf("Changing one affects others.\\n");
    
    return 0;
}`,
      explanation: [
        'union shares same memory space',
        'struct allocates separate space',
        'union size = largest member',
        'Only one member at a time',
        'Changing one affects others',
        'Memory efficient for mutually exclusive',
        'Union vs struct important difference',
        'Less commonly used than struct',
        'Useful for special situations',
        'Hardware programming uses unions'
      ],
      output: '=== union Keyword ===\n\nSize of union: 4 bytes\nSize of int: 4\nSize of float: 4\n\n--- Union Behavior ---\n\nAfter setting intValue = 10:\nintValue: 10\nfloatValue: 0.000000\n\nAfter setting floatValue = 3.14:\nintValue: 1069547520\nfloatValue: 3.140000\n\nNote: Union members share memory!\nChanging one affects others.'
    },

    {
      example: 'Example 10: Complete Naming Convention Guide',
      code: `#include <stdio.h>

// Naming conventions guide

// Constants: UPPER_CASE
#define MAX_SIZE 100
#define PI 3.14159

// Global variables: camelCase with g_ prefix
int g_globalCounter = 0;
float g_globalPI = 3.14;

// Function: camelCase
void displayMenu() {
    printf("Menu:\\n");
}

// Better variable names
int calculateSum(int firstNumber, int secondNumber, int thirdNumber) {
    return firstNumber + secondNumber + thirdNumber;
}

int main() {
    printf("=== Naming Conventions ===\\n\\n");
    
    // Local variables: camelCase (lowerCamelCase)
    int studentAge = 20;
    float studentGPA = 3.8;
    char studentName[] = "Alice";
    
    // Array: plural or descriptive
    int scores[5] = {85, 90, 78, 92, 88};
    
    // Boolean-like names
    int isActive = 1;
    int hasPermission = 0;
    int shouldExit = 0;
    
    printf("Student: %s\\n", studentName);
    printf("Age: %d\\n", studentAge);
    printf("GPA: %.1f\\n", studentGPA);
    printf("Active: %d\\n", isActive);
    printf("Permission: %d\\n", hasPermission);
    
    printf("\\n");
    printf("Sum of scores: %d\\n", 
           calculateSum(scores[0], scores[1], scores[2]));
    
    printf("\\nConventions Used:\\n");
    printf("- Constants: UPPER_CASE\\n");
    printf("- Variables: camelCase\\n");
    printf("- Functions: camelCase\\n");
    printf("- Globals: g_ prefix\\n");
    printf("- Boolean: is/has/should prefix\\n");
    
    return 0;
}`,
      explanation: [
        'Consistent naming improves readability',
        'Constants: UPPER_CASE (ALL_CAPS)',
        'Variables: camelCase (lowerCamelCase)',
        'Functions: camelCase',
        'Globals: g_ or gPrefix convention',
        'Boolean: is/has/should prefix',
        'Avoid single letters (except i in loops)',
        'Use meaningful names',
        'Helps team understand code',
        'Industry standards improve collaboration'
      ],
      output: '=== Naming Conventions ===\n\nStudent: Alice\nAge: 20\nGPA: 3.8\nActive: 1\nPermission: 0\n\nSum of scores: 253\n\nConventions Used:\n- Constants: UPPER_CASE\n- Variables: camelCase\n- Functions: camelCase\n- Globals: g_ prefix\n- Boolean: is/has/should prefix'
    }
  ],

  keyPoints: [
    'C has 32 reserved keywords that cannot be used as variable names',
    'Keywords include: int, float, char, if, else, for, while, switch',
    'Identifiers must start with letter or underscore',
    'Identifiers can contain letters, digits, underscores',
    'Identifiers are case-sensitive (myVar ≠ MyVar)',
    'Cannot use special characters except underscore',
    'Effective identifier length limit ~31 characters',
    'Use camelCase for variables, UPPER_CASE for constants',
    'Avoid single-letter names except in loops',
    'Good naming makes code maintainable and understandable'
  ]
};
