// FunctionsChapters/chapter4.js - Parameters and Arguments

export const functionsChapter4 = {
  id: 'functions_chapter_4',
  title: 'Parameters and Arguments',
  info: `Parameters are variables declared in the function definition that act as placeholders for the values to be passed. Arguments are the actual values provided when calling the function. Understanding the distinction between parameters and arguments is fundamental to function programming. Formal parameters are defined in the function prototype/definition and specify data types. Actual arguments are provided in the function call and should match parameter types. When a function is called, argument values are passed to corresponding parameters following their positions. C supports multiple parameter types including primitives (int, float, char), pointers, and arrays. Different parameter passing mechanisms (call by value, call by reference via pointers) affect whether modifications inside the function affect original values. Default parameters don't exist in C, so all arguments must be explicitly provided unless using variadic functions. Proper parameter handling ensures functions receive correct data for processing and enables flexible, reusable code.`,
  
  useCases: [
    'Passing primitive values (int, float, char) to functions',
    'Passing arrays and strings to functions for processing',
    'Passing pointers to enable output parameters and modify caller data',
    'Passing structures to organize related data',
    'Variable argument functions (variadic functions) with multiple arguments',
    'Type-flexible functions accepting void pointers'
  ],

  features: [
    'Formal parameters defined in function signature with type and name',
    'Actual arguments provided in function call matching parameter types',
    'Parameters match arguments by position, not by name',
    'Array parameters automatically converted to pointers to first element',
    'Pointer parameters enable pass-by-reference behavior',
    'Variadic functions accept variable number of arguments'
  ],

  tricks: [
    {
      title: 'Using Pointers for Output Parameters',
      code: `void swap(int* a, int* b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10, y = 20;
    swap(&x, &y);  // Pass addresses
    printf("x=%d, y=%d\\n", x, y);  // x=20, y=10
}`,
      explanation: 'Pointers enable functions to modify arguments. Pass addresses with & and use * to modify original values in calling function.'
    },
    {
      title: 'Array Parameters are Pointers',
      code: `void printArray(int arr[], int size) {
    // arr is actually pointer to first element
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);  // Same as *(arr + i)
    }
}

int main() {
    int numbers[] = {1, 2, 3, 4, 5};
    printArray(numbers, 5);  // Array decays to pointer
}`,
      explanation: 'When arrays are passed to functions, they decay to pointers. Size must be passed separately since array length info is lost.'
    },
    {
      title: 'Default Values Pattern with Optional Parameters',
      code: `// Simulate default parameters using flags or struct
int calculateArea(int length, int width, int height) {
    if (height == -1) {  // -1 indicates use default
        return length * width;      // 2D area
    }
    return length * width * height; // 3D volume
}`,
      explanation: 'C doesn\'t support default parameters, but you can use sentinel values (like -1) to simulate optional parameters.'
    },
    {
      title: 'Variadic Functions with Variable Arguments',
      code: `#include <stdarg.h>

int sum(int count, ...) {  // ... indicates variable arguments
    va_list args;
    va_start(args, count);
    
    int total = 0;
    for (int i = 0; i < count; i++) {
        total += va_arg(args, int);
    }
    
    va_end(args);
    return total;
}

// Usage: sum(3, 10, 20, 30);  // sum = 60`,
      explanation: 'Use variadic functions (stdarg.h) to accept variable number of arguments. Requires count to indicate argument quantity.'
    },
    {
      title: 'Type Safety with Const Parameters',
      code: `// Function promises not to modify parameter
void printString(const char* str) {
    printf("%s\\n", str);
    // str[0] = 'X';  // Compiler error - cannot modify
}

// Array parameter as const
void sumArray(const int arr[], int size) {
    int sum = 0;
    for (int i = 0; i < size; i++) {
        sum += arr[i];
        // arr[i] = 0;  // Error - cannot modify
    }
}`,
      explanation: 'Use const to declare parameters as read-only, preventing accidental modifications and documenting intended behavior.'
    }
  ],

  codeExamples: [
    {
      title: 'Basic Parameters - Primitive Types',
      code: `#include <stdio.h>

// Function with multiple parameters of different types
void displayPersonInfo(char* name, int age, float height) {
    printf("Name: %s\\n", name);
    printf("Age: %d years\\n", age);
    printf("Height: %.2f meters\\n", height);
}

int main() {
    printf("Parameter Examples\\n\\n");
    
    // Different function calls with different arguments
    displayPersonInfo("Alice", 25, 1.65);
    printf("\\n");
    
    displayPersonInfo("Bob", 30, 1.80);
    printf("\\n");
    
    displayPersonInfo("Charlie", 28, 1.72);
    
    return 0;
}`,
      explanation: 'Demonstrates multiple parameters of different types passed in order. Arguments are matched to parameters by position.',
      output: 'Parameter Examples\n\nName: Alice\nAge: 25 years\nHeight: 1.65 meters\n\nName: Bob\nAge: 30 years\nHeight: 1.80 meters\n\nName: Charlie\nAge: 28 years\nHeight: 1.72 meters'
    },
    {
      title: 'Array Parameters with Variable Length',
      code: `#include <stdio.h>

// Array parameter needs size
double calculateAverage(int arr[], int size) {
    if (size == 0) return 0;
    
    int sum = 0;
    for (int i = 0; i < size; i++) {
        sum += arr[i];
    }
    return (double)sum / size;
}

void printArray(int arr[], int size) {
    printf("Array: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
}

int main() {
    int marks1[] = {85, 90, 78};
    int marks2[] = {92, 88, 95, 87};
    
    printf("Student 1:\\n");
    printArray(marks1, 3);
    printf("Average: %.2f\\n\\n", calculateAverage(marks1, 3));
    
    printf("Student 2:\\n");
    printArray(marks2, 4);
    printf("Average: %.2f\\n", calculateAverage(marks2, 4));
    
    return 0;
}`,
      explanation: 'Arrays decay to pointers when passed. Size parameter must be explicitly provided since array length information is lost.',
      output: 'Student 1:\nArray: 85 90 78\nAverage: 84.33\n\nStudent 2:\nArray: 92 88 95 87\nAverage: 90.50'
    },
    {
      title: 'Pointer Parameters for Modification',
      code: `#include <stdio.h>

// Function modifies variables through pointers
void increment(int* value) {
    (*value)++;
}

void swapValues(int* a, int* b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

void multipleReturns(int x, int* sum, int* product) {
    *sum = x + 100;
    *product = x * 100;
}

int main() {
    int a = 10, b = 20;
    printf("Before swap: a=%d, b=%d\\n", a, b);
    
    swapValues(&a, &b);
    printf("After swap: a=%d, b=%d\\n", a, b);
    
    increment(&a);
    printf("\\nAfter increment: a=%d\\n", a);
    
    int sum, product;
    multipleReturns(5, &sum, &product);
    printf("\\nFor value 5: sum=%d, product=%d\\n", sum, product);
    
    return 0;
}`,
      explanation: 'Pointer parameters enable functions to modify original values. Arguments passed with & operator pass address, allowing modifications inside function.',
      output: 'Before swap: a=10, b=20\nAfter swap: a=20, b=10\n\nAfter increment: a=21\n\nFor value 5: sum=105, product=500'
    },
    {
      title: 'String Parameters - Character Array',
      code: `#include <stdio.h>
#include <string.h>

// String (char array) as parameter
int stringLength(char str[]) {
    int count = 0;
    for (int i = 0; str[i] != '\\0'; i++) {
        count++;
    }
    return count;
}

void reverseString(char str[]) {
    int len = stringLength(str);
    for (int i = 0; i < len / 2; i++) {
        char temp = str[i];
        str[i] = str[len - 1 - i];
        str[len - 1 - i] = temp;
    }
}

int main() {
    char word[] = "Programming";
    
    printf("Original string: %s\\n", word);
    printf("Length: %d\\n", stringLength(word));
    
    reverseString(word);
    printf("Reversed string: %s\\n", word);
    
    return 0;
}`,
      explanation: 'Strings are char arrays that decay to pointers. Loop continues until null terminator. Functions can modify strings through pointer parameters.',
      output: 'Original string: Programming\nLength: 11\nReversed string: gnimmargorP'
    }
  ],

  realWorldApplications: `File I/O functions use parameters to specify file names, modes, and data pointers. Graphics functions use array parameters for vertex coordinates and color values. String functions like strcpy, strcat use char pointer parameters. Math functions use float/double parameters for calculations. Network functions use structure pointers for socket addresses and protocol data. Memory functions like memcpy, memset use void pointers for generic data copying. Database query functions use string parameters for SQL statements. Thread functions use void pointers to pass arbitrary thread arguments. Signal handlers use specific parameter signatures for system signals. Callback functions use exact parameter types matching registration requirements.`
};
