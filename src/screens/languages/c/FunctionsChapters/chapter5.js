// FunctionsChapters/chapter5.js - Call by Value

export const functionsChapter5 = {
  id: 'functions_chapter_5',
  title: 'Call by Value',
  info: `Call by value is a parameter passing mechanism where the actual value of an argument is copied to the corresponding function parameter. When parameters are passed by value, any modifications to the parameter inside the function do not affect the original variable in the calling function. This is the default parameter passing method in C for primitive types. Call by value provides safety and predictability by preventing unintended side effects, although it consumes memory by copying values. For small primitive types like int and float, the performance impact is negligible. However, for large data structures, copying can be expensive, making call by reference (pointers) more suitable. Understanding call by value is essential for writing functions with predictable behavior and proper encapsulation. It forms the foundation for understanding call by reference (through pointers) and more advanced parameter passing techniques. Call by value maintains data isolation between functions, making programs more modular and less prone to unexpected state changes.`,
  
  useCases: [
    'Passing primitive data types safely without modification',
    'Protecting original values from accidental changes within functions',
    'Creating independent copies for computations within function scope',
    'Demonstrating function behavior without affecting caller state',
    'Performance optimization for small data types where copying is negligible',
    'Ensuring data isolation and function independence in modular code'
  ],

  features: [
    'Original variable in caller is never modified by function',
    'Changes to parameter inside function are local to function scope',
    'Value is copied, not referenced, to function parameter',
    'Works automatically for primitive types (int, float, char, double)',
    'Default behavior in C for all parameters except arrays',
    'Each function call creates new copy of parameter values'
  ],

  tricks: [
    {
      title: 'Contrast: Call by Value vs Call by Reference',
      code: `// Call by Value - original unchanged
void incrementValue(int x) {
    x++;
}

// Call by Reference - original changed
void incrementReference(int* x) {
    (*x)++;
}

int main() {
    int num = 5;
    incrementValue(num);
    printf("%d\\n", num);      // Still 5
    
    incrementReference(&num);
    printf("%d\\n", num);      // Now 6
}`,
      explanation: 'Call by value passes a copy; the original remains unchanged. Call by reference via pointers allows modification of the original.'
    },
    {
      title: 'Value Modification Local to Function',
      code: `void processNumber(int num) {
    printf("Inside function, received: %d\\n", num);
    num = num * 100;
    printf("Inside function, modified to: %d\\n", num);
}

int main() {
    int value = 25;
    printf("Before call: %d\\n", value);
    
    processNumber(value);
    
    printf("After call: %d\\n", value);  // Still 25
}`,
      explanation: 'Modifications to parameter inside function are local. The original variable in main() retains its original value.'
    },
    {
      title: 'Performance Impact of Copying',
      code: `struct LargeData {
    int arr[1000];
    char name[256];
};

// Bad: Copies entire structure
void processBad(struct LargeData data) {
    // Use data...
}

// Good: Pass pointer, no copy
void processGood(const struct LargeData* data) {
    // Use (*data)...
}`,
      explanation: 'For large data structures, call by value is expensive due to copying. Use pointers to pass references instead.'
    },
    {
      title: 'Call by Value with Expressions',
      code: `void doubleValue(int x) {
    x = x * 2;
}

int main() {
    // Can pass expressions directly
    doubleValue(10);           // Pass literal
    doubleValue(3 + 5);        // Pass expression result
    doubleValue(getValue());   // Pass function return
}`,
      explanation: 'Call by value accepts literals, expressions, and function returns directly since they produce values to copy.'
    },
    {
      title: 'Using Return for Output (Not Parameter Modification)',
      code: `// With call by value, return the modified value
int addTen(int num) {
    return num + 10;  // Return modified result
}

int main() {
    int value = 5;
    value = addTen(value);  // Must assign return value
    printf("%d\\n", value);   // Now 15
}`,
      explanation: 'With call by value, modifications must be returned. Assign the return value back to update the caller\'s variable.'
    }
  ],

  codeExamples: [
    {
      title: 'Call by Value - Original Unchanged',
      code: `#include <stdio.h>

void incrementByTen(int num) {
    printf("  Inside function at start: %d\\n", num);
    num += 10;
    printf("  Inside function after increment: %d\\n", num);
}

int main() {
    printf("Call by Value Example\\n");
    printf("====================\\n\\n");
    
    int originalValue = 5;
    printf("Original value in main: %d\\n", originalValue);
    
    printf("\\nCalling incrementByTen()...\\n");
    incrementByTen(originalValue);
    
    printf("\\nBack in main, value is still: %d\\n", originalValue);
    printf("(Original not modified by function)\\n");
    
    return 0;
}`,
      explanation: 'Demonstrates that call by value creates a copy. The function modifies its parameter, but the original variable remains unchanged.',
      output: 'Call by Value Example\n====================\n\nOriginal value in main: 5\n\nCalling incrementByTen()...\n  Inside function at start: 5\n  Inside function after increment: 15\n\nBack in main, value is still: 5\n(Original not modified by function)'
    },
    {
      title: 'Multiple Parameters with Independent Copies',
      code: `#include <stdio.h>

void modifyValues(int a, int b, int c) {
    printf("Parameters received: a=%d, b=%d, c=%d\\n", a, b, c);
    
    a = a * 2;
    b = b * 2;
    c = c * 2;
    
    printf("Parameters after doubling: a=%d, b=%d, c=%d\\n", a, b, c);
}

int main() {
    printf("Multiple Parameters Example\\n");
    printf("===========================\\n\\n");
    
    int x = 10, y = 20, z = 30;
    printf("Original values: x=%d, y=%d, z=%d\\n", x, y, z);
    
    modifyValues(x, y, z);
    
    printf("\\nAfter function call: x=%d, y=%d, z=%d\\n", x, y, z);
    printf("(All original values unchanged)\\n");
    
    return 0;
}`,
      explanation: 'Each parameter receives an independent copy. Modifications to each parameter are isolated and don\'t affect original variables.',
      output: 'Multiple Parameters Example\n===========================\n\nOriginal values: x=10, y=20, z=30\nParameters received: a=10, b=20, c=30\nParameters after doubling: a=20, b=40, c=60\n\nAfter function call: x=10, y=20, z=30\n(All original values unchanged)'
    },
    {
      title: 'Call by Value with Calculations and Return',
      code: `#include <stdio.h>

// Since parameters are call by value, we return modified value
int calculateCompound(int principal, int rate, int years) {
    int total = principal;
    
    for (int i = 0; i < years; i++) {
        total = total + (total * rate / 100);
    }
    
    return total;
}

int main() {
    printf("Compound Interest Calculation\\n");
    printf("==============================\\n\\n");
    
    int amount = 1000;
    int rate = 5;
    int time = 3;
    
    printf("Initial amount: %d\\n", amount);
    printf("Rate: %d%% per year\\n", rate);
    printf("Time: %d years\\n\\n", time);
    
    int result = calculateCompound(amount, rate, time);
    
    printf("Final amount after %d years: %d\\n", time, result);
    printf("Original amount still: %d\\n", amount);
    
    return 0;
}`,
      explanation: 'Function receives parameter copies and returns computed result. Original values remain unchanged, ensuring data integrity.',
      output: 'Compound Interest Calculation\n==============================\n\nInitial amount: 1000\nRate: 5% per year\nTime: 3 years\n\nFinal amount after 3 years: 1157\nOriginal amount still: 1000'
    },
    {
      title: 'Call by Value Preventing Unintended Modifications',
      code: `#include <stdio.h>

void processArray(int arr[], int size) {
    printf("Array in function before: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
    
    // Modify elements (works because arr is pointer)
    for (int i = 0; i < size; i++) {
        arr[i] = arr[i] * 2;
    }
    
    printf("Array in function after: ");
    for (int i = 0; i < size; i++) printf("%d ", arr[i]);
    printf("\\n");
}

int main() {
    printf("Call by Value with Arrays\\n");
    printf("=========================\\n\\n");
    
    int numbers[] = {1, 2, 3, 4, 5};
    
    printf("Original array: ");
    for (int i = 0; i < 5; i++) printf("%d ", numbers[i]);
    printf("\\n\\n");
    
    processArray(numbers, 5);
    
    printf("\\nArray back in main: ");
    for (int i = 0; i < 5; i++) printf("%d ", numbers[i]);
    printf("\\n");
    printf("(Array WAS modified - arrays are passed by reference!)\\n");
    
    return 0;
}`,
      explanation: 'Note: Arrays are special - they pass pointer (by reference), not value. Shows limitation of call by value with arrays.',
      output: 'Call by Value with Arrays\n=========================\n\nOriginal array: 1 2 3 4 5\n\nArray in function before: 1 2 3 4 5\nArray in function after: 2 4 6 8 10\n\nArray back in main: 2 4 6 8 10\n(Array WAS modified - arrays are passed by reference!)'
    }
  ],

  realWorldApplications: `Mathematical libraries use call by value for function parameters ensuring original data cannot be corrupted. Graphics pipelines pass color values (RGB) by value, preventing accidental modification of color constants. Game engines pass player statistics by value to utility functions, protecting game state. Physics engines pass velocity and force vectors by value in calculations. Compiler optimizations assume call by value for creating thread-safe functions. Financial calculations pass interest rates and amounts by value for risk analysis. Statistical analysis uses call by value to ensure original datasets remain unmodified by calculations. Rendering systems pass pixel coordinates by value. Audio processing passes sample values by value to effect processors. Cryptographic functions use call by value to prevent key modification during computation.`
};
