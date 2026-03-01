// FunctionsChapters/chapter2.js - Function Declaration, Definition, and Call

export const functionsChapter2 = {
  id: 'functions_chapter_2',
  title: 'Function Declaration, Definition, and Call',
  info: `A complete function implementation in C involves three distinct phases: declaration (prototype), definition (implementation), and calling (invocation). Function declaration specifies the function signature including the return type, name, and parameter types. This declaration tells the compiler that a function exists and how to use it, typically appearing before main() or in header files. Function definition provides the actual implementation with the complete executable code inside the function body. Function calling uses the function by invoking its name with appropriate arguments. Understanding the relationship between these three phases is crucial for writing C programs correctly. Forward declarations allow functions to be declared before definition, enabling flexible code organization. Function overloading doesn't exist in C (multiple functions can't share the same name), so clear naming conventions are essential. Proper separation of declaration and definition enables modular development and code reuse across multiple files.`,
  
  useCases: [
    'Organizing function prototypes in header files for modularity',
    'Implementing functions in source files with complete logic',
    'Creating libraries of pre-defined functions for reuse',
    'Calling functions from various parts of a program',
    'Working with functions from existing libraries (printf, scanf, etc)',
    'Coordinating multiple files with function declarations in headers'
  ],

  features: [
    'Function prototype (declaration) specifies signature without body',
    'Function definition includes complete implementation with body',
    'Return type specifies what the function returns to the caller',
    'Parameters define what data function accepts as input',
    'Function call invokes the function with specific arguments',
    'Parameter names in declaration can differ from definition'
  ],

  tricks: [
    {
      title: 'Function Prototypes Allow Forward References',
      code: `// Prototypes at top
void functionB();
void functionA();

// Now A can call B even though B's definition comes later
void functionA() {
    functionB();  // Valid because B is declared
}

void functionB() {
    printf("Function B executed\\n");
}`,
      explanation: 'Declare function prototypes at the beginning to allow functions to call each other regardless of definition order. Essential for circular dependencies.'
    },
    {
      title: 'Parameter Names in Declaration vs Definition',
      code: `// Declaration - parameter names can be omitted
int multiply(int, int);

// Definition - parameter names must be provided
int multiply(int a, int b) {
    return a * b;
}`,
      explanation: 'Parameter names in declarations are optional; the compiler only cares about types. Names in definition specify how to use the values inside the function.'
    },
    {
      title: 'Passing Parameters by Type',
      code: `// Different parameter types require different function signatures
void printInt(int x);           // int parameter
void printFloat(float x);       // float parameter
void printString(char* str);    // pointer parameter
void printArray(int arr[], int size);  // array parameter`,
      explanation: 'Each different parameter type requires a unique function signature. C does not support automatic type conversion in function overloading.'
    },
    {
      title: 'Return Type Specification',
      code: `int getInteger();           // Returns int
float calculateAverage();       // Returns float
char getFirstChar();            // Returns char
int* getPointer();             // Returns pointer to int
void displayMessage();          // Returns nothing (void)`,
      explanation: 'Return type tells the caller what to expect. Use void for functions that don\'t return a value, matching with no return statement or return with no value.'
    },
    {
      title: 'Function Call with Different Argument Types',
      code: `// Define versatile function
void displayValue(int value) {
    printf("Integer: %d\\n", value);
}

// Function calls with different contexts
int main() {
    int x = 10;
    displayValue(x);           // Call with variable
    displayValue(42);          // Call with literal
    displayValue(2 + 3);       // Call with expression
    displayValue(getNumber()); // Call with function result
}`,
      explanation: 'Functions can be called with variables, literals, expressions, or other function results. Arguments are evaluated before passing to function.'
    }
  ],

  codeExamples: [
    {
      title: 'Complete Function: Declaration, Definition, and Calling',
      code: `#include <stdio.h>

// Function Declaration (Prototype)
int square(int num);

int main() {
    printf("Function Declaration, Definition, and Call\\n");
    printf("==========================================\\n");
    
    // Function calls
    printf("Square of 5 = %d\\n", square(5));
    printf("Square of 10 = %d\\n", square(10));
    printf("Square of 7 = %d\\n", square(7));
    
    return 0;
}

// Function Definition
int square(int num) {
    return num * num;
}`,
      explanation: 'Complete structure: (1) Prototype declares the function, (2) main() calls it, (3) Definition provides implementation. Prototype must come before usage.',
      output: 'Function Declaration, Definition, and Call\n==========================================\nSquare of 5 = 25\nSquare of 10 = 100\nSquare of 7 = 49'
    },
    {
      title: 'Multiple Parameters and Return Type',
      code: `#include <stdio.h>

// Prototype with multiple parameters
int calculateGrade(int marks, int maxMarks);
void displayResult(int marks, int maxMarks, int percentage);

int main() {
    printf("Grade Calculation System\\n\\n");
    
    int student1_marks = 85;
    int student1_max = 100;
    
    int percentage = calculateGrade(student1_marks, student1_max);
    displayResult(student1_marks, student1_max, percentage);
    
    return 0;
}

// Function with multiple parameters
int calculateGrade(int marks, int maxMarks) {
    return (marks * 100) / maxMarks;
}

// Void function with multiple parameters
void displayResult(int marks, int maxMarks, int percentage) {
    printf("Marks obtained: %d / %d\\n", marks, maxMarks);
    printf("Percentage: %d%%\\n", percentage);
    printf("Grade: %c\\n", percentage >= 80 ? 'A' : 'B');
}`,
      explanation: 'Shows functions with multiple parameters of different types and both void and non-void return types working together.',
      output: 'Grade Calculation System\n\nMarks obtained: 85 / 100\nPercentage: 85%\nGrade: A'
    },
    {
      title: 'Function Chain - Result of One Becomes Input to Another',
      code: `#include <stdio.h>

// Function prototypes
int getInput();
int calculateSquare(int num);
void displayOutput(int original, int squared);

int main() {
    printf("Chain of Function Calls\\n\\n");
    
    int value = getInput();
    int result = calculateSquare(value);
    displayOutput(value, result);
    
    return 0;
}

// First function - gets input
int getInput() {
    int num = 6;
    printf("Input number: %d\\n", num);
    return num;
}

// Second function - processes input
int calculateSquare(int num) {
    return num * num;
}

// Third function - displays result
void displayOutput(int original, int squared) {
    printf("Original: %d\\n", original);
    printf("Squared: %d\\n", squared);
}`,
      explanation: 'Demonstrates function composition where output of one function becomes input to another, showing coordination between functions.',
      output: 'Chain of Function Calls\n\nInput number: 6\nOriginal: 6\nSquared: 36'
    },
    {
      title: 'Array Parameters and Multiple Return Values via Pointers',
      code: `#include <stdio.h>

// Prototype for array processing
void analyzeArray(int arr[], int size, int* sum, int* max, int* min);

int main() {
    printf("Array Analysis Program\\n\\n");
    
    int numbers[] = {25, 12, 45, 8, 63, 34, 19};
    int size = 7;
    
    int sum, max, min;
    
    printf("Array: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", numbers[i]);
    }
    printf("\\n\\n");
    
    // Function call passed array and pointer destinations
    analyzeArray(numbers, size, &sum, &max, &min);
    
    printf("Sum: %d\\n", sum);
    printf("Maximum: %d\\n", max);
    printf("Minimum: %d\\n", min);
    
    return 0;
}

// Function definition - processes array, returns multiple values via pointers
void analyzeArray(int arr[], int size, int* sum, int* max, int* min) {
    *sum = 0;
    *max = arr[0];
    *min = arr[0];
    
    for (int i = 0; i < size; i++) {
        *sum += arr[i];
        if (arr[i] > *max) *max = arr[i];
        if (arr[i] < *min) *min = arr[i];
    }
}`,
      explanation: 'Shows how to return multiple values using pointers. Function receives array parameter and modifies values through pointer parameters.',
      output: 'Array Analysis Program\n\nArray: 25 12 45 8 63 34 19\n\nSum: 206\nMaximum: 63\nMinimum: 8'
    }
  ],

  realWorldApplications: `Function declarations in header files are standard in professional software development, enabling code organization across multiple source files and libraries. Operating systems provide system call interfaces declared in headers and implemented in kernel code. Web frameworks declare route handlers and implement them separately. Object-oriented libraries use interface files (headers) to declare available functions. Database drivers declare query functions and implement them in library files. Graphics libraries declare rendering functions with prototypes available to developers. Standard C library (like stdio.h) provides declarations for commonly used functions. Embedded systems use function declarations to manage firmware across multiple files. Game engines separate physics, rendering, and AI functions via declarations and definitions. Communication protocols define message handlers through function signatures.`
};
