// FunctionsChapters/chapter1.js - What is a Function

export const functionsChapter1 = {
  id: 'functions_chapter_1',
  title: 'What is a Function',
  info: `A function is a self-contained block of code that performs a specific task and can be called multiple times from different parts of a program. Functions are fundamental to structured programming and provide several critical benefits: code reusability by avoiding duplication, modularity by breaking complex problems into manageable pieces, maintainability through centralized logic, and readability via clear abstraction. Every function has a name, parameters that it accepts, and a return value or return type. Functions help organize code logically and make programs easier to understand, test, and maintain. In C, the main() function is where program execution begins. Functions can be user-defined or built-in library functions like printf() and scanf(). Understanding functions is essential because almost all real-world programs are organized as collections of functions working together. Functions enable the divide-and-conquer approach to problem-solving where complex tasks are broken into smaller manageable functions.`,
  
  useCases: [
    'Organizing code into logical, reusable components',
    'Implementing algorithms that need to be called from multiple locations',
    'Creating libraries of common operations for reuse across projects',
    'Simplifying complex programs through abstraction and modularity',
    'Testing individual code units in isolation',
    'Enabling team collaboration by dividing work among developers'
  ],

  features: [
    'Functions encapsulate specific functionality and logic',
    'Parameters allow passing data into functions',
    'Return values allow functions to send results back to caller',
    'Functions reduce code duplication through reuse',
    'Functions improve code organization and readability',
    'Functions enable independent testing and debugging'
  ],

  tricks: [
    {
      title: 'Inline vs Function Call Trade-offs',
      code: `// Multiple calls of same logic
printf("%d\\n", x * 2);
printf("%d\\n", y * 2);
printf("%d\\n", z * 2);

// Better with function
int doubleValue(int n) {
    return n * 2;
}
printf("%d\\n", doubleValue(x));
printf("%d\\n", doubleValue(y));
printf("%d\\n", doubleValue(z));`,
      explanation: 'Functions reduce code duplication. While inline code might be marginally faster, the maintenance benefits usually outweigh minimal performance differences.'
    },
    {
      title: 'Modular Design - Separating Concerns',
      code: `// Bad: Everything in main
int result;
// Validation logic
// Calculation logic
// Output logic

// Good: Separate functions
int validateInput(int x) { /* validation */ }
int calculate(int x) { /* calculation */ }
void displayResult(int result) { /* output */ }`,
      explanation: 'Break programs into focused functions each handling one responsibility. This makes code easier to test, maintain, and modify.'
    },
    {
      title: 'Function Naming Conventions',
      code: `// Descriptive names indicate purpose
int getSum(int a, int b);
int findMaximum(int arr[], int size);
void printArray(int arr[], int size);
int isValidEmail(char* email);
void sortArray(int arr[], int size);`,
      explanation: 'Use clear, descriptive names that indicate what the function does. Prefixes like get, find, is, print help communicate intent.'
    },
    {
      title: 'Function Cohesion - Single Responsibility',
      code: `// Poor: Function does multiple things
void processData(int arr[], int size) {
    // Validate
    // Transform
    // Save to file
    // Print results
}

// Better: Single responsibility
int validateData(int arr[], int size);
int* transformData(int arr[], int size);
void saveToFile(int* data, int size);
void printResults(int* data, int size);`,
      explanation: 'Each function should have a single, well-defined purpose. This improves testability and makes functions more reusable.'
    },
    {
      title: 'Function Levels and Abstraction',
      code: `// High-level function
void runApplication() {
    Input input = getInput();
    Result result = processInput(input);
    displayResult(result);
}

// Medium-level
Result processInput(Input input) {
    validate(input);
    return calculate(input);
}

// Low-level
void validate(Input input) { /* details */ }
Result calculate(Input input) { /* details */ }`,
      explanation: 'Use different abstraction levels: high-level functions coordinate, medium-level decompose, low-level implement details.'
    }
  ],

  codeExamples: [
    {
      title: 'Basic Function Example - Add Numbers',
      code: `#include <stdio.h>

// Function declaration (prototype)
int add(int a, int b);

int main() {
    int num1 = 10, num2 = 20;
    
    printf("number1 = %d\\n", num1);
    printf("number2 = %d\\n", num2);
    
    int sum = add(num1, num2);  // Function call
    printf("Sum = %d\\n", sum);
    
    return 0;
}

// Function definition
int add(int a, int b) {
    return a + b;
}`,
      explanation: 'Demonstrates basic function structure: declaration (prototype), definition, and calling from main. Function add() performs simple addition.',
      output: 'number1 = 10\nnumber2 = 20\nSum = 30'
    },
    {
      title: 'Function for Code Reuse - Grade Calculation',
      code: `#include <stdio.h>

char getGrade(int percentage) {
    if (percentage >= 90) return 'A';
    else if (percentage >= 80) return 'B';
    else if (percentage >= 70) return 'C';
    else if (percentage >= 60) return 'D';
    else return 'F';
}

int main() {
    int scores[] = {95, 87, 78, 65, 55};
    int size = 5;
    
    printf("Grade Distribution:\\n");
    for (int i = 0; i < size; i++) {
        printf("Score %d: %d%% - Grade %c\\n", 
               i + 1, scores[i], getGrade(scores[i]));
    }
    
    return 0;
}`,
      explanation: 'Shows function reuse benefit: getGrade() is called for each student, avoiding code duplication. Demonstrates modularity and organization.',
      output: 'Grade Distribution:\nScore 1: 95% - Grade A\nScore 2: 87% - Grade B\nScore 3: 78% - Grade C\nScore 4: 65% - Grade D\nScore 5: 55% - Grade F'
    },
    {
      title: 'Function with Array Processing',
      code: `#include <stdio.h>

int sumArray(int arr[], int size) {
    int sum = 0;
    for (int i = 0; i < size; i++) {
        sum += arr[i];
    }
    return sum;
}

int findMax(int arr[], int size) {
    int max = arr[0];
    for (int i = 1; i < size; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

int main() {
    int numbers[] = {12, 45, 23, 51, 19, 8};
    int size = 6;
    
    printf("Array: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", numbers[i]);
    }
    printf("\\n");
    
    printf("Sum of array: %d\\n", sumArray(numbers, size));
    printf("Maximum value: %d\\n", findMax(numbers, size));
    
    return 0;
}`,
      explanation: 'Demonstrates multiple functions working together on the same data. Each function handles a specific computing task independently.',
      output: 'Array: 12 45 23 51 19 8\nSum of array: 158\nMaximum value: 51'
    },
    {
      title: 'Modular Program Structure - Temperature Converter',
      code: `#include <stdio.h>

float celsiusToFahrenheit(float celsius) {
    return (celsius * 9/5) + 32;
}

float kelvinToCelsius(float kelvin) {
    return kelvin - 273.15;
}

void displayConversions(float temp) {
    printf("\\nTemperature: %.2f°C\\n", temp);
    printf("  Fahrenheit: %.2f°F\\n", celsiusToFahrenheit(temp));
    printf("  Kelvin: %.2f K\\n", temp + 273.15);
}

int main() {
    printf("Temperature Conversion Program\\n");
    printf("===============================\\n");
    
    displayConversions(0);
    displayConversions(25);
    displayConversions(100);
    
    return 0;
}`,
      explanation: 'Shows modular design with specialized functions for conversion and display. Demonstrates how functions break complex tasks into manageable pieces.',
      output: 'Temperature Conversion Program\n===============================\n\nTemperature: 0.00°C\n  Fahrenheit: 32.00°F\n  Kelvin: 273.15 K\n\nTemperature: 25.00°C\n  Fahrenheit: 77.00°F\n  Kelvin: 298.15 K\n\nTemperature: 100.00°C\n  Fahrenheit: 212.00°F\n  Kelvin: 373.15 K'
    }
  ],

  realWorldApplications: `Functions are the fundamental building block of all real-world software systems. Operating systems organize functionality into system call functions. Web frameworks organize handlers as functions processing HTTP requests. Libraries provide collections of functions for common tasks (math libraries, string libraries). Databases use functions for stored procedures and queries. Mobile apps are structured as view and controller functions. Machine learning frameworks provide training and prediction functions. Graphics engines use functions for rendering primitives and transformations. Financial software uses functions for calculations, validations, and reporting. Search engines use functions for indexing, ranking, and result processing. Almost every software system larger than a few hundred lines of code is organized primarily through functions.`
};
