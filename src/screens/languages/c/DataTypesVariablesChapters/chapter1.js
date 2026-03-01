// Chapter 1: Data Types (int, char, float, double)
export const dataTypeChapter1 = {
  id: 'data_types_basic',
  title: 'Chapter 1: Data Types - int, char, float, double',
  description: 'Understand basic C data types and how they store data in memory',
  info: `Data types are fundamental to C programming. They specify how much memory a variable uses and what kind of data it can store. Every variable in C must have a data type.

C provides four basic primitive data types:
- **int**: Integer numbers (-2147483648 to 2147483647)
- **float**: Decimal numbers with single precision
- **double**: Decimal numbers with double precision (more accurate than float)
- **char**: Single character (ASCII values 0-127)

Each data type uses different amount of memory which affects the range of values they can store.`,

  useCases: [
    { case: 'Whole Numbers', example: 'int age = 25; // Perfect for counting, ages' },
    { case: 'Decimals', example: 'float price = 99.99; // For currency, measurements' },
    { case: 'Characters', example: 'char grade = "A"; // Single letter grades, symbols' },
    { case: 'Precise Calculations', example: 'double pi = 3.14159265359; // Scientific data' },
    { case: 'User Input', example: 'Reading different types of data from users' },
    { case: 'Data Storage', example: 'Storing database records with various fields' }
  ],

  features: [
    { feature: 'int Type', explanation: 'Stores whole numbers, used most commonly' },
    { feature: 'float Type', explanation: 'Decimal numbers, good for performance' },
    { feature: 'double Type', explanation: 'More precise decimals, slower than float' },
    { feature: 'char Type', explanation: 'Single character, uses ASCII values' },
    { feature: 'Memory Efficient', explanation: 'Each type uses optimal memory' }
  ],

  types: [
    {
      type: 'Integer (int)',
      definition: 'Whole numbers without decimal point',
      range: '-2147483648 to 2147483647',
      size: '4 bytes (32 bits)'
    },
    {
      type: 'Floating Point (float)',
      definition: 'Decimal numbers with single precision',
      range: 'Approximately ±1.5 × 10^-45 to ±3.4 × 10^+38',
      size: '4 bytes (32 bits)'
    },
    {
      type: 'Double (double)',
      definition: 'Decimal numbers with double precision',
      range: 'Approximately ±5.0 × 10^-324 to ±1.7 × 10^+308',
      size: '8 bytes (64 bits)'
    }
  ],

  sections: [
    {
      sectionTitle: 'Why Different Data Types?',
      sectionDescription: 'Understanding the purpose of each type',
      content: 'Reason 1 - Memory Efficiency: Integer uses 4 bytes, char uses 1 byte. Why waste memory? Reason 2 - Range: int can store -2 billion to +2 billion. Perfect for counting. Reason 3 - Precision: float vs double affects calculation accuracy. Reason 4 - Performance: Smaller types = faster operations. Reason 5 - Clarity: Using appropriate type makes code readable.'
    },
    {
      sectionTitle: 'How Data is Stored',
      sectionDescription: 'Memory representation of data types',
      content: 'int: Uses 32 bits in binary. Example: int x = 5 stores as 00000000 00000000 00000000 00000101. float: Uses IEEE 754 format with sign, exponent, mantissa. double: Same format but with more bits for precision. char: Uses ASCII table. Example: char c = "A" stores as value 65.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Integer Type (int)',
      code: `#include <stdio.h>

int main() {
    int age = 25;
    int score = -500;
    int big_number = 2000000000;
    
    printf("Age: %d\\n", age);
    printf("Score: %d\\n", score);
    printf("Big Number: %d\\n", big_number);
    
    return 0;
}`,
      explanation: [
        'int stores whole numbers (positive and negative)',
        'Declaration: int variable_name = value;',
        '%d format specifier prints integer',
        'Range: -2,147,483,648 to 2,147,483,647',
        'Used for: counting, ages, IDs, scores',
        'Negative numbers work directly',
        'No decimal point allowed',
        'Very common in C programs',
        'Efficient and fast operations',
        'True integer type (not rounded)'
      ],
      output: 'Age: 25\nScore: -500\nBig Number: 2000000000'
    },

    {
      example: 'Example 2: Float Type (float)',
      code: `#include <stdio.h>

int main() {
    float price = 99.99f;
    float pi = 3.14f;
    float negative = -5.5f;
    
    printf("Price: %.2f\\n", price);
    printf("Pi: %.2f\\n", pi);
    printf("Negative: %.1f\\n", negative);
    
    return 0;
}`,
      explanation: [
        'float stores decimal numbers (single precision)',
        'Must use f suffix: 3.14f (not just 3.14)',
        '%.2f prints float with 2 decimal places',
        'Less precise than double',
        'Faster performance than double',
        'Suitable for most practical applications',
        'Range: ~3.4 × 10^38',
        'Uses 4 bytes in memory',
        'Good for: prices, measurements, graphics',
        'Rounding errors possible with very small values'
      ],
      output: 'Price: 99.99\nPi: 3.14\nNegative: -5.5'
    },

    {
      example: 'Example 3: Double Type (double)',
      code: `#include <stdio.h>

int main() {
    double pi = 3.14159265359;
    double e = 2.71828182846;
    double scientific = 6.02214076e23;
    
    printf("Pi: %.10f\\n", pi);
    printf("E: %.10f\\n", e);
    printf("Avogadro: %e\\n", scientific);
    
    return 0;
}`,
      explanation: [
        'double stores decimal numbers (double precision)',
        'More accurate than float',
        'Uses 8 bytes (twice the float)',
        '%.10f prints with 10 decimal places',
        '%e prints in scientific notation',
        'Default for decimal constants',
        'Used in: scientific calculations, banking',
        'Can represent very large and very small numbers',
        'Precision: ~15-17 decimal digits',
        'Slower than float but more accurate'
      ],
      output: 'Pi: 3.1415926536\nE: 2.7182818285\nAvogadro: 6.022141e+23'
    },

    {
      example: 'Example 4: Character Type (char)',
      code: `#include <stdio.h>

int main() {
    char grade = 'A';
    char initial = 'J';
    char symbol = '@';
    
    printf("Grade: %c\\n", grade);
    printf("Initial: %c\\n", initial);
    printf("Symbol: %c\\n", symbol);
    
    // ASCII values
    printf("Grade ASCII: %d\\n", grade);
    printf("Initial ASCII: %d\\n", initial);
    
    return 0;
}`,
      explanation: [
        'char stores single character (1 byte)',
        'Use single quotes for char: "A" not "A"',
        '%c format specifier prints character',
        '%d prints ASCII numeric value',
        'Range: ASCII 0-127 (or -128 to 127)',
        'Characters are actually numbers (A=65)',
        'Used for: grades, flags, symbols',
        'Can perform arithmetic on chars',
        'Smallest data type',
        'Perfect for: initials, single letters'
      ],
      output: 'Grade: A\nInitial: J\nSymbol: @\nGrade ASCII: 65\nInitial ASCII: 74'
    },

    {
      example: 'Example 5: Comparing All Data Types',
      code: `#include <stdio.h>

int main() {
    int count = 100;
    float rating = 4.5f;
    double precise = 3.141592653589793;
    char status = 'Y';
    
    printf("\\n=== All Basic Data Types ===\\n\\n");
    
    printf("Integer - count: %d\\n", count);
    printf("Float - rating: %.1f\\n", rating);
    printf("Double - precise: %.15f\\n", precise);
    printf("Char - status: %c\\n", status);
    
    printf("\\n=== Memory Usage ===\\n");
    printf("int size: %zu bytes\\n", sizeof(int));
    printf("float size: %zu bytes\\n", sizeof(float));
    printf("double size: %zu bytes\\n", sizeof(double));
    printf("char size: %zu bytes\\n", sizeof(char));
    
    return 0;
}`,
      explanation: [
        'sizeof() operator returns memory size in bytes',
        '%zu format for size_t (size values)',
        'int: 4 bytes (typical)',
        'float: 4 bytes',
        'double: 8 bytes (twice float)',
        'char: 1 byte (smallest)',
        'Demonstrates all four basic types',
        'Shows different output formats %d, %f, %c',
        'Important to understand memory usage',
        'Helps choose appropriate type'
      ],
      output: '=== All Basic Data Types ===\n\nInteger - count: 100\nFloat - rating: 4.5\nDouble - precise: 3.141592653589793\nChar - status: Y\n\n=== Memory Usage ===\nint size: 4 bytes\nfloat size: 4 bytes\ndouble size: 8 bytes\nchar size: 1 byte'
    },

    {
      example: 'Example 6: Type Conversion in Output',
      code: `#include <stdio.h>

int main() {
    int num = 65;
    float decimal = 3.14f;
    double value = 42.5;
    char letter = 'Z';
    
    printf("int as char: %c\\n", num);
    printf("char as int: %d\\n", letter);
    printf("float truncated: %d\\n", (int)decimal);
    printf("double as int: %d\\n", (int)value);
    
    return 0;
}`,
      explanation: [
        'int 65 prints as character "A" with %c',
        'char prints as ASCII value 90 with %d',
        '(int)decimal casts float to int (truncates)',
        'Explicit casting removes decimal part',
        'Format specifier controls output',
        'Same variable, different display',
        'Demonstrates type relationship',
        'Shows implicit conversions',
        'Important for understanding C types',
        'Data unchanged, just display format'
      ],
      output: 'int as char: A\nchar as int: 90\nfloat truncated: 3\ndouble as int: 42'
    },

    {
      example: 'Example 7: Arithmetic with Different Types',
      code: `#include <stdio.h>

int main() {
    int a = 10;
    float b = 3.5f;
    double c = 2.5;
    
    int result1 = a + (int)b;  // Mixed types
    float result2 = a + b;     // int + float = float
    double result3 = a + c;    // int + double = double
    
    printf("int + float: %d\\n", result1);
    printf("int + float: %.1f\\n", result2);
    printf("int + double: %.1f\\n", result3);
    
    return 0;
}`,
      explanation: [
        'Arithmetic between different types = type promotion',
        'int + float = float result',
        'int + double = double result',
        'Casting changes type explicitly',
        '(int)b converts float to int',
        'Automatic promotion: int -> float -> double',
        'Result type determined by most precise type',
        'Important for mathematical operations',
        'Prevents data loss in conversions',
        'Type hierarchy: char < int < float < double'
      ],
      output: 'int + float: 13\nint + float: 13.5\nint + double: 12.5'
    },

    {
      example: 'Example 8: Data Type Limits',
      code: `#include <stdio.h>
#include <limits.h>
#include <float.h>

int main() {
    printf("=== Integer Limits ===\\n");
    printf("INT_MIN: %d\\n", INT_MIN);
    printf("INT_MAX: %d\\n", INT_MAX);
    
    printf("\\n=== Float Limits ===\\n");
    printf("FLT_MIN: %e\\n", FLT_MIN);
    printf("FLT_MAX: %e\\n", FLT_MAX);
    
    printf("\\n=== Double Limits ===\\n");
    printf("DBL_MIN: %e\\n", DBL_MIN);
    printf("DBL_MAX: %e\\n", DBL_MAX);
    
    return 0;
}`,
      explanation: [
        'limits.h provides INT_MIN, INT_MAX',
        'float.h provides FLT_MIN, FLT_MAX, DBL_MIN, DBL_MAX',
        'Important for: validation, overflow detection',
        'Knowing limits prevents bugs',
        'Scientific notation for very large/small',
        'INT_MIN: -2,147,483,648',
        'INT_MAX: 2,147,483,647',
        'Float has smaller range than double',
        'Understanding limits = writing robust code',
        'Check input against limits for safety'
      ],
      output: '=== Integer Limits ===\nINT_MIN: -2147483648\nINT_MAX: 2147483647\n\n=== Float Limits ===\nFLT_MIN: 1.175494e-38\nFLT_MAX: 3.402823e+38\n\n=== Double Limits ===\nDBL_MIN: 2.225074e-308\nDBL_MAX: 1.797693e+308'
    },

    {
      example: 'Example 9: Using %f with Different Precisions',
      code: `#include <stdio.h>

int main() {
    float value = 123.456789f;
    double value2 = 123.456789123456789;
    
    printf("Default: %f\\n", value);
    printf("1 decimal: %.1f\\n", value);
    printf("2 decimal: %.2f\\n", value);
    printf("5 decimal: %.5f\\n", value);
    printf("No decimals: %.0f\\n", value);
    
    printf("\\nDouble default: %f\\n", value2);
    printf("Double 10 decimal: %.10f\\n", value2);
    
    return 0;
}`,
      explanation: [
        '%f default is 6 decimal places',
        '%.nf controls decimal places (n)',
        '%.2f rounds to 2 decimal places',
        'Rounding happens at display level',
        'Original value unchanged',
        '%.0f shows no decimals (rounded)',
        'Double more precise than float',
        'Format specifier crucial for output',
        'Same variable, different precisions',
        'Useful for: currency (%.2f), scientific (%.10f)'
      ],
      output: 'Default: 123.456787\n1 decimal: 123.5\n2 decimal: 123.46\n5 decimal: 123.45679\nNo decimals: 123\n\nDouble default: 123.456789\nDouble 10 decimal: 123.4567891235'
    },

    {
      example: 'Example 10: Complete Program - Student Grades',
      code: `#include <stdio.h>

int main() {
    // Different data types for student data
    char studentID = 'A';
    int rollNumber = 101;
    float marks = 85.5f;
    double percentage = 85.5;
    char grade = 'B';
    
    printf("=== Student Grade Card ===\\n\\n");
    printf("Student ID (char): %c\\n", studentID);
    printf("Roll Number (int): %d\\n", rollNumber);
    printf("Marks (float): %.1f\\n", marks);
    printf("Percentage (double): %.2f%%\\n", percentage);
    printf("Grade (char): %c\\n", grade);
    
    // Calculations
    int passed = marks >= 40 ? 1 : 0;
    printf("\\nPassed (1=yes, 0=no): %d\\n", passed);
    printf("Marks as integer: %d\\n", (int)marks);
    
    return 0;
}`,
      explanation: [
        'Real-world example using all basic types',
        'char for: ID, grade',
        'int for: roll number, boolean (0/1)',
        'float for: decimal marks',
        'double for: precise percentage',
        'Ternary operator (?:) returns 1 or 0',
        'Type casting (int)marks truncates decimal',
        'Combined use of multiple data types',
        'Practical program structure',
        'Shows professional C programming style'
      ],
      output: '=== Student Grade Card ===\n\nStudent ID (char): A\nRoll Number (int): 101\nMarks (float): 85.5\nPercentage (double): 85.50%\nGrade (char): B\n\nPassed (1=yes, 0=no): 1\nMarks as integer: 85'
    }
  ],

  keyPoints: [
    'int: Whole numbers, 4 bytes, range ±2 billion',
    'float: Decimals single precision, 4 bytes, less accurate',
    'double: Decimals double precision, 8 bytes, more accurate',
    'char: Single character, 1 byte, stored as ASCII value',
    '%d for int, %f for float/double, %c for char',
    'Use %.nf to control decimal places (n = number of decimals)',
    'Smaller types use less memory but have smaller range',
    'Type determines what operations are valid',
    'Type conversion happens in arithmetic operations',
    'Choose type based on: range needed, precision required, memory constraints'
  ]
};
