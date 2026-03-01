// FunctionsChapters/chapter3.js - Return Types

export const functionsChapter3 = {
  id: 'functions_chapter_3',
  title: 'Return Types',
  info: `Return types specify what type of value a function sends back to its caller. Every function in C must have a declared return type, which can be a primitive type (int, float, char, double), a pointer type, or void. The void return type indicates that a function doesn't return any value. When a function reaches a return statement, execution immediately exits the function and returns the specified value to the caller. Functions can return at most one value directly, though pointers enable returning multiple values indirectly. Understanding return types is essential for proper function design and type safety. Implicit type conversions can occur when the returned value doesn't exactly match the declared return type, potentially causing precision loss or unexpected behavior. Proper use of return types makes code self-documenting by clearly indicating what a function produces. Consistency in return types prevents confusion and makes code more maintainable and type-safe throughout the program.`,
  
  useCases: [
    'Functions that compute values and return the result (mathematical functions)',
    'Functions that report success/failure status via boolean or error codes',
    'Functions that retrieve data structures and return them to caller',
    'Functions that process information without returning data (void type)',
    'Functions that return pointers to dynamically allocated memory',
    'Functions that return status codes for error handling'
  ],

  features: [
    'void return type for functions that produce no output value',
    'int return for boolean results or status codes',
    'float/double return for mathematical calculations',
    'char return for single character results',
    'Pointer return types for dynamic memory or passing data back',
    'return statement specifies value and immediately exits function'
  ],

  tricks: [
    {
      title: 'Using int for Boolean Returns',
      code: `// Function returns 1 for true, 0 for false
int isVowel(char c) {
    return (c == 'a' || c == 'e' || c == 'i' || 
            c == 'o' || c == 'u');
}

// Calling code
if (isVowel('e')) {
    printf("It's a vowel\\n");
}`,
      explanation: 'In C, functions can return integers as boolean values (1=true, 0=false) for more expressive conditional checking without explicit comparison.'
    },
    {
      title: 'Multiple Return Points with Different Values',
      code: `char getGrade(int percentage) {
    if (percentage >= 90) return 'A';
    if (percentage >= 80) return 'B';
    if (percentage >= 70) return 'C';
    if (percentage >= 60) return 'D';
    return 'F';  // Default case
}`,
      explanation: 'Functions can have multiple return statements for different conditions. Code paths to different conditions can return different values of the same type.'
    },
    {
      title: 'Returning Error Codes for Status',
      code: `int divideNumbers(int a, int b, int* result) {
    if (b == 0) {
        return -1;  // Error code: division by zero
    }
    *result = a / b;
    return 0;  // Error code: success
}

// Usage
int quotient;
if (divideNumbers(10, 2, &quotient) == 0) {
    printf("Result: %d\\n", quotient);
} else {
    printf("Error: Division by zero\\n");
}`,
      explanation: 'Return error codes (like 0 for success, negative for errors) while actual results pass through pointer parameters. Standard pattern in system programming.'
    },
    {
      title: 'Type Promotion in Return Values',
      code: `// Function returns int
int calculateAverage(int a, int b) {
    return (a + b) / 2;  // Integer division
}

// But float version provides better precision
float calculateAveragePrecise(int a, int b) {
    return (float)(a + b) / 2;  // Preserves decimal part
}`,
      explanation: 'Return type affects calculation. Integer return truncates decimals; float return preserves precision. Choose return type based on required accuracy.'
    },
    {
      title: 'Pointer Return for Dynamic Memory',
      code: `// Function returns pointer to int
int* createArray(int size) {
    int* arr = (int*)malloc(size * sizeof(int));
    return arr;  // Return pointer to allocated memory
}

// Caller assumes responsibility for freeing
int* myArray = createArray(10);
// ... use array ...
free(myArray);  // Must free after use`,
      explanation: 'Returning pointers enables returning dynamically allocated memory. Caller must manage memory lifetime and eventually free it.'
    }
  ],

  codeExamples: [
    {
      title: 'Different Return Types - Comparison',
      code: `#include <stdio.h>

// void return - no value returned
void greetUser(char* name) {
    printf("Hello, %s!\\n", name);
}

// int return - returns integer
int addNumbers(int a, int b) {
    return a + b;
}

// float return - returns decimal number
float calculateArea(float radius) {
    return 3.14159 * radius * radius;
}

// char return - returns single character
char getFirstLetter(char* str) {
    return str[0];
}

int main() {
    printf("Return Types Example\\n\\n");
    
    greetUser("Alice");  // Void - no return value used
    
    int sum = addNumbers(15, 25);
    printf("Sum: %d\\n", sum);
    
    float area = calculateArea(5.0);
    printf("Area of circle: %.2f\\n", area);
    
    char first = getFirstLetter("Programming");
    printf("First letter: %c\\n", first);
    
    return 0;
}`,
      explanation: 'Demonstrates various return types: void (no return), int (whole number), float (decimal), and char (single character), each used appropriately.',
      output: 'Return Types Example\n\nHello, Alice!\nSum: 40\nArea of circle: 78.54\nFirst letter: P'
    },
    {
      title: 'Boolean Return for Validation',
      code: `#include <stdio.h>

// Returns 1 (true) or 0 (false)
int isPositive(int num) {
    return num > 0;
}

int isPrime(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main() {
    printf("Boolean Return Functions\\n\\n");
    
    printf("Is 42 positive? %s\\n", isPositive(42) ? "Yes" : "No");
    printf("Is -5 positive? %s\\n", isPositive(-5) ? "Yes" : "No");
    
    printf("\\nPrime number check:\\n");
    int numbers[] = {10, 17, 23, 15, 29};
    for (int i = 0; i < 5; i++) {
        printf("%d is %s\\n", numbers[i], 
               isPrime(numbers[i]) ? "prime" : "not prime");
    }
    
    return 0;
}`,
      explanation: 'Functions return integer booleans (1 or 0) used directly in conditions. Used for validation checks and predicates.',
      output: 'Boolean Return Functions\n\nIs 42 positive? Yes\nIs -5 positive? No\n\nPrime number check:\n10 is not prime\n17 is prime\n23 is prime\n15 is not prime\n29 is prime'
    },
    {
      title: 'Void Return - No Output Value',
      code: `#include <stdio.h>

// void return - performs action but returns nothing
void printSeparator(int length) {
    for (int i = 0; i < length; i++) {
        printf("-");
    }
    printf("\\n");
}

void printTable(int table, int limit) {
    printf("Multiplication Table of %d:\\n", table);
    printSeparator(30);
    
    for (int i = 1; i <= limit; i++) {
        printf("%d x %d = %d\\n", table, i, table * i);
    }
}

int main() {
    printf("Void Return Type Example\\n");
    printSeparator(40);
    
    printTable(5, 5);
    printf("\\n");
    printTable(7, 5);
    
    return 0;
}`,
      explanation: 'Functions with void return type perform actions (printing, modifying state) but don\'t return values. Useful for procedural operations.',
      output: 'Void Return Type Example\n----------------------------------------\nMultiplication Table of 5:\n------------------------------\n5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n\nMultiplication Table of 7:\n------------------------------\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35'
    },
    {
      title: 'Using Multiple Return Points Based on Different Conditions',
      code: `#include <stdio.h>

// Calculate power, handle special cases
float calculatePower(int base, int exponent) {
    if (exponent == 0) {
        return 1.0;  // Any number to power 0 = 1
    }
    
    if (exponent < 0) {
        return 1.0 / calculatePower(base, -exponent);  // Reciprocal for negative
    }
    
    float result = 1.0;
    for (int i = 0; i < exponent; i++) {
        result *= base;
    }
    return result;
}

int main() {
    printf("Power Calculation with Multiple Returns\\n\\n");
    
    printf("2^3 = %.2f\\n", calculatePower(2, 3));
    printf("5^0 = %.2f\\n", calculatePower(5, 0));
    printf("2^-3 = %.2f\\n", calculatePower(2, -3));
    printf("10^2 = %.2f\\n", calculatePower(10, 2));
    
    return 0;
}`,
      explanation: 'Shows multiple return statements handling different cases: positive exponent, zero exponent, and negative exponent. Each returns appropriate value.',
      output: 'Power Calculation with Multiple Returns\n\n2^3 = 8.00\n5^0 = 1.00\n2^-3 = 0.12\n10^2 = 100.00'
    }
  ],

  realWorldApplications: `Mathematical libraries use float and double returns for calculations. File I/O functions return int status codes for success/failure checking. Search functions return pointer to matching element or NULL if not found. Memory allocation functions like malloc() return void pointers to allocated memory. Validation functions return boolean integers to indicate data validity. Window/GUI creation functions return handles or pointers to created objects. Encryption functions return pointers to encrypted data buffers. Database query functions return pointers to result sets. String manipulation functions return char pointers or int counts. API functions use consistent return types (often status codes) for uniform error handling across platforms.`
};
