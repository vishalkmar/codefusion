// Chapter 7: C Standards and Versions
export const gettingStartedChapter7 = {
  id: 'c_standard_versions',
  title: 'Chapter 7: C Standards and Versions - Choosing the Right C',
  description: 'Understand different C standards: C89, C99, C11, C17, C23 and their features',
  info: `C has evolved over decades. Different standards define language features available. Main standards:
- C89 (ANSI C, K&R): The original C (1989)
- C99: Added 99 new features (1999)
- C11: Modern features (2011)
- C17: Minor fixes (2018)
- C23: Latest (2024) - not widely used yet

Knowing standards helps you:
1. Write portable code
2. Use appropriate features
3. Understand code from different eras
4. Compile with correct flags

This chapter covers each standard's key features and features introduced.`,

  useCases: [
    { case: 'Compiler Flags', example: 'Compile with -std=c99, -std=c11, etc.' },
    { case: 'Portability', example: 'Choose standard for compatibility' },
    { case: 'Feature Access', example: 'Know which features available' },
    { case: 'Legacy Code', example: 'Work with older C standards' },
    { case: 'Modern Features', example: 'Use latest C11/C17 features' },
    { case: 'Documentation', example: 'Reference correct standard docs' }
  ],

  features: [
    { feature: 'C89 (ANSI C)', explanation: 'Original standard, most compatible' },
    { feature: 'C99', explanation: 'Added inline, VLAs, boolean' },
    { feature: 'C11', explanation: 'Added threads, unicode, _Generic' },
    { feature: 'C17', explanation: 'Minor changes, removed deprecated' },
    { feature: 'C23', explanation: 'Latest features (C2x ongoing)' }
  ],

  types: [
    {
      type: 'C89 (ANSI C, C90)',
      definition: 'Original standard from 1989',
      example: 'Most compatible, basic features',
      use: 'Legacy systems, maximum portability'
    },
    {
      type: 'C99 (C9x)',
      definition: 'Updated standard from 1999',
      example: 'VLAs, inline, boolean type, //',
      use: 'Most widely adopted, good balance'
    },
    {
      type: 'C11/C17 (C1x/C1y)',
      definition: 'Modern standards (2011/2017)',
      example: 'Unicode, threads, type generics',
      use: 'Modern systems, latest features'
    }
  ],

  sections: [
    {
      sectionTitle: 'Timeline of C Standards',
      sectionDescription: 'Evolution and key milestones',
      content: '1972: Original C created. 1989: C89 (ANSI C / C90) becomes standard. 1999: C99 released with 99 new features. 2011: C11 released (major update). 2017: C17 released (minor fixes). 2024: C23 draft (ongoing development). Each standard backward compatible with previous.'
    },
    {
      sectionTitle: 'Compiler Flags for Standards',
      sectionDescription: 'How to specify which standard',
      content: 'gcc -std=c89 hello.c : Compile as C89. gcc -std=c99 hello.c : Compile as C99. gcc -std=c11 hello.c : Compile as C11. gcc -std=c17 hello.c : Compile as C17. Default varies by compiler/system. Some features require specific standard. Error if feature unavailable in chosen standard.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: C89 Only Program',
      code: `/*
 * Compile: gcc -std=c89 program.c
 * C89 compatible program
 */

#include <stdio.h>

int main(void)  // void for C89, can be empty
{
    int age;
    
    // C89: No // comments (only /* */)
    /* This is a comment */
    
    age = 25;
    printf("Age: %d\\n", age);
    
    // Declarations at top (C89 requirement)
    int result;
    result = age * 2;
    printf("Double: %d\\n", result);
    
    return 0;
}`,
      explanation: [
        'C89 still very widely used',
        'No // comments (only /* */)',
        'Variables declared at function start',
        'void in parentheses explicit',
        'Compatible with all compilers',
        'Older systems require C89',
        'Less features but maximum portability',
        'Good starting point for learning',
        'Many APIs still C89',
        'Safe choice for portable code'
      ],
      output: 'Age: 25\nDouble: 50'
    },

    {
      example: 'Example 2: C99 Features - inline and //',
      code: `/*
 * Compile: gcc -std=c99 program.c
 * C99 features shown
 */

#include <stdio.h>

// C99: inline keyword for optimization
inline int square(int x) {
    return x * x;
}

int main() {
    // C99: Declarations anywhere (not just top)
    for (int i = 1; i <= 3; i++) {
        int result = square(i);
        printf("%d squared: %d\\n", i, result);
    }
    
    printf("\\n");
    
    // C99: Variable-Length Arrays (VLAs)
    int size = 5;
    int array[size];  // Size not compile-time constant
    for (int i = 0; i < size; i++) {
        array[i] = i * 10;
        printf("array[%d] = %d\\n", i, array[i]);
    }
    
    return 0;
}`,
      explanation: [
        'C99 introduced inline keyword',
        'inline suggests compiler optimization',
        'C99: // comments allowed',
        'Variable declarations anywhere',
        'VLAs: arrays with runtime size',
        'VLAs very useful feature',
        'Still backward compatible',
        'C99 widely supported now',
        'Good features, good portability',
        'Default for many modern systems'
      ],
      output: '1 squared: 1\n2 squared: 4\n3 squared: 9\n\narray[0] = 0\narray[1] = 10\narray[2] = 20\narray[3] = 30\narray[4] = 40'
    },

    {
      example: 'Example 3: C99 Boolean Type',
      code: `/*
 * Compile: gcc -std=c99 program.c
 * C99: _bool and <stdbool.h>
 */

#include <stdio.h>
#include <stdbool.h>  // C99: boolean support

int main() {
    // C99: bool type (requires stdbool.h)
    bool flag1 = true;
    bool flag2 = false;
    
    printf("Boolean values:\\n");
    printf("true = %d\\n", flag1);
    printf("false = %d\\n", flag2);
    
    printf("\\n");
    
    // Using booleans in conditions
    if (flag1) {
        printf("flag1 is true\\n");
    }
    
    // Boolean expressions
    int age = 25;
    bool isAdult = (age >= 18);
    
    if (isAdult) {
        printf("Is adult\\n");
    }
    
    printf("\\n");
    
    // C89 equivalent (without bool)
    int oldStyle = 1;  // 1 for true, 0 for false
    if (oldStyle) {
        printf("Old way still works\\n");
    }
    
    return 0;
}`,
      explanation: [
        'C99: stdbool.h provides bool type',
        'bool is _Bool underneath',
        'true and false constants',
        'Clearer than int 1/0',
        'Makes intent obvious',
        'C89 used int for booleans',
        'C99 explicit boolean type better',
        'Backward compatible',
        'Readable and modern',
        '#include necessary for bool'
      ],
      output: 'Boolean values:\ntrue = 1\nfalse = 0\n\nflag1 is true\nIs adult\n\nOld way still works'
    },

    {
      example: 'Example 4: C11 Unicode Support',
      code: `/*
 * Compile: gcc -std=c11 program.c
 * C11: Unicode character support
 */

#include <stdio.h>
#include <uchar.h>

int main() {
    // C11: Unicode character types
    // char: regular ASCII
    char ascii = 'A';
    
    // wchar_t: wide character (multi-byte)
    wchar_t wide = L'©';  // Copyright symbol
    
    // char16_t: 16-bit Unicode
    char16_t utf16 = u'€';  // Euro symbol
    
    // char32_t: 32-bit Unicode
    char32_t utf32 = U'€';  // Euro symbol
    
    printf("ASCII char: %c\\n", ascii);
    printf("Wide char supported\\n");
    printf("Unicode: U+00A9 (copyright)\\n");
    printf("Unicode: U+20AC (euro)\\n");
    
    // Regular strings (C always had)
    char str1[] = "Hello";
    
    // C11: UTF-8 string literals
    char str2[] = u8"Hello UTF-8";
    
    printf("\\nC11 Unicode features:\\n");
    printf("%s\\n", str1);
    printf("%s\\n", str2);
    
    return 0;
}`,
      explanation: [
        'C11: Unicode support',
        'char: ASCII only',
        'wchar_t: wide characters',
        'char16_t: 16-bit Unicode',
        'char32_t: 32-bit Unicode',
        'L, u, U prefixes for literals',
        'International text support',
        'Modern application need',
        'Backward compatible',
        'Desktop/server usually C11+'
      ],
      output: 'ASCII char: A\nWide char supported\nUnicode: U+00A9 (copyright)\nUnicode: U+20AC (euro)\n\nC11 Unicode features:\nHello\nHello UTF-8'
    },

    {
      example: 'Example 5: C11 _Generic Type',
      code: `/*
 * Compile: gcc -std=c11 program.c
 * C11: _Generic for type-based dispatch
 */

#include <stdio.h>

// C11: _Generic for polymorphic behavior
#define print_value(x) \\
    _Generic((x), \\
        int: printf("int: %d\\n", x), \\
        float: printf("float: %.2f\\n", x), \\
        double: printf("double: %.2f\\n", x), \\
        char: printf("char: %c\\n", x), \\
        default: printf("unknown type\\n") \\
    )

int main() {
    printf("C11 _Generic polymorphism:\\n\\n");
    
    int intVal = 42;
    float floatVal = 3.14f;
    double doubleVal = 2.71828;
    char charVal = 'X';
    
    print_value(intVal);
    print_value(floatVal);
    print_value(doubleVal);
    print_value(charVal);
    
    return 0;
}`,
      explanation: [
        '_Generic: type-based selection',
        'Macro chooses based on type',
        'Simulates function overloading',
        'C11 advanced feature',
        'Not needed for most programs',
        'Enables generic programming',
        'Complex but powerful',
        'Compiler handles type checking',
        'Safe type dispatch',
        'Professional code uses'
      ],
      output: 'C11 _Generic polymorphism:\n\nint: 42\nfloat: 3.14\ndouble: 2.72\nchar: X'
    },

    {
      example: 'Example 6: C11 Simple Initialization',
      code: `/*
 * Compile: gcc -std=c11 program.c
 * C11: Designated initializers
 */

#include <stdio.h>

struct Point {
    int x;
    int y;
    int z;
};

struct Config {
    int timeout;
    int retries;
    int bufferSize;
    char name[50];
};

int main() {
    printf("C11 Designated Initializers:\\n\\n");
    
    // C11: Named field initialization
    struct Point p1 = {
        .x = 10,
        .z = 30,
        .y = 20  // Order doesn't matter
    };
    
    printf("Point: (%d, %d, %d)\\n", p1.x, p1.y, p1.z);
    
    printf("\\n");
    
    // Arrays with designated initializers
    struct Config config = {
        .bufferSize = 1024,
        .timeout = 30,
        .retries = 3,
        .name = "DefaultConfig"
    };
    
    printf("Config:\\n");
    printf("  Timeout: %d\\n", config.timeout);
    printf("  Retries: %d\\n", config.retries);
    printf("  Buffer: %d\\n", config.bufferSize);
    printf("  Name: %s\\n", config.name);
    
    return 0;
}`,
      explanation: [
        'C11: Designated initializers',
        '.field = value syntax',
        'Order independent',
        'Uninitialized fields default to 0',
        'Makes code readable',
        'Intent clear from names',
        'Large structs benefit most',
        'Backward compatible',
        'Reduces initialization errors',
        'Professional practice'
      ],
      output: 'C11 Designated Initializers:\n\nPoint: (10, 20, 30)\n\nConfig:\n  Timeout: 30\n  Retries: 3\n  Buffer: 1024\n  Name: DefaultConfig'
    },

    {
      example: 'Example 7: C11 _Alignof and Alignment',
      code: `/*
 * Compile: gcc -std=c11 program.c
 * C11: Alignment support
 */

#include <stdio.h>
#include <stdalign.h>

struct Data {
    char c;
    int i;
    double d;
};

// C11: Explicit alignment
typedef struct {
    char value;
    int _pad;  // Explicit padding
    double data;
} AlignedData;

int main() {
    printf("C11 Alignment Features:\\n\\n");
    
    printf("Size and alignment:\\n");
    printf("char: size=%zu, align=%zu\\n", 
           sizeof(char), alignof(char));
    printf("int: size=%zu, align=%zu\\n", 
           sizeof(int), alignof(int));
    printf("double: size=%zu, align=%zu\\n", 
           sizeof(double), alignof(double));
    
    printf("\\n");
    
    printf("Struct alignment:\\n");
    printf("struct Data: size=%zu, align=%zu\\n",
           sizeof(struct Data), alignof(struct Data));
    
    printf("\\n");
    
    printf("Compiler adds padding for alignment.\\n");
    printf("Important for performance and hardware.\\n");
    
    return 0;
}`,
      explanation: [
        '_Alignof: query alignment requirements',
        'alignof in <stdalign.h>',
        'Memory alignment for performance',
        'Hardware-specific requirements',
        'Compiler adds padding automatically',
        'Struct layout optimized',
        'Advanced topic for systems programming',
        'Usually transparent to programmer',
        'Matters for hardware interfaces',
        'Cache performance related'
      ],
      output: 'C11 Alignment Features:\n\nSize and alignment:\nchar: size=1, align=1\nint: size=4, align=4\ndouble: size=8, align=8\n\nStruct alignment:\nstruct Data: size=32, align=8\n\nCompiler adds padding for alignment.\nImportant for performance and hardware.'
    },

    {
      example: 'Example 8: C17 Void Pointer Removal',
      code: `/*
 * Compile: gcc -std=c17 program.c
 * C17: Removed some deprecated features
 */

#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("C17 Compliance Features:\\n\\n");
    
    // Implicit void* to pointer conversion OK everywhere
    void *vptr = malloc(100);
    
    // Explicit cast better style
    int *iptr = (int*)malloc(sizeof(int) * 10);
    
    printf("Pointers allocated\\n");
    
    // C17 removed gets() - use safer fgets()
    char buffer[100];
    printf("Enter text: ");
    fgets(buffer, sizeof(buffer), stdin);
    
    printf("You entered: %s", buffer);
    
    // C17: Removed implicit function declarations
    // Function must be declared before use
    // void somefunc();  // Must be declared
    
    free(vptr);
    free(iptr);
    
    printf("\\nC17: Safer language overall\\n");
    
    return 0;
}`,
      explanation: [
        'C17: Minor standard (C18)',
        'Removed deprecated features',
        'gets() removed - use fgets()',
        'Safer implicit conversions',
        'Aligns with C11 mostly',
        'Preparation for better practices',
        'Fixes and clarifications',
        'Not major overhaul',
        'Backward compatible mostly',
        'Modern compilers default'
      ],
      output: 'C17 Compliance Features:\n\nPointers allocated\nEnter text: Hello\nYou entered: Hello\n\nC17: Safer language overall'
    },

    {
      example: 'Example 9: Comparison - Features by Standard',
      code: `/*
 * Shows which features available in which standards
 */

#include <stdio.h>

int main() {
    printf("=== C Features by Standard ===\\n\\n");
    
    printf("C89 - Original Standard\\n");
    printf("  - Basic types: int, float, char\\n");
    printf("  - Pointers, arrays, structs\\n");
    printf("  - Functions, loops\\n");
    printf("  - Comments: /* */ only\\n");
    printf("  - Declarations at start only\\n");
    
    printf("\\nC99 - Added Features\\n");
    printf("  - // comments\\n");
    printf("  - Declare variables anywhere\\n");
    printf("  - VLAs (Variable-Length Arrays)\\n");
    printf("  - _Bool type (stdbool.h)\\n");
    printf("  - inline functions\\n");
    
    printf("\\nC11 - Modern C\\n");
    printf("  - Unicode support\\n");
    printf("  - _Generic type\\n");
    printf("  - Threads support\\n");
    printf("  - Designated initializers\\n");
    printf("  - Alignment features\\n");
    
    printf("\\nC17 - Cleanup\\n");
    printf("  - Removed unsafe functions\\n");
    printf("  - Better specifications\\n");
    printf("  - Minor corrections\\n");
    
    printf("\\nC23 - Latest Standard\\n");
    printf("  - Still evolving\\n");
    printf("  - Improved type support\\n");
    printf("  - Bitwise operations\\n");
    
    return 0;
}`,
      explanation: [
        'Each standard builds on previous',
        'Backward compatibility maintained',
        'C99 most commonly used today',
        'C11/C17 for modern code',
        'C23 not yet widely deployed',
        'Choose standard for compatibility',
        'Newer = more features',
        'Older = more portable',
        'Compiler support varies',
        'Balance feature vs compatibility'
      ],
      output: '=== C Features by Standard ===\n\nC89 - Original Standard\n  - Basic types: int, float, char\n  - Pointers, arrays, structs\n  - Functions, loops\n  - Comments: /* */ only\n  - Declarations at start only\n\nC99 - Added Features\n  - // comments\n  - Declare variables anywhere\n  - VLAs (Variable-Length Arrays)\n  - _Bool type (stdbool.h)\n  - inline functions\n\nC11 - Modern C\n  - Unicode support\n  - _Generic type\n  - Threads support\n  - Designated initializers\n  - Alignment features\n\nC17 - Cleanup\n  - Removed unsafe functions\n  - Better specifications\n  - Minor corrections\n\nC23 - Latest Standard\n  - Still evolving\n  - Improved type support\n  - Bitwise operations'
    },

    {
      example: 'Example 10: Compiling and Testing Standards',
      code: `/*
 * Compile with different standards:
 * gcc -std=c89 test.c -o test_c89
 * gcc -std=c99 test.c -o test_c99
 * gcc -std=c11 test.c -o test_c11
 * gcc -std=c17 test.c -o test_c17
 */

#include <stdio.h>

// Works in all standards
int add(int a, int b) {
    return a + b;
}

int main() {
    printf("C Standard Features Demo\\n\\n");
    
    // C89 compatible
    printf("Basic operation: %d + %d = %d\\n", 
           5, 3, add(5, 3));
    
    // C99+ : declare here
    int result = add(10, 20);
    printf("Result: %d\\n", result);
    
    // C99+ : for loop declaration
    for (int i = 0; i < 3; i++) {
        printf("Loop %d\\n", i);
    }
    
    // C89: Variables must be declared at start
    // int early_var;  // C89 style
    
    printf("\\nWrite portable code:\\n");
    printf("1. Use C99 minimum (most compilers)\\n");
    printf("2. Test on target platforms\\n");
    printf("3. Specify -std flag explicitly\\n");
    
    return 0;
}`,
      explanation: [
        'Always specify -std flag explicitly',
        'Default varies by system',
        'Portable code tests on target',
        'Different compiler outputs',
        'Some features undefined behavior',
        'Undefined behavior varies',
        'Standard compliance matters',
        'Testing ensures compatibility',
        'Documentation should specify',
        'Build system documents'
      ],
      output: 'C Standard Features Demo\n\nBasic operation: 5 + 3 = 8\nResult: 30\nLoop 0\nLoop 1\nLoop 2\n\nWrite portable code:\n1. Use C99 minimum (most compilers)\n2. Test on target platforms\n3. Specify -std flag explicitly'
    }
  ],

  keyPoints: [
    'C89 (ANSI C/C90): Original standard, most compatible',
    'C99: Introduced //, variable declarations anywhere, VLAs, _Bool',
    'C11: Added Unicode, _Generic, threads, designated initializers',
    'C17 (C18): Removed unsafe functions, minor corrections',
    'C23: Latest standard, still evolving',
    'Compile with -std=c99, -std=c11, -std=c17 flags',
    'C99 recommended for good balance of features and compatibility',
    'Backward compatible: C11 runs on C89, but not vice versa',
    'Choose standard based on portability needs vs features',
    'Modern systems default to C99 or C11'
  ]
};
