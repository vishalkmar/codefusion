// Chapter 3: Type Modifiers (short, long, signed, unsigned)
export const dataTypeChapter3 = {
  id: 'type_modifiers',
  title: 'Chapter 3: Type Modifiers - short, long, signed, unsigned',
  description: 'Extend data types using modifiers to change range and behavior',
  info: `Type modifiers are keywords that change the properties of basic data types. They allow you to:
- **Extend range**: long increases maximum value
- **Reduce size**: short decreases memory usage
- **Handle sign**: signed vs unsigned affects negative values
- **Optimize**: Choose appropriate size for your needs

Primary modifiers:
- **short**: Reduces int/float (usually 2 bytes instead of 4)
- **long**: Increases int/float (usually 8 bytes instead of 4)
- **signed**: Allows negative values (default for int, char)
- **unsigned**: Only positive values, doubles positive range

These modifiers provide flexibility to balance speed, memory, and range requirements.`,

  useCases: [
    { case: 'Counting Items', example: 'unsigned int count; // Only positive counts' },
    { case: 'Memory Optimization', example: 'short count = 0; // Saves memory when small values' },
    { case: 'Large Numbers', example: 'long big = 1000000000; // Beyond int range' },
    { case: 'Age Values', example: 'unsigned char age; // 0-255, efficient for age' },
    { case: 'Coordinates', example: 'signed char x; // -128 to 127 for grid positions' },
    { case: 'Sensor Data', example: 'unsigned short temperature; // 0-65535 for sensor values' }
  ],

  features: [
    { feature: 'short Modifier', explanation: 'Reduces data type size, saves memory' },
    { feature: 'long Modifier', explanation: 'Increases data type size, extends range' },
    { feature: 'signed Modifier', explanation: 'Allows negative values (default for int, char)' },
    { feature: 'unsigned Modifier', explanation: 'Only positive values, doubles positive range' },
    { feature: 'Combination', explanation: 'Can combine: unsigned short, long int, etc.' }
  ],

  types: [
    {
      type: 'short int',
      definition: 'Reduced size integer',
      range: '-32768 to 32767 (signed)',
      size: 'Usually 2 bytes (16 bits)'
    },
    {
      type: 'long int',
      definition: 'Extended size integer',
      range: '-9223372036854775808 to 9223372036854775807 (typical 8-byte system)',
      size: 'Usually 8 bytes (64 bits) on modern systems'
    },
    {
      type: 'unsigned int',
      definition: 'Positive integers only',
      range: '0 to 4294967295',
      size: '4 bytes (32 bits)'
    },
    {
      type: 'unsigned char',
      definition: 'Single character (positive)',
      range: '0 to 255',
      size: '1 byte (8 bits)'
    }
  ],

  sections: [
    {
      sectionTitle: 'Understanding Type Modifier Combinations',
      sectionDescription: 'How different modifiers work together',
      content: 'Type modifiers can be combined: short int, long int, unsigned int, etc. Syntax: [unsigned/signed] [short/long] base_type. signed int: default, -2 billion to +2 billion. unsigned int: 0 to 4 billion. short int: -32K to +32K, saves space. long int: -9 quintillion to +9 quintillion, needs more space. You can omit "int": unsigned short is short unsigned int. The modifiers change both SIZE (bytes) and RANGE (values). Choosing right combination: balance between memory and range needed.'
    },
    {
      sectionTitle: 'Signed vs Unsigned',
      sectionDescription: 'The difference between signed and unsigned integers',
      content: 'Signed (default): Uses sign bit to represent negative/positive. Positive range: 0 to 2^(n-1)-1. Negative range: -2^(n-1) to -1. Range is smaller: int is -2B to +2B. Unsigned: All bits for magnitude (no sign bit). Range: 0 to 2^n - 1. Starts at 0, goes higher: uint is 0 to 4B. Choose unsigned when: counting, indices, positive-only values. Choose signed when: temperature, velocity, any negative possible. Mixing operations: be careful with signed/unsigned combinations.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: short vs int (Memory Difference)',
      code: `#include <stdio.h>

int main() {
    short age = 25;
    int population = 8000000;
    
    printf("Short stores: %d\\n", age);
    printf("Int stores: %d\\n", population);
    
    printf("\\n=== Size Comparison ===\\n");
    printf("sizeof(short): %zu bytes\\n", sizeof(short));
    printf("sizeof(int): %zu bytes\\n", sizeof(int));
    printf("sizeof(age): %zu bytes\\n", sizeof(age));
    printf("sizeof(population): %zu bytes\\n", sizeof(population));
    
    // short range is limited
    short max_short = 32767;  // Maximum
    printf("\\nMax short: %d\\n", max_short);
    
    return 0;
}`,
      explanation: [
        'short uses less memory than int',
        'age typically 2 bytes, population 4 bytes',
        'sizeof() shows actual memory usage',
        'short range: -32,768 to 32,767',
        'int range: -2,147,483,648 to 2,147,483,647',
        'Trade-off: smaller memory vs smaller range',
        'Use short for: ages, small counts',
        'Use int for: general purpose integers',
        '%zu format specifier for size_t',
        'Size depends on compiler and system'
      ],
      output: 'Short stores: 25\nInt stores: 8000000\n\n=== Size Comparison ===\nsizeof(short): 2 bytes\nsizeof(int): 4 bytes\nsizeof(age): 2 bytes\nsizeof(population): 4 bytes\n\nMax short: 32767'
    },

    {
      example: 'Example 2: long for Large Numbers',
      code: `#include <stdio.h>

int main() {
    // Regular int has limit
    int regular = 2000000000;
    
    // long for bigger numbers
    long big_number = 9000000000L;  // L suffix for long literal
    long huge = 123456789101112L;
    
    printf("Int: %d (limited)\\n", regular);
    printf("Long: %ld (bigger)\\n", big_number);
    printf("Huge: %ld\\n", huge);
    
    printf("\\n=== Storage Size ===\\n");
    printf("sizeof(int): %zu bytes\\n", sizeof(int));
    printf("sizeof(long): %zu bytes\\n", sizeof(long));
    
    // Arithmetic with large numbers
    long result = big_number + 5000000000L;
    printf("\\nBig calc: %ld\\n", result);
    
    return 0;
}`,
      explanation: [
        'long stores larger integers than int',
        'Use L suffix for long literals: 9000000000L',
        '%ld format specifier for long int',
        'long typically 8 bytes (64 bits)',
        'Range: -9 quintillion to +9 quintillion',
        'Use when: big numbers, large calculations',
        'Arithmetic maintains long type',
        'Addition/subtraction with long works',
        'Speed slightly slower than int',
        'Often needed for: timestamps, IDs, counters'
      ],
      output: 'Int: 2000000000 (limited)\nLong: 9000000000 (bigger)\nHuge: 123456789101112\n\n=== Storage Size ===\nsizeof(int): 4 bytes\nsizeof(long): 8 bytes\n\nBig calc: 14000000000'
    },

    {
      example: 'Example 3: unsigned vs signed (Range Difference)',
      code: `#include <stdio.h>

int main() {
    // Signed - allows negative
    signed int temperature = -15;
    
    // Unsigned - positive only
    unsigned int count = 100;
    
    printf("Signed int: %d (range includes negative)\\n", temperature);
    printf("Unsigned int: %u (range is positive)\\n", count);
    
    printf("\\n=== Range Comparison ===\\n");
    
    // Signed int maximum
    printf("Max signed int: %d\\n", 2147483647);
    printf("Min signed int: %d\\n", -2147483648);
    
    // Unsigned int maximum
    printf("Max unsigned int: %u\\n", 4294967295U);
    
    // Practical example
    unsigned char age = 150;
    printf("\\nUnsigned char (0-255): %u\\n", age);
    
    return 0;
}`,
      explanation: [
        'signed int: -2B to +2B (smaller positive)',
        'unsigned int: 0 to +4B (larger positive)',
        '%d for signed, %u for unsigned',
        'U suffix for unsigned literals: 100U',
        'Choose unsigned when value always positive',
        'Choose signed when negative possible',
        'Mixing causes confusion - avoid',
        'Memory size same, but range differs',
        'unsigned char: 0 to 255 (vs -128 to 127)',
        'Double the positive range for unsigned'
      ],
      output: 'Signed int: -15 (range includes negative)\nUnsigned int: 100 (range is positive)\n\n=== Range Comparison ===\nMax signed int: 2147483647\nMin signed int: -2147483648\nMax unsigned int: 4294967295\n\nUnsigned char (0-255): 150'
    },

    {
      example: 'Example 4: unsigned char (0-255 Range)',
      code: `#include <stdio.h>

int main() {
    unsigned char r = 255;  // Red component
    unsigned char g = 128;  // Green component
    unsigned char b = 64;   // Blue component
    
    printf("RGB Color Components:\\n");
    printf("Red: %u\\n", r);
    printf("Green: %u\\n", g);
    printf("Blue: %u\\n", b);
    
    // 0-255 perfect for colors, brightness
    unsigned char brightness = 200;
    printf("\\nBrightness (0-255): %u\\n", brightness);
    
    // Benefits: small memory, perfect range
    printf("\\nsizeof(unsigned char): %zu byte\\n", sizeof(unsigned char));
    
    // Values wrap around at boundaries
    unsigned char max_val = 255;
    max_val++;  // Becomes 0 (wraps around)
    printf("After increment: %u (wrapped)\\n", max_val);
    
    return 0;
}`,
      explanation: [
        'unsigned char: 0 to 255 (1 byte)',
        'Perfect for: RGB colors, brightness (0-255)',
        'Perfect for: percentages, intensity values',
        '%u format specifier for unsigned',
        'Memory efficient (1 byte)',
        'Range exactly matches common needs',
        'Overflow: 255+1 wraps to 0',
        'Used in: graphics, sensors, signals',
        'More efficient than int for small ranges',
        'Professional choice for specific ranges'
      ],
      output: 'RGB Color Components:\nRed: 255\nGreen: 128\nBlue: 64\n\nBrightness (0-255): 200\n\nsizeof(unsigned char): 1 byte\nAfter increment: 0 (wrapped)'
    },

    {
      example: 'Example 5: signed char (-128 to 127)',
      code: `#include <stdio.h>

int main() {
    // Coordinates can be positive or negative
    signed char x = -50;
    signed char y = 75;
    signed char z = 0;
    
    printf("3D Coordinates (small grid):\\n");
    printf("X: %d\\n", x);
    printf("Y: %d\\n", y);
    printf("Z: %d\\n", z);
    
    printf("\\n=== Range ===\\n");
    printf("Min: %d\\n", -128);
    printf("Max: %d\\n", 127);
    printf("Size: %zu byte\\n", sizeof(signed char));
    
    // Perfect for: small negative/positive ranges
    signed char temperature_offset = -5;  // 5 degrees below zero
    printf("\\nTemperature offset: %d°C\\n", temperature_offset);
    
    return 0;
}`,
      explanation: [
        'signed char: -128 to 127 (1 byte)',
        'Can represent negative values',
        'Perfect for: offsets, deltas, coordinates',
        'Temperature= variations (±100 degrees)',
        'Small grid positions: -128 to 127',
        'Memory efficient (1 byte)',
        '%d format for signed char',
        'Compare: unsigned char (0-255)',
        'Choose signed for ±values',
        'Choose unsigned for 0+ values'
      ],
      output: '3D Coordinates (small grid):\nX: -50\nY: 75\nZ: 0\n\n=== Range ===\nMin: -128\nMax: 127\nSize: 1 byte\n\nTemperature offset: -5°C'
    },

    {
      example: 'Example 6: unsigned short (0-65535)',
      code: `#include <stdio.h>

int main() {
    // Perfect for network ports, quantities
    unsigned short port = 8080;
    unsigned short quantity = 1000;
    unsigned short max_connections = 65535;
    
    printf("Network Port: %u\\n", port);
    printf("Product Quantity: %u\\n", quantity);
    printf("Max Connections: %u\\n", max_connections);
    
    printf("\\n=== unsigned short Range ===\\n");
    printf("Size: %zu bytes\\n", sizeof(unsigned short));
    printf("Range: 0 to 65535\\n");
    printf("Min: %u\\n", 0U);
    printf("Max: %u\\n", 65535U);
    
    // Practical: year since 1900 (compact)
    unsigned short year_offset = 124;  // 1900 + 124 = 2024
    printf("\\nYears since 1900: %u (year %d)\\n", 
           year_offset, 1900 + year_offset);
    
    return 0;
}`,
      explanation: [
        'unsigned short: 0 to 65,535 (2 bytes)',
        'Double the range of signed short',
        'Perfect for: ports (0-65535), inventory',
        'Network applications use unsigned short',
        'Year tracking: compact representation',
        '%u format specifier',
        'More memory than char, less than int',
        'Good balance for medium values',
        'Powers of 2: 2 bytes = 65,536 values',
        'Used in: networking, hardware control'
      ],
      output: 'Network Port: 8080\nProduct Quantity: 1000\nMax Connections: 65535\n\n=== unsigned short Range ===\nSize: 2 bytes\nRange: 0 to 65535\nMin: 0\nMax: 65535\n\nYears since 1900: 124 (year 2024)'
    },

    {
      example: 'Example 7: Modifier Combinations',
      code: `#include <stdio.h>

int main() {
    // All types with modifiers
    short s = -100;
    long l = 9999999999L;
    unsigned u = 100U;
    unsigned short us = 50000U;
    unsigned long ul = 18446744073709551615UL;
    signed int si = -42;
    
    printf("=== Type Modifiers ===\\n\\n");
    printf("short: %hd\\n", s);
    printf("long: %ld\\n", l);
    printf("unsigned int: %u\\n", u);
    printf("unsigned short: %hu\\n", us);
    printf("unsigned long: %lu\\n", ul);
    printf("signed int: %d\\n", si);
    
    printf("\\n=== Sizes ===\\n");
    printf("short: %zu b\\n", sizeof(s));
    printf("long: %zu b\\n", sizeof(l));
    printf("unsigned: %zu b\\n", sizeof(u));
    printf("unsigned short: %zu b\\n", sizeof(us));
    printf("signed int: %zu b\\n", sizeof(si));
    
    return 0;
}`,
      explanation: [
        'Combinations: unsigned/signed + short/long + type',
        'short int: 2 bytes',
        'long int: 8 bytes',
        'unsigned int: double positive range',
        '%hd for short, %ld for long',
        '%hu for unsigned short, %lu for unsigned long',
        'Format specifiers match data type',
        'Literals need suffixes: 100U, 9999L, 50000UL',
        'Size and range change with modifiers',
        'Choose combination based on needs'
      ],
      output: '=== Type Modifiers ===\n\nshort: -100\nlong: 9999999999\nunsigned int: 100\nunsigned short: 50000\nunsigned long: 18446744073709551615\nsigned int: -42\n\n=== Sizes ===\nshort: 2 b\nlong: 8 b\nunsigned: 4 b\nunsigned short: 2 b\nsigned int: 4 b'
    },

    {
      example: 'Example 8: Overflow Behavior',
      code: `#include <stdio.h>

int main() {
    printf("=== Signed Integer Overflow ===\\n");
    signed short max_short = 32767;
    printf("Max short: %d\\n", max_short);
    max_short++;
    printf("After increment: %d (overflow!)\\n", max_short);
    
    printf("\\n=== Unsigned Integer Overflow ===\\n");
    unsigned short max_ushort = 65535;
    printf("Max unsigned short: %u\\n", max_ushort);
    max_ushort++;
    printf("After increment: %u (wrapped)\\n", max_ushort);
    
    printf("\\n=== Practical Example ===\\n");
    unsigned char brightness = 255;
    printf("Brightness at max: %u\\n", brightness);
    brightness++;
    printf("After increase: %u (wrapped to min)\\n", brightness);
    
    return 0;
}`,
      explanation: [
        'Overflow when value exceeds maximum',
        'Signed overflow: undefined behavior (avoid)',
        'Unsigned overflow: wraps around (defined)',
        'Max short + 1 = min short (wraps)',
        '32767 + 1 = -32768 (wrap around)',
        'Unsigned: 65535 + 1 = 0',
        'Brightness 255 + 1 = 0',
        'Important: check limits before operations',
        'Prevent overflow: validate input',
        'Reason for input validation in production'
      ],
      output: '=== Signed Integer Overflow ===\nMax short: 32767\nAfter increment: -32768 (overflow!)\n\n=== Unsigned Integer Overflow ===\nMax unsigned short: 65535\nAfter increment: 0 (wrapped)\n\n=== Practical Example ===\nBrightness at max: 255\nAfter increase: 0 (wrapped to min)'
    },

    {
      example: 'Example 9: Real-world Application - Image Pixel',
      code: `#include <stdio.h>

struct Pixel {
    unsigned char red;
    unsigned char green;
    unsigned char blue;
    unsigned char alpha;  // Transparency
};

int main() {
    // Create pixel: white with full opacity
    struct Pixel white = {255, 255, 255, 255};
    
    // Create pixel: red semi-transparent
    struct Pixel red_trans = {255, 0, 0, 128};
    
    printf("=== Pixel Colors ===\\n\\n");
    printf("White RGBA: (%u, %u, %u, %u)\\n",
           white.red, white.green, white.blue, white.alpha);
    
    printf("Red Semi-Trans RGBA: (%u, %u, %u, %u)\\n",
           red_trans.red, red_trans.green, red_trans.blue, red_trans.alpha);
    
    printf("\\n=== Memory Usage ===\\n");
    printf("Pixel struct size: %zu bytes\\n", sizeof(struct Pixel));
    printf("Using unsigned char (1 byte each component)\\n");
    printf("4 components × 1 byte = 4 bytes per pixel\\n");
    
    return 0;
}`,
      explanation: [
        'Real example: image pixel representation',
        'RGBA: Red, Green, Blue, Alpha (transparency)',
        'Each component 0-255 (1 byte)',
        'struct Pixel efficiently stores 4 bytes',
        'Struct size = 4 bytes total',
        'Memory efficient for images',
        'unsigned char perfect for 0-255 range',
        'Professional code uses structs',
        'Demonstrates practical modifier use',
        'Foundation for graphics programming'
      ],
      output: '=== Pixel Colors ===\n\nWhite RGBA: (255, 255, 255, 255)\nRed Semi-Trans RGBA: (255, 0, 0, 128)\n\n=== Memory Usage ===\nPixel struct size: 4 bytes\nUsing unsigned char (1 byte each component)\n4 components × 1 byte = 4 bytes per pixel'
    },

    {
      example: 'Example 10: Choosing Right Modifier',
      code: `#include <stdio.h>

int main() {
    // Age: 0-120, fits in unsigned char
    unsigned char age = 45;
    
    // Temperature: could be negative
    signed char celsius = -15;
    
    // World population: > 2 billion, needs long
    long population = 8000000000L;
    
    // List size: typically under 65K, use short
    unsigned short list_size = 10000;
    
    // Array index: use int (standard practice)
    int index = 0;
    
    printf("age (unsigned char): %u\\n", age);
    printf("celsius (signed char): %d\\n", celsius);
    printf("population (long): %ld\\n", population);
    printf("list_size (unsigned short): %u\\n", list_size);
    printf("index (int): %d\\n", index);
    
    printf("\\n=== Selection Criteria ===\\n");
    printf("Age: 0-120 → unsigned char (1 byte)\\n");
    printf("Temp: ±50 → signed char (1 byte)\\n");
    printf("Big numbers → long (8 bytes)\\n");
    printf("Counters → unsigned (4 bytes)\\n");
    printf("Array index → int (4 bytes)\\n");
    
    return 0;
}`,
      explanation: [
        'Guidelines for choosing modifiers:',
        '1. Only positive? Use unsigned',
        '2. Small range (0-255)? Use char',
        '3. Medium range? Use short',
        '4. Very large values? Use long',
        '5. General purpose? Use int',
        'age: 0-120 fits unsigned char',
        'temperature: negative possible, use signed',
        'population: billions, must use long',
        'Array indices: tradition to use int',
        'Balance: memory vs range vs performance'
      ],
      output: 'age (unsigned char): 45\ncelsius (signed char): -15\npopulation (long): 8000000000\nlist_size (unsigned short): 10000\nindex (int): 0\n\n=== Selection Criteria ===\nAge: 0-120 → unsigned char (1 byte)\nTemp: ±50 → signed char (1 byte)\nBig numbers → long (8 bytes)\nCounters → unsigned (4 bytes)\nArray index → int (4 bytes)'
    }
  ],

  keyPoints: [
    'short: Reduces size to 2 bytes, range -32K to +32K',
    'long: Increases size to 8 bytes, range ±9 quintillion',
    'unsigned: Positive only, 0 to 2×(signed max)',
    'signed: Default for int, allows negative values',
    'Combine modifiers: unsigned short, signed long, etc.',
    'Use L suffix for long literals: 1000000000L',
    'Use U suffix for unsigned literals: 100U',
    '%hd for short, %ld for long, %u for unsigned',
    'Choose modifier based on range needed and memory constraints',
    'Overflow: signed is undefined, unsigned wraps around'
  ]
};
