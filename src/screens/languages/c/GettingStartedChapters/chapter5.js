// Chapter 5: Structure of a C Program
export const gettingStartedChapter5 = {
  id: 'program_structure',
  title: 'Chapter 5: Structure of a C Program - The Building Blocks',
  description: 'Understand the anatomy of C programs: headers, declarations, main function, functions',
  info: `Every C program follows a logical structure. Understanding this structure helps you write better code and understand how programs work. The structure includes:
- Documentation and headers
- Include statements for libraries
- Global variable declarations
- Function declarations (prototypes)
- Main function definition
- Supporting function definitions

This chapter shows how these parts fit together and why organization matters for larger programs.`,

  useCases: [
    { case: 'Program Organization', example: 'Structure code logically and clearly' },
    { case: 'Team Projects', example: 'Multiple developers working together' },
    { case: 'Large Programs', example: 'Handle thousands of lines of code' },
    { case: 'Debugging', example: 'Find and fix bugs faster with clear structure' },
    { case: 'Documentation', example: 'Make code understandable to others' },
    { case: 'Best Practices', example: 'Follow industry-standard conventions' }
  ],

  features: [
    { feature: 'Modular Design', explanation: 'Separate concerns into functions' },
    { feature: 'Header Files', explanation: 'Reusable function declarations' },
    { feature: 'Comments', explanation: 'Explain code intent and logic' },
    { feature: 'Function Prototypes', explanation: 'Declare functions before use' },
    { feature: 'Logical Flow', explanation: 'Easy to follow program structure' }
  ],

  types: [
    {
      type: 'Simple Program',
      definition: 'Single function without external files',
      example: 'Calculations, small utilities',
      use: 'Learning, simple tasks'
    },
    {
      type: 'Modular Program',
      definition: 'Multiple functions in one file',
      example: 'Libraries with helper functions',
      use: 'Code reuse, organization'
    },
    {
      type: 'Multi-File Program',
      definition: 'Code split across multiple files',
      example: 'Large applications with headers',
      use: 'Big projects, team development'
    }
  ],

  sections: [
    {
      sectionTitle: 'Typical C Program Structure',
      sectionDescription: 'Section order and purpose',
      content: 'Section 1: Comments/Documentation (purpose, author, date). Section 2: #include directives (libraries needed). Section 3: Global variables (accessible everywhere). Section 4: Function prototypes/declarations (tells compiler functions exist). Section 5: int main() function (entry point and main logic). Section 6: Supporting function definitions (helper functions). Following this order makes code predictable and maintainable.'
    },
    {
      sectionTitle: 'Key Components Explained',
      sectionDescription: 'Purpose of each part',
      content: '#include <stdio.h> loads library. #define creates constants. Global variables declared outside functions. Function prototype: int add(int, int); tells compiler about function. Function definition: int add(int a, int b) { } is actual implementation. Main has return 0 at end. Files typically end after last function definition. Compilation reads top-to-bottom, combining all parts.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Simplest Program Structure',
      code: `// Program: Hello World
// Purpose: Demonstrate program structure
// Author: Student
// Date: 2024

#include <stdio.h>

int main() {
    printf("Welcome to C!\\n");
    return 0;
}`,
      explanation: [
        'Comments start with // (single line)',
        'Documentation explains purpose',
        'One #include statement',
        'main() is entry point',
        'Single statement inside',
        'return 0 ends program successfully',
        'Braces {} define function body',
        'Semicolon ends statements',
        'Very basic structure',
        'Foundation for more complex programs'
      ],
      output: 'Welcome to C!'
    },

    {
      example: 'Example 2: Program with Multiple Output',
      code: `/* 
 * Program: Certificate Display
 * Purpose: Show formatted output structure
 * Date: 2024
 */

#include <stdio.h>

int main() {
    // Print header
    printf("==================================\\n");
    printf("    Certificate of Completion\\n");
    printf("==================================\\n\\n");
    
    // Print details
    printf("This certifies that:\\n");
    printf("Name: Student\\n");
    printf("Course: C Programming\\n");
    printf("Date: 2024\\n\\n");
    
    // Print signature
    printf("Authorized by: Program\\n");
    printf("==================================\\n");
    
    return 0;
}`,
      explanation: [
        '/* */ for multi-line comments',
        'Comments at top explain purpose',
        'Multiple printf statements',
        '#include only at top',
        'Organization: header, content, footer',
        'Similar output grouped together',
        'Comments between sections',
        'Escape sequences for formatting',
        'Logical flow of code',
        'Easy to modify and extend'
      ],
      output: '==================================\n    Certificate of Completion\n==================================\n\nThis certifies that:\nName: Student\nCourse: C Programming\nDate: 2024\n\nAuthorized by: Program\n=================================='
    },

    {
      example: 'Example 3: Global Variables and Local Variables',
      code: `#include <stdio.h>

// Global variable - accessible in all functions
int globalCounter = 0;
float globalPI = 3.14159;

int main() {
    // Local variables - only in main()
    int localNum = 10;
    float localValue = 2.5;
    
    printf("Inside main():\\n");
    printf("Global counter: %d\\n", globalCounter);
    printf("Global PI: %.4f\\n", globalPI);
    printf("Local localNum: %d\\n", localNum);
    printf("Local localValue: %.1f\\n", localValue);
    
    // Calculation using both
    printf("\\nCalculation:\\n");
    printf("localNum * globalPI = %.2f\\n", localNum * globalPI);
    
    return 0;
}`,
      explanation: [
        'Global variables declared outside functions',
        'Global accessible everywhere in program',
        'Local variables inside function',
        'Local only accessible in that function',
        'Scope determines variable lifetime',
        'Global initialization: globalCounter = 0',
        'Local variables on function entry',
        'Best: use local when possible',
        'Global when multiple functions need',
        'Good practice: minimize globals'
      ],
      output: 'Inside main():\nGlobal counter: 0\nGlobal PI: 3.1416\nLocal localNum: 10\nLocal localValue: 2.5\n\nCalculation:\nlocalNum * globalPI = 31.42'
    },

    {
      example: 'Example 4: Using Function Prototypes',
      code: `#include <stdio.h>

// Function prototypes (declarations)
int add(int a, int b);
int subtract(int a, int b);
int multiply(int a, int b);
float divide(int a, int b);

int main() {
    int x = 20, y = 5;
    
    printf("Math Operations:\\n");
    printf("%d + %d = %d\\n", x, y, add(x, y));
    printf("%d - %d = %d\\n", x, y, subtract(x, y));
    printf("%d * %d = %d\\n", x, y, multiply(x, y));
    printf("%d / %d = %.2f\\n", x, y, divide(x, y));
    
    return 0;
}

// Function definitions (implementations)
int add(int a, int b) {
    return a + b;
}

int subtract(int a, int b) {
    return a - b;
}

int multiply(int a, int b) {
    return a * b;
}

float divide(int a, int b) {
    if (b == 0) return 0;
    return (float)a / b;
}`,
      explanation: [
        'Prototypes at top tell compiler about functions',
        'Tells compiler: return type, name, parameters',
        'Allows using functions before definition',
        'Definitions later in file',
        'main() calls functions with parameters',
        'Functions return calculated values',
        'Organized: prototypes, main, definitions',
        'Professional structure',
        'Easy to maintain and modify',
        'Clear separation of concerns'
      ],
      output: 'Math Operations:\n20 + 5 = 25\n20 - 5 = 15\n20 * 5 = 100\n20 / 5 = 4.00'
    },

    {
      example: 'Example 5: Helper Functions with main()',
      code: `#include <stdio.h>

// Helper function - prints a line
void printLine() {
    for (int i = 0; i < 30; i++) {
        printf("-");
    }
    printf("\\n");
}

// Helper function - prints header
void printHeader(char *title) {
    printLine();
    printf("*** %s ***\\n", title);
    printLine();
}

int main() {
    printHeader("Employee Record");
    
    printf("Name: John Doe\\n");
    printf("ID: 001\\n");
    printf("Department: IT\\n");
    
    printHeader("Projects");
    
    printf("1. Database Design\\n");
    printf("2. Web Application\\n");
    printf("3. Mobile App\\n");
    
    printHeader("End");
    
    return 0;
}`,
      explanation: [
        'void means function returns nothing',
        'printLine() helper for repeated output',
        'printHeader() uses printLine()',
        'Function calling another function',
        'Code reuse reduces repetition',
        'Makes main() cleaner and shorter',
        'Easy to modify formatting globally',
        'main() focuses on logic',
        'Helpers handle formatting',
        'Professional code organization'
      ],
      output: '------------------------------\n*** Employee Record ***\n------------------------------\nName: John Doe\nID: 001\nDepartment: IT\n------------------------------\n*** Projects ***\n------------------------------\n1. Database Design\n2. Web Application\n3. Mobile App\n------------------------------\n*** End ***\n------------------------------'
    },

    {
      example: 'Example 6: Program with Constants',
      code: `#include <stdio.h>

// Define constants
#define TAX_RATE 0.18
#define DISCOUNT_RATE 0.10
#define MIN_SALARY 5000

int main() {
    // Variables
    float salary = 50000;
    float bonus = 5000;
    
    // Calculations using constants
    float totalIncome = salary + bonus;
    float taxAmount = totalIncome * TAX_RATE;
    float afterTax = totalIncome - taxAmount;
    float discount = afterTax * DISCOUNT_RATE;
    float netAmount = afterTax - discount;
    
    // Display
    printf("Income Calculation\\n");
    printLine();
    
    printf("Salary: %.2f\\n", salary);
    printf("Bonus: %.2f\\n", bonus);
    printf("Total Income: %.2f\\n", totalIncome);
    printf("\\n");
    
    printf("Tax Rate: %.0f%%\\n", TAX_RATE * 100);
    printf("Tax Amount: %.2f\\n", taxAmount);
    printf("After Tax: %.2f\\n", afterTax);
    printf("\\n");
    
    printf("Discount Rate: %.0f%%\\n", DISCOUNT_RATE * 100);
    printf("Discount: %.2f\\n", discount);
    printf("Net Amount: %.2f\\n\\n", netAmount);
    
    if (salary < MIN_SALARY) {
        printf("Salary below minimum!\\n");
    } else {
        printf("Salary meets minimum requirements.\\n");
    }
    
    return 0;
}

void printLine() {
    printf("------------------\\n");
}`,
      explanation: [
        '#define creates constants (not variables)',
        'Constants used like variables in code',
        'Different from variables: no memory',
        'Changed at compile time, not runtime',
        'Makes code maintainable',
        'Change value once, affects everywhere',
        'Good for fixed values',
        'MV: multiply by 100 for percentage',
        'Program clarity improves',
        'Industry-standard practice'
      ],
      output: 'Income Calculation\n------------------\nSalary: 50000.00\nBonus: 5000.00\nTotal Income: 55000.00\n\nTax Rate: 18%\nTax Amount: 9900.00\nAfter Tax: 45100.00\n\nDiscount Rate: 10%\nDiscount: 4510.00\nNet Amount: 40590.00\n\nSalary meets minimum requirements.'
    },

    {
      example: 'Example 7: Organized Multi-Function Program',
      code: `#include <stdio.h>

// Macros
#define TWO_PI (2 * 3.14159)

// Prototypes
float circleArea(float radius);
float circleCircumference(float radius);
void printResults(float radius, float area, float circumference);

int main() {
    float radius1 = 5;
    float radius2 = 10;
    
    printf("=== Circle Calculations ===\\n\\n");
    
    // First circle
    float area1 = circleArea(radius1);
    float circ1 = circleCircumference(radius1);
    printResults(radius1, area1, circ1);
    
    printf("\\n");
    
    // Second circle
    float area2 = circleArea(radius2);
    float circ2 = circleCircumference(radius2);
    printResults(radius2, area2, circ2);
    
    return 0;
}

float circleArea(float radius) {
    return 3.14159 * radius * radius;
}

float circleCircumference(float radius) {
    return TWO_PI * radius;
}

void printResults(float radius, float area, float circumference) {
    printf("Radius: %.1f\\n", radius);
    printf("Area: %.2f\\n", area);
    printf("Circumference: %.2f\\n", circumference);
}`,
      explanation: [
        'Clear organization: includes, macros, prototypes',
        'Main function focuses on logic',
        'Helper functions do calculations',
        'printResults reusable',
        'Separation of concerns',
        'Each function single purpose',
        'Easy to test each function',
        'Reuse functions in other programs',
        'Professional structure',
        'Scales to larger programs'
      ],
      output: '=== Circle Calculations ===\n\nRadius: 5.0\nArea: 78.54\nCircumference: 31.42\n\nRadius: 10.0\nArea: 314.16\nCircumference: 62.84'
    },

    {
      example: 'Example 8: Program with Clear Comments',
      code: `#include <stdio.h>

// Function to calculate factorial
int factorial(int n) {
    if (n <= 1) return 1;  // Base case
    return n * factorial(n - 1);  // Recursive case
}

// Function to calculate double factorial
int doubleFact(int n) {
    int result = 1;
    // Multiply every other number
    for (int i = n; i > 0; i -= 2) {
        result *= i;
    }
    return result;
}

int main() {
    printf("=== Factorial Programs ===\\n\\n");
    
    // Test regular factorial
    printf("Regular Factorial:\\n");
    for (int i = 1; i <= 6; i++) {
        printf("%d! = %d\\n", i, factorial(i));
    }
    
    printf("\\n");
    
    // Test double factorial
    printf("Double Factorial:\\n");
    for (int i = 6; i <= 10; i++) {
        printf("%d!! = %d\\n", i, doubleFact(i));
    }
    
    return 0;
}`,
      explanation: [
        'Comments explain complex logic',
        'Not just WHAT but WHY',
        'Base case and recursive case labeled',
        'Intent of loops clear',
        'Good comments improve readability',
        'Everyone understands code faster',
        'Future edits safer with comments',
        'Team development requires comments',
        'Over-commenting waste of space',
        'Balance is key'
      ],
      output: '=== Factorial Programs ===\n\nRegular Factorial:\n1! = 1\n2! = 2\n3! = 6\n4! = 24\n5! = 120\n6! = 720\n\nDouble Factorial:\n6!! = 48\n7!! = 105\n8!! = 384\n9!! = 945\n10!! = 3840'
    },

    {
      example: 'Example 9: Complete Structured Program',
      code: `#include <stdio.h>

// Constants
#define MAX_STUDENTS 100

// Function prototypes
void displayMenu();
float calculateAverage(float marks[], int count);
char getGrade(float average);
void printStudentReport(char *name, float average, char grade);

int main() {
    char studentName[50];
    float marks[5];
    int subjectCount = 5;
    
    printf("=== Student Grade System ===\\n\\n");
    
    // Input
    printf("Enter student name: ");
    scanf("%s", studentName);
    
    printf("Enter marks for %d subjects: \\n", subjectCount);
    for (int i = 0; i < subjectCount; i++) {
        printf("Subject %d: ", i + 1);
        scanf("%f", &marks[i]);
    }
    
    // Calculate
    float average = calculateAverage(marks, subjectCount);
    char grade = getGrade(average);
    
    // Display report
    printf("\\n");
    printStudentReport(studentName, average, grade);
    
    return 0;
}

// Calculate average of marks
float calculateAverage(float marks[], int count) {
    float sum = 0;
    for (int i = 0; i < count; i++) {
        sum += marks[i];
    }
    return sum / count;
}

// Get grade based on average
char getGrade(float average) {
    if (average >= 90) return 'A';
    if (average >= 80) return 'B';
    if (average >= 70) return 'C';
    if (average >= 60) return 'D';
    return 'F';
}

// Print formatted report
void printStudentReport(char *name, float average, char grade) {
    printf("==================\\n");
    printf("Student: %s\\n", name);
    printf("Average: %.2f\\n", average);
    printf("Grade: %c\\n", grade);
    printf("==================\\n");
}`,
      explanation: [
        'Professional program structure',
        'Clear prototypes at top',
        'Main function clear and concise',
        'Helper functions with clear purposes',
        'Each function single responsibility',
        'Comments explain algorithm',
        'Constants for maintainability',
        'Formatted output for readability',
        'Easy to debug and extend',
        'Production-level quality'
      ],
      output: '=== Student Grade System ===\n\nEnter student name: Alice\nEnter marks for 5 subjects:\nSubject 1: 85\nSubject 2: 92\nSubject 3: 88\nSubject 4: 90\nSubject 5: 87\n\n==================\nStudent: Alice\nAverage: 88.40\nGrade: B\n=================='
    },

    {
      example: 'Example 10: Template for Your Own Programs',
      code: `/*
 * Author: Your Name
 * Date: 2024
 * Program: [Purpose Here]
 * Description: [What the program does]
 */

#include <stdio.h>

// Constants
#define PROGRAM_VERSION "1.0"

// Global variables (if needed)
int globalCounter = 0;

/*
 * Function: displayHeader
 * Purpose: Show program title and version
 */
void displayHeader() {
    printf("==============================\\n");
    printf("Program v%s\\n", PROGRAM_VERSION);
    printf("==============================\\n\\n");
}

/*
 * Function: displayFooter
 * Purpose: Show program end message
 */
void displayFooter() {
    printf("\\n==============================\\n");
    printf("Program terminated.\\n");
    printf("==============================\\n");
}

/*
 * Main: Program entry point
 */
int main() {
    // Display header
    displayHeader();
    
    // Main logic here
    printf("Add your main program logic here.\\n");
    printf("This is a template for well-structured programs.\\n");
    
    // Display footer
    displayFooter();
    
    return 0;
}`,
      explanation: [
        'Template for new programs',
        'Professional comment format',
        'Clear sections for each part',
        'Function purposes documented',
        'Easy to copy and modify',
        'Establishes good habits',
        'Others can understand easily',
        'Industry-standard format',
        'Saves time starting new program',
        'Foundation for growth'
      ],
      output: '==============================\nProgram v1.0\n==============================\n\nAdd your main program logic here.\nThis is a template for well-structured programs.\n\n==============================\nProgram terminated.\n=============================='
    }
  ],

  keyPoints: [
    'C programs must have int main() function as entry point',
    'Use #include at top for required libraries',
    'Function prototypes (declarations) at top tell compiler about functions',
    'Main function focuses on program logic',
    'Helper functions handle specific tasks',
    'Global variables outside functions, local variables inside',
    '#define creates constants, not variables',
    'Comments: single line // or multi-line /* */',
    'Functions promote code reuse and organization',
    'Professional structure: includes, prototypes, main, definitions'
  ]
};
