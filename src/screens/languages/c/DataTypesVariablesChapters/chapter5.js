// Chapter 5: Type Conversion & Casting
export const dataTypeChapter5 = {
  id: 'type_conversion_casting',
  title: 'Chapter 5: Type Conversion & Casting - Converting Between Types',
  description: 'Learn how to convert and cast between different data types in C',
  info: `Type conversion is the process of changing a value from one data type to another. C supports two types:

1. **IMPLICIT TYPE CONVERSION (Automatic)**
   - Happens automatically by compiler
   - May lose precision (downsizing)
   - Follows promotion rules
   - Also called "type coercion"

2. **EXPLICIT TYPE CONVERSION (Manual)**
   - Done by programmer using cast operator
   - (type) value format
   - More dangerous but controlled
   - Called "typecasting"

Type conversion rules follow operator precedence:
- char → int → long → float → double
- This is the "type promotion hierarchy"

Common conversions:
- int to float: always safe (may lose precision in large numbers)
- float to int: truncates decimal part (data loss)
- char to int: converts ASCII value
- double to float: precision loss possible`,

  useCases: [
    { case: 'Mathematical Operations', example: 'Mix int and float in expressions' },
    { case: 'User Input Validation', example: 'Convert char input to int or float' },
    { case: 'File Reading', example: 'Cast bytes to appropriate types' },
    { case: 'Hardware Access', example: 'Cast between void* and specific types' },
    { case: 'Legacy Code', example: 'Handle different variable types' },
    { case: 'API Functions', example: 'Match parameter types required by functions' }
  ],

  features: [
    { feature: 'Implicit Conversion', explanation: 'Compiler performs automatically' },
    { feature: 'Explicit Casting', explanation: 'Programmer uses (type) operator' },
    { feature: 'Type Promotion', explanation: 'Smaller types promoted to larger' },
    { feature: 'Type Demotion', explanation: 'Larger types truncated to smaller' },
    { feature: 'Precision Loss', explanation: 'Float/double to int loses decimal part' }
  ],

  types: [
    {
      type: 'Implicit Conversion',
      definition: 'Automatic type conversion by compiler',
      example: 'int x = 5; float f = x; // x converted to 5.0',
      use: 'Seamless mixing of compatible types'
    },
    {
      type: 'Explicit Casting',
      definition: 'Manual type conversion using cast operator',
      example: '(int)3.14 converts float to int',
      use: 'Intentional and controlled conversion'
    },
    {
      type: 'Promotion & Demotion',
      definition: 'Automatic size and range changes',
      example: 'char promoted to int, double demoted to float',
      use: 'Type compatibility in operations'
    }
  ],

  sections: [
    {
      sectionTitle: 'Type Conversion Hierarchy',
      sectionDescription: 'Order of automatic promotion',
      content: 'C follows strict type promotion rules. In expressions: char → short → int → long → float → double. When mixing types, smaller is promoted to match larger. Example: int + float results in float. char + int results in int. This prevents data loss in upward conversion but can lose precision when converting float/double to int.'
    },
    {
      sectionTitle: 'Casting and Data Loss',
      sectionDescription: 'Risks of explicit casting',
      content: 'Casting float/double to int truncates (cuts off) decimal part. 3.9 cast to int becomes 3. This data loss is permanent. Casting large values to smaller types (long to int) may lose high-order bits. Casting unsigned to signed can produce negative numbers. Programmer is responsible for ensuring valid casts. Compiler won\'t warn about potentially dangerous casts.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Implicit Type Conversion',
      code: `#include <stdio.h>

int main() {
    // int to float conversion (SAFE - automatic promotion)
    int x = 42;
    float f = x;
    printf("int %d converted to float %.2f\\n", x, f);
    
    // char to int conversion
    char c = 'A';
    int ascii = c;
    printf("char '%c' converted to int %d\\n", c, ascii);
    
    // int to double
    int num = 100;
    double d = num;
    printf("int %d converted to double %.1f\\n", num, d);
    
    // Smaller types promoted in expressions
    char ch = 65;
    int i = 10;
    int result = ch + i;
    printf("char(65) + int(10) = %d (both promoted to int)\\n", result);
    
    return 0;
}`,
      explanation: [
        'Implicit conversion happens automatically',
        'int to float safe (may lose precision for very large numbers)',
        'char to int converts ASCII value (A=65)',
        'Smaller types promote in expressions',
        'char promoted to int for addition',
        'Result type is larger type in expression',
        'No data loss in upward conversion',
        'Compiler handles automatically'
      ],
      output: 'int 42 converted to float 42.00\nchar \'A\' converted to int 65\nint 100 converted to double 100.0\nchar(65) + int(10) = 75 (both promoted to int)'
    },

    {
      example: 'Example 2: Explicit Type Casting - Syntax',
      code: `#include <stdio.h>

int main() {
    // Cast float to int - loses decimal part
    float pi = 3.14159;
    int pi_int = (int)pi;
    printf("(int)%.5f = %d\\n", pi, pi_int);
    
    // Cast double to int
    double value = 99.99;
    int rounded_down = (int)value;
    printf("(int)%.2f = %d\\n", value, rounded_down);
    
    // Cast int to char
    int ascii_code = 72;
    char character = (char)ascii_code;
    printf("(char)%d = '%c'\\n", ascii_code, character);
    
    // Cast char to int
    char letter = 'Z';
    int code = (int)letter;
    printf("(int)'%c' = %d\\n", letter, code);
    
    // Multiple casts
    double d = 3.14;
    int i = (int)d;          // double to int
    char c = (char)i;        // int to char
    printf("double %.2f -> int %d -> char '%c'\\n", d, i, c);
    
    return 0;
}`,
      explanation: [
        '(type) expression is cast syntax',
        'Casting float/double to int truncates decimal',
        '3.14159 cast to int becomes 3',
        '99.99 cast to int becomes 99 (not rounded)',
        'int to char gets lower byte',
        'Multiple casts chain together',
        'Decimal part permanently lost',
        'Compiler doesn\'t warn about truncation'
      ],
      output: '(int)3.14159 = 3\n(int)99.99 = 99\n(char)72 = \'H\'\n(int)\'Z\' = 90\ndouble 3.14 -> int 3 -> char \'\\x03\''
    },

    {
      example: 'Example 3: Operations with Mixed Types',
      code: `#include <stdio.h>

int main() {
    int a = 10;
    float b = 3.5;
    double c = 2.5;
    
    // int + float = float
    float result1 = a + b;
    printf("int(%d) + float(%.1f) = %.1f\\n", a, b, result1);
    
    // float + double = double
    double result2 = b + c;
    printf("float(%.1f) + double(%.1f) = %.1f\\n", b, c, result2);
    
    // int + double = double
    double result3 = a + c;
    printf("int(%d) + double(%.1f) = %.1f\\n", a, c, result3);
    
    // Division with mixed types
    int x = 10;
    int y = 3;
    int int_div = x / y;
    float float_div = (float)x / y;
    printf("\\nDivision:\\n");
    printf("%d / %d = %d (integer division)\\n", x, y, int_div);
    printf("(float)%d / %d = %.2f (float division)\\n", x, y, float_div);
    
    return 0;
}`,
      explanation: [
        'Operations with mixed types use promotion',
        'int + float automatically becomes float',
        'Result type is larger operand type',
        'Compiler performs conversion silently',
        'Integer division loses decimals: 10/3=3',
        'Cast to float for real division: 10/3.0=3.33',
        'Without cast, division happens as integers first',
        'Common source of unexpected results'
      ],
      output: 'int(10) + float(3.5) = 13.5\nfloat(3.5) + double(2.5) = 6.0\nint(10) + double(2.5) = 12.5\n\nDivision:\n10 / 3 = 3 (integer division)\n(float)10 / 3 = 3.33 (float division)'
    },

    {
      example: 'Example 4: Danger - Converting Larger to Smaller',
      code: `#include <stdio.h>

int main() {
    // Double to float - precision loss
    double d = 3.14159265358979323846;
    float f = (float)d;
    printf("double: %.20f\\n", d);
    printf("float:  %.20f\\n", f);
    printf("Precision lost!\\n\\n");
    
    // Long to int - data loss if too large
    long big = 100000L;
    int small = (int)big;
    printf("long %ld -> int %d (OK if fits)\\n", big, small);
    
    // Long to int - overflow
    long huge = 5000000000L;  // Too big for 32-bit int
    int overflow = (int)huge;
    printf("long %ld -> int %d (OVERFLOW!)\\n", huge, overflow);
    
    // Float to int - decimal loss
    float decimal = 9.99f;
    int no_decimals = (int)decimal;
    printf("\\nfloat %.2f -> int %d (decimals lost)\\n", decimal, no_decimals);
    
    // Unsigned to signed - sign bit becomes data
    unsigned int u = 4000000000U;
    int s = (int)u;
    printf("\\nunsigned %u -> signed %d (may be negative!)\\n", u, s);
    
    return 0;
}`,
      explanation: [
        'Casting double to float: precision loss',
        'Double has more decimal places than float',
        'Information permanently lost',
        'Long to int: overflow if value too large',
        '5 billion exceeds 32-bit int limit',
        'Overflow produces undefined behavior',
        'Float to int: decimal part truncated',
        'Data loss is permanent and irreversible'
      ],
      output: 'double: 3.14159265358979323846\nfloat:  3.14159274101257324219\nPrecision lost!\n\nlong 100000 -> int 100000 (OK if fits)\nlong 5000000000 -> int -705032704 (OVERFLOW!)\n\nfloat 9.99 -> int 9 (decimals lost)\n\nunsigned 4000000000 -> signed -294967296 (may be negative!)'
    },

    {
      example: 'Example 5: Character and ASCII Conversions',
      code: `#include <stdio.h>

int main() {
    // Character to ASCII code
    char letters[] = {'A', 'B', 'C', 'X', 'Y', 'Z'};
    printf("Letters to ASCII codes:\\n");
    for (int i = 0; i < 6; i++) {
        printf("'%c' = %d\\n", letters[i], (int)letters[i]);
    }
    
    printf("\\n");
    
    // ASCII code to character
    int codes[] = {65, 66, 67, 88, 89, 90};
    printf("ASCII codes to letters:\\n");
    for (int i = 0; i < 6; i++) {
        printf("%d = '%c'\\n", codes[i], (char)codes[i]);
    }
    
    printf("\\n");
    
    // Lowercase ASCII
    char c = 'a';
    int ascii = c;
    printf("'a' has ASCII code: %d\\n", ascii);
    printf("'z' has ASCII code: %d\\n", (int)'z');
    
    // Difference between upper and lowercase
    printf("\\nDifference between cases: %d\\n", 'a' - 'A');
    
    return 0;
}`,
      explanation: [
        'char can be treated as int (its ASCII code)',
        'A=65, B=66, ..., Z=90',
        'a=97, b=98, ..., z=122',
        'int to char converts ASCII to character',
        'Implicit conversion also works',
        'printf("%c", 65) prints A',
        'Lowercase 32 codes higher than uppercase',
        'Useful for character manipulation'
      ],
      output: 'Letters to ASCII codes:\n\'A\' = 65\n\'B\' = 66\n\'C\' = 67\n\'X\' = 88\n\'Y\' = 89\n\'Z\' = 90\n\nASCII codes to letters:\n65 = \'A\'\n66 = \'B\'\n67 = \'C\'\n88 = \'X\'\n89 = \'Y\'\n90 = \'Z\'\n\n\'a\' has ASCII code: 97\n\'z\' has ASCII code: 122\n\nDifference between cases: 32'
    },

    {
      example: 'Example 6: Pointer Type Casting',
      code: `#include <stdio.h>

int main() {
    int x = 100;
    
    // Cast int pointer to void pointer (generic)
    int *ptr_int = &x;
    void *generic_ptr = (void*)ptr_int;
    printf("int* cast to void*\\n");
    
    // Cast back to original type
    int *recovered = (int*)generic_ptr;
    printf("void* cast back to int*\\n");
    printf("Value: %d\\n", *recovered);
    
    printf("\\n");
    
    // Dangerous: casting int pointer to char pointer
    int value = 258;  // 0x0102 in hex
    int *int_ptr = &value;
    char *char_ptr = (char*)int_ptr;
    
    printf("Original int value: %d\\n", *int_ptr);
    printf("First byte as char: %d\\n", (int)char_ptr[0]);
    printf("Second byte as char: %d\\n", (int)char_ptr[1]);
    
    printf("\\n");
    
    // Casting pointer to integer (dangerous!)
    int *ptr = &x;
    unsigned long addr = (unsigned long)ptr;
    printf("Pointer address: %lu\\n", addr);
    
    return 0;
}`,
      explanation: [
        'void* is generic pointer (can hold any pointer)',
        'Cast pointer type using (type*)ptr syntax',
        'Cast back to original type to use',
        'Casting wrong types gives wrong data',
        'Pointer to char accesses individual bytes',
        '0x0102: first byte=2, second byte=1 (little endian)',
        'Casting pointer to integer gets memory address',
        'Pointer casting is advanced topic'
      ],
      output: 'int* cast to void*\nvoid* cast back to int*\nValue: 100\n\nOriginal int value: 258\nFirst byte as char: 2\nSecond byte as char: 1\n\nPointer address: <memory address>'
    },

    {
      example: 'Example 7: Type Promotion in Function Calls',
      code: `#include <stdio.h>

void print_int(int x) {
    printf("Integer: %d\\n", x);
}

void print_float(float f) {
    printf("Float: %.2f\\n", f);
}

void print_double(double d) {
    printf("Double: %.2f\\n", d);
}

int main() {
    // char promoted to int
    char c = 65;
    print_int(c);  // char automatically converted to int
    
    // int promoted to float
    int i = 42;
    print_float(i);  // int automatically converted to float
    
    // float promoted to double
    float f = 3.14f;
    print_double(f);  // float automatically converted to double
    
    printf("\\n");
    
    // But explicit cast may be needed for safety
    double large = 1234567890.123;
    float smaller = (float)large;
    print_float(smaller);
    
    // Cast can prevent warnings
    float result = (float)(10 / 3.0);  // 10/3.0 = 3.33 (double), cast to float
    printf("10/3.0 cast to float: %.2f\\n", result);
    
    return 0;
}`,
      explanation: [
        'Function parameters may need conversion',
        'Arguments implicitly converted to match',
        'char promoted to int automatically',
        'int promoted to float automatically',
        'float promoted to double automatically',
        'Type promotion follows hierarchy',
        'Explicit cast prevents compiler warnings',
        'Useful when precision matters'
      ],
      output: 'Integer: 65\nFloat: 42.00\nDouble: 3.14\n\nFloat: 3.14\n10/3.0 cast to float: 3.33'
    },

    {
      example: 'Example 8: Common Conversion Mistakes',
      code: `#include <stdio.h>
#include <stdio.h>

int main() {
    // MISTAKE 1: Integer division when float division needed
    int a = 10, b = 3;
    float wrong = a / b;           // Both ints, result = int
    float correct = (float)a / b;  // Convert to float first
    printf("Mistake 1 - Integer Division:\\n");
    printf("10 / 3 (wrong): %.2f (should be 3.33)\\n", wrong);
    printf("(float)10 / 3 (correct): %.2f\\n", correct);
    
    printf("\\n");
    
    // MISTAKE 2: Forgetting decimals in float literals
    int x = 5;
    float bad = x / 2;      // 5/2 = 2 (integer division!)
    float good = x / 2.0f;  // 5/2.0 = 2.5 (float division)
    printf("Mistake 2 - Missing Decimal Point:\\n");
    printf("5 / 2: %.2f (wrong - integer division)\\n", bad);
    printf("5 / 2.0: %.2f (correct)\\n", good);
    
    printf("\\n");
    
    // MISTAKE 3: Truncation without knowing
    float value = 99.99f;
    int truncated = value;  // Implicitly cast, loses .99
    printf("Mistake 3 - Silent Truncation:\\n");
    printf("%.2f to int: %d (loses decimals!)\\n", value, truncated);
    
    printf("\\n");
    
    // MISTAKE 4: Wrong cast syntax
    float f = 3.14f;
    // int wrong = float(f);  // WRONG - C doesn't have this
    int correct = (int)f;      // CORRECT - use (type)value
    printf("Mistake 4 - Cast Syntax:\\n");
    printf("Correct syntax: (int)3.14 = %d\\n", correct);
    
    return 0;
}`,
      explanation: [
        'Integer division common mistake with /operator',
        'Both operands int = int result',
        'Use (float)a/b or a/2.0 for float division',
        'Missing .0 causes integer division',
        '5/2 = 2, but 5/2.0 = 2.5',
        'Truncation happens silently',
        'Compiler doesn\'t prevent implicit loss',
        'C doesn\'t use float(x) syntax like C++'
      ],
      output: 'Mistake 1 - Integer Division:\n10 / 3 (wrong): 3.00 (should be 3.33)\n(float)10 / 3 (correct): 3.33\n\nMistake 2 - Missing Decimal Point:\n5 / 2: 2.00 (wrong - integer division)\n5 / 2.0: 2.50 (correct)\n\nMistake 3 - Silent Truncation:\n99.99 to int: 99 (loses decimals!)\n\nMistake 4 - Cast Syntax:\nCorrect syntax: (int)3.14 = 3'
    },

    {
      example: 'Example 9: Type Conversion with scanf()',
      code: `#include <stdio.h>

int main() {
    printf("Enter an integer: ");
    int int_val;
    scanf("%d", &int_val);
    
    printf("Enter a float: ");
    float float_val;
    scanf("%f", &float_val);
    
    printf("Enter a character: ");
    char char_val;
    scanf("%c", &char_val);
    
    // Conversions from input
    printf("\\nValues received:\\n");
    printf("Integer: %d\\n", int_val);
    printf("Float: %.2f\\n", float_val);
    printf("Character: %c (ASCII: %d)\\n", char_val, (int)char_val);
    
    // Converting between them
    float from_int = (float)int_val;
    int from_float = (int)float_val;
    int from_char = (int)char_val;
    
    printf("\\nConverted values:\\n");
    printf("Int to float: %.2f\\n", from_int);
    printf("Float to int: %d\\n", from_float);
    printf("Char to int: %d\\n", from_char);
    
    return 0;
}`,
      explanation: [
        'scanf() reads user input as specific type',
        '%d for int, %f for float, %c for char',
        'Input automatically converted to type',
        'Can then convert between types',
        'Char input gives ASCII code',
        'Important for input validation',
        'Type matters for correct reading',
        'Mismatch causes wrong values'
      ],
      output: 'Enter an integer: 42\nEnter a float: 3.14\nEnter a character: A\n\nValues received:\nInteger: 42\nFloat: 3.14\nCharacter: A (ASCII: 65)\n\nConverted values:\nInt to float: 42.00\nFloat to int: 3\nChar to int: 65'
    },

    {
      example: 'Example 10: Complete Conversion Program',
      code: `#include <stdio.h>
#include <math.h>

int main() {
    printf("=== Type Conversion Demonstration ===\\n\\n");
    
    double pi = 3.14159265;
    int radius = 5;
    
    // Implicit and explicit conversion
    printf("Circle with radius: %d\\n", radius);
    printf("Pi value: %.8f\\n", pi);
    
    // int and double mixed expression
    double area = pi * radius * radius;
    printf("Area (double): %.2f\\n", area);
    
    // Cast to int to see truncation
    int area_int = (int)area;
    printf("Area (cast to int): %d\\n", area_int);
    
    printf("\\n");
    
    // Convert temperature Celsius to Fahrenheit
    float celsius = 25.5f;
    float fahrenheit = (celsius * 9.0f / 5.0f) + 32.0f;
    printf("Temperature conversion:\\n");
    printf("%.1f°C = %.1f°F\\n", celsius, fahrenheit);
    
    printf("\\n");
    
    // Character and ASCII
    printf("Character conversions:\\n");
    for (char c = 'A'; c <= 'E'; c++) {
        printf("'%c' -> ASCII %d\\n", c, (int)c);
    }
    
    printf("\\n");
    
    // Percentage calculation
    int total = 150;
    int correct = 120;
    float percentage = ((float)correct / total) * 100;
    printf("Score: %d/%d = %.1f%%\\n", correct, total, percentage);
    
    return 0;
}`,
      explanation: [
        'Multi-step conversion example',
        'Mixed type expressions use promotion',
        'Explicit cast shows truncation',
        'Real-world: temperature formula',
        'char loop with automatic promotion',
        'Percentage calculation requires cast',
        'Without (float) cast: integer division',
        'Practical applications of type conversion'
      ],
      output: '=== Type Conversion Demonstration ===\n\nCircle with radius: 5\nPi value: 3.14159265\nArea (double): 78.54\nArea (cast to int): 78\n\nTemperature conversion:\n25.5°C = 77.9°F\n\nCharacter conversions:\n\'A\' -> ASCII 65\n\'B\' -> ASCII 66\n\'C\' -> ASCII 67\n\'D\' -> ASCII 68\n\'E\' -> ASCII 69\n\nScore: 120/150 = 80.0%'
    }
  ],

  keyPoints: [
    'Implicit conversion: automatic (char→int→long→float→double)',
    'Explicit casting: use (type)value syntax - programmer responsible',
    'Smaller types promoted to larger in mixed expressions',
    'Float/double to int truncates decimal part permanently',
    'Integer division: 10/3=3. Use 10/3.0 for float division',
    'Casting large values to smaller types causes overflow (undefined)',
    'char value is ASCII code (A=65, a=97)',
    'All pointers same size on platform - void* is generic pointer',
    'Precision loss from double→float or float→int is irreversible',
    'Always be explicit about conversions - helps prevent bugs'
  ]
};
