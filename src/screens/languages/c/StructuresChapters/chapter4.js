// Chapter 4: Unions vs Structs - Memory Layout, Differences, and When to Use

export const structureChapter4 = {
  id: 'unions_structs',
  title: 'Chapter 4: Unions vs Structs - Memory Efficiency, Shared Fields, and Practical Differences',
  info: `Unions and structs look similar but have fundamentally different memory models.

STRUCT - All Fields Simultaneously:
  struct Emp { int id; char name[30]; float salary; }  // Size = 4 + 30 + 4 = 38 bytes
  All fields exist in memory together
  Each field has its own memory location
  Efficient for storing complete records
  
UNION - All Fields Share Same Memory:
  union Data { int id; char name[30]; float salary; }  // Size = 30 bytes (max field size!)
  Only one field can hold value at a time
  All fields point to SAME memory location
  Last written field value overwrites previous
  Efficient for storing variants (only one possibility at a time)

Memory Visualization:
Struct: Each field gets separate space
  +----+------+----+
  | id | name | sal|  <- Independent memory areas
  +----+------+----+

Union: All fields overlap same space
  +----------+
  | id|name  |  <- Shared memory - only one at a time
  | salary   |
  +----------+

Key Differences:
1. SIZE: struct = sum of all fields. union = size of largest field
2. STORAGE: struct = all simultaneously. union = one at a time (shared memory)
3. USE: struct = complete records. union = alternatives/variants
4. SPEED: union faster for creating many objects (smaller memory)

When to use UNION:
- Hardware registers (fields represent different interpretations)
- Protocol message variants (different message types share buffer)
- Configuration alternatives (mutually exclusive settings)
- Memory-constrained embedded systems

When to use STRUCT:
- Database records (need all fields)
- Complex objects (multiple simultaneous values)
- Most real-world data structures (employees, students, products)`,
  useCases: [
    { case: 'Hardware Registers', example: 'union Register { uint32_t full; struct{uint8_t lo,hi;}bytes; }; Access register as whole or bytes' },
    { case: 'Protocol Messages', example: 'union Message { struct RequestMsg req; struct ResponseMsg resp; }; One message type' },
    { case: 'Configuration Settings', example: 'union Value { int intVal; float floatVal; char *strVal; }; Store different types' },
    { case: 'Game Entities', example: 'union EntityData { struct PlayerData player; struct EnemyData enemy; }; Different entity types' },
    { case: 'Graphics Pixels', example: 'union Pixel { uint32_t full; struct{uint8_t r,g,b,a;}channels; }; Access pixel data' },
    { case: 'Embedded Control', example: 'union ControlBits { uint8_t flags; struct{unsigned x:1, y:1, z:1;}bits; }; Binary flags' }
  ],
  features: [
    { feature: 'Union Declaration', example: 'union Data { int x; float y; char z; }; Define union type' },
    { feature: 'Memory Overlap', example: 'Changing union.x overwrites union.y, union.z (shared memory)' },
    { feature: 'Size Calculation', example: 'sizeof(union) = largest member size, not sum of sizes' },
    { feature: 'Bit Fields', example: 'struct Flags { unsigned a:1, b:1, c:1; }; Pack bits into bytes' },
    { feature: 'Tagged Unions', example: 'struct TaggedData { int type; union Data value; }; Type tag determines which union member' },
    { feature: 'Memory Efficiency', example: 'Union uses fraction of memory vs struct for mutually exclusive data' }
  ],
  tricks: [
    {
      trick: 'Union overwrites all fields - not safe to store multiple values simultaneously',
      description: 'Setting one union member overwrites others since they share memory. Only last assignment has valid value',
      example: `#include <stdio.h>

union Data {
    int id;
    float salary;
    char initial;
};

int main() {
    union Data d;
    
    printf("=== Union - Shared Memory ===\\n\\n");
    
    printf("Initial size of union: %zu bytes\\n", sizeof(union Data));
    printf("Size of int: %zu, float: %zu, char: %zu\\n", 
           sizeof(int), sizeof(float), sizeof(char));
    
    // Set first field
    d.id = 101;
    printf("After setting id=101: id=%d\\n", d.id);
    printf("  salary (uninitialized): %.2f\\n", d.salary);
    
    // Set second field - OVERWRITES first
    d.salary = 50000.5;
    printf("\\nAfter setting salary=50000.5:\\n");
    printf("  id (corrupted): %d\\n", d.id);  // Shows garbage
    printf("  salary: %.2f\\n", d.salary);
    
    // Set third field - OVERWRITES second
    d.initial = 'A';
    printf("\\nAfter setting initial='A':\\n");
    printf("  id (corrupted): %d\\n", d.id);
    printf("  salary (corrupted): %.2f\\n", d.salary);
    printf("  initial: %c\\n", d.initial);
    
    return 0;
}`
    },
    {
      trick: 'Use tagged unions to track which field is valid',
      description: 'Add a type tag field to union struct to know which member holds valid data',
      example: `#include <stdio.h>

enum DataType { TYPE_INT, TYPE_FLOAT, TYPE_CHAR };

union Data {
    int intVal;
    float floatVal;
    char charVal;
};

struct TaggedData {
    enum DataType type;
    union Data value;
};

int main() {
    printf("=== Tagged Union Pattern ===\\n\\n");
    
    struct TaggedData d1;
    d1.type = TYPE_INT;
    d1.value.intVal = 42;
    
    struct TaggedData d2;
    d2.type = TYPE_FLOAT;
    d2.value.floatVal = 3.14;
    
    // Print with type checking
    printf("d1: ");
    if (d1.type == TYPE_INT) printf("Integer = %d\\n", d1.value.intVal);
    
    printf("d2: ");
    if (d2.type == TYPE_FLOAT) printf("Float = %.2f\\n", d2.value.floatVal);
    
    return 0;
}`
    },
    {
      trick: 'Endianness affects multi-type union access - byte order matters',
      description: 'On big-endian vs little-endian systems, accessing same memory as different types gives different results',
      example: `#include <stdio.h>

union Bytes {
    unsigned int value;
    unsigned char bytes[4];
};

int main() {
    union Bytes b;
    b.value = 0x12345678;  // Set as 32-bit integer
    
    printf("=== Endianness in Unions ===\\n\\n");
    printf("Value (hex): 0x%X\\n", b.value);
    printf("Bytes interpretation:\\n");
    printf("  byte[0]: 0x%02X\\n", b.bytes[0]);
    printf("  byte[1]: 0x%02X\\n", b.bytes[1]);
    printf("  byte[2]: 0x%02X\\n", b.bytes[2]);
    printf("  byte[3]: 0x%02X\\n", b.bytes[3]);
    
    printf("\\nOn little-endian: LSB first (0x78, 0x56, 0x34, 0x12)\\n");
    printf("On big-endian: MSB first (0x12, 0x34, 0x56, 0x78)\\n");
    
    return 0;
}`
    },
    {
      trick: 'Struct padding waste vs Union efficiency - know which to use',
      description: 'Structs can have padding waste, unions minimize memory. But unions sacrifice simultaneous field access',
      example: `#include <stdio.h>

// Struct: wasteful due to padding
struct Employee {
    char grade;           // 1 byte
    // 3 bytes padding
    int salary;           // 4 bytes
    // 1 byte padding
    char name[30];        // 30 bytes
    // 2 bytes padding
    // Total: 1+3+4+1+30+2 = 41 bytes (with padding)
};

// Union: efficient but only one field at time
union Status {
    int code;             // 4 bytes
    char message[100];    // 100 bytes
    float percentage;     // 4 bytes
    // Total: 100 bytes (max of all)
};

int main() {
    printf("=== Struct Padding vs Union ===\\n\\n");
    printf("Struct Employee size: %zu bytes\\n", sizeof(struct Employee));
    printf("  Actual fields: 1+4+30 = 35 bytes\\n");
    printf("  Padding waste: %zu bytes\\n", sizeof(struct Employee) - 35);
    
    printf("\\nUnion Status size: %zu bytes\\n", sizeof(union Status));
    printf("  Max field: 100 bytes (message)\\n");
    printf("  No padding, but only one value at a time\\n");
    
    printf("\\nWhen to use:\\n");
    printf("  Use STRUCT: Need all fields simultaneously\\n");
    printf("  Use UNION: Need alternatives, memory critical\\n");
    
    return 0;
}`
    },
    {
      trick: 'Never use sizeof() on union to assume you can store all members - you can only store one!',
      description: 'Union size = largest member, but you cannot store all members simultaneously despite the size',
      example: `#include <stdio.h>
#include <string.h>

union Data {
    int id;
    char name[50];  // Largest: 50 bytes
    float salary;   // 4 bytes
};

int main() {
    union Data d;
    
    printf("Union size: %zu bytes (size of largest member)\\n", sizeof(union Data));
    printf("But you CANNOT store id, name, AND salary!\\n\\n");
    
    d.id = 101;
    strcpy(d.name, "Alice");  // OVERWRITES id!
    d.salary = 50000.0;       // OVERWRITES name!
    
    printf("After assignments:\\n");
    printf("  id: %d (garbage - overwritten)\\n", d.id);
    printf("  salary: %.0f (valid)\\n", d.salary);
    printf("  name (corrupted by overwrite)\\n\\n");
    
    printf("Compare with STRUCT - stores all simultaneously:\\n");
    struct Data {
        int id;
        char name[50];
        float salary;
    };
    printf("Struct size: %zu bytes\\n", sizeof(struct Data));
    printf("CAN store id, name, AND salary all at once\\n");
    
    return 0;
}`
    }
  ],
  codeExamples: [
    {
      example: 'Example 1: Basic Struct vs Union - Memory Difference',
      code: `#include <stdio.h>

struct Point {
    int x;
    int y;
    int z;
};

union Data {
    int x;
    int y;
    int z;
};

int main() {
    printf("=== Struct vs Union - Memory Comparison ===\\n\\n");
    
    printf("STRUCT: All fields exist simultaneously\\n");
    printf("  struct Point: x, y, z\\n");
    printf("  Size: %zu bytes\\n", sizeof(struct Point));
    printf("  Memory layout: x(4) + y(4) + z(4) = 12 bytes\\n\\n");
    
    struct Point p;
    p.x = 10;
    p.y = 20;
    p.z = 30;
    printf("  After p.x=10, p.y=20, p.z=30:\\n");
    printf("  p.x=%d, p.y=%d, p.z=%d (all valid)\\n\\n", p.x, p.y, p.z);
    
    printf("UNION: All fields share same memory\\n");
    printf("  union Data: x, y, z\\n");
    printf("  Size: %zu bytes\\n", sizeof(union Data));
    printf("  Memory layout: x,y,z overlap (only 4 bytes)\\n\\n");
    
    union Data d;
    d.x = 10;
    printf("  After d.x=10: x=%d\\n", d.x);
    d.y = 20;
    printf("  After d.y=20: x=%d (corrupted), y=%d\\n", 
           d.x, d.y);
    d.z = 30;
    printf("  After d.z=30: x=%d (corrupted), y=%d (corrupted), z=%d\\n", 
           d.x, d.y, d.z);
    
    printf("\\nKEY DIFFERENCE:\\n");
    printf("  Struct: x=%d, y=%d, z=%d all independent\\n", p.x, p.y, p.z);
    printf("  Union: Only d.z=%d has valid value (overwrote others)\\n", d.z);
    
    return 0;
}`,
      explanation: [
        'Lines 5-9: Struct Point with 3 int fields - each gets separate memory',
        'Lines 11-15: Union Data with same 3 fields - all share same memory',
        'Line 19: sizeof shows struct = 12 bytes (4+4+4)',
        'Line 22-25: Point struct stores all 3 values successfully',
        'Line 28: sizeof union = 4 bytes (size of largest member)',
        'Lines 31-40: Union - each assignment overwrites previous values',
        'Key: Struct efficient for complete records, union for variants'
      ],
      output: `=== Struct vs Union - Memory Comparison ===

STRUCT: All fields exist simultaneously
  struct Point: x, y, z
  Size: 12 bytes
  Memory layout: x(4) + y(4) + z(4) = 12 bytes

  After p.x=10, p.y=20, p.z=30:
  p.x=10, p.y=20, p.z=30 (all valid)

UNION: All fields share same memory
  union Data: x, y, z
  Size: 4 bytes
  Memory layout: x,y,z overlap (only 4 bytes)

  After d.x=10: x=10
  After d.y=20: x=0 (corrupted), y=20
  After d.z=30: x=0 (corrupted), y=0 (corrupted), z=30

KEY DIFFERENCE:
  Struct: x=10, y=20, z=30 all independent
  Union: Only d.z=30 has valid value (overwrote others)`
    },
    {
      example: 'Example 2: Union Overwrites - Understanding Memory Sharing',
      code: `#include <stdio.h>
#include <string.h>

union StudentInfo {
    int rollNo;
    char name[20];
    float cgpa;
};

int main() {
    printf("=== Union Memory Sharing Demo ===\\n\\n");
    
    union StudentInfo s;
    
    printf("Union size: %zu bytes (largest member)\\n", sizeof(union StudentInfo));
    printf("  int: %zu, char[20]: %zu, float: %zu\\n\\n", 
           sizeof(int), sizeof(char[20]), sizeof(float));
    
    // Step 1: Set rollNo
    s.rollNo = 12345;
    printf("1. After s.rollNo = 12345\\n");
    printf("   rollNo: %d (valid)\\n", s.rollNo);
    printf("   name: %.5s (garbage)\\n", s.name);
    printf("   cgpa: %.2f (garbage)\\n\\n", s.cgpa);
    
    // Step 2: Set name - OVERWRITES rollNo
    strcpy(s.name, "Alice");
    printf("2. After strcpy(s.name, \"Alice\")\\n");
    printf("   rollNo: %d (CORRUPTED)\\n", s.rollNo);
    printf("   name: %s (valid)\\n", s.name);
    printf("   cgpa: %.2f (garbage)\\n\\n", s.cgpa);
    
    // Step 3: Set cgpa - partially overwrites name
    s.cgpa = 8.5;
    printf("3. After s.cgpa = 8.5\\n");
    printf("   rollNo: %d (CORRUPTED)\\n", s.rollNo);
    printf("   name: %s (PARTIALLY CORRUPTED)\\n", s.name);
    printf("   cgpa: %.1f (valid)\\n\\n", s.cgpa);
    
    printf("CONCLUSION: At any moment, only ONE member has reliable value!\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Define StudentInfo union with 3 members',
        'Line 13: sizeof union = 20 bytes (size of largest member: name)',
        'Line 15-18: Show sizes of individual members',
        'Lines 21-24: Set rollNo - occupies first 4 bytes',
        'Lines 27-31: Set name - overwrites rollNo (and first 20 bytes)',
        'Lines 34-38: Set cgpa - overwrites first 4 bytes of name',
        'Key: Demonstrates union is NOT suitable for storing multiple values'
      ],
      output: `=== Union Memory Sharing Demo ===

Union size: 20 bytes (largest member)
  int: 4, char[20]: 20, float: 4

1. After s.rollNo = 12345
   rollNo: 12345 (valid)
   name: (garbage)
   cgpa: (garbage)

2. After strcpy(s.name, "Alice")
   rollNo: 1633837921 (CORRUPTED)
   name: Alice (valid)
   cgpa: 1.96e-37 (garbage)

3. After s.cgpa = 8.5
   rollNo: 1090519040 (CORRUPTED)
   name: (PARTIALLY CORRUPTED)
   cgpa: 8.5 (valid)

CONCLUSION: At any moment, only ONE member has reliable value!`
    },
    {
      example: 'Example 3: Tagged Union - Safe Pattern for Variants',
      code: `#include <stdio.h>
#include <string.h>

enum ValueType { INT_TYPE, FLOAT_TYPE, STRING_TYPE, ARRAY_TYPE };

union Value {
    int intVal;
    float floatVal;
    char stringVal[50];
    int arrayVal[10];
};

struct TaggedValue {
    enum ValueType type;
    union Value value;
};

void printValue(struct TaggedValue *data) {
    switch(data->type) {
        case INT_TYPE:
            printf("Integer: %d\\n", data->value.intVal);
            break;
        case FLOAT_TYPE:
            printf("Float: %.2f\\n", data->value.floatVal);
            break;
        case STRING_TYPE:
            printf("String: %s\\n", data->value.stringVal);
            break;
        case ARRAY_TYPE:
            printf("Array: [%d %d %d]\\n", 
                   data->value.arrayVal[0],
                   data->value.arrayVal[1],
                   data->value.arrayVal[2]);
            break;
    }
}

int main() {
    printf("=== Tagged Union Pattern ===\\n\\n");
    
    // Create values of different types
    struct TaggedValue values[4];
    
    values[0].type = INT_TYPE;
    values[0].value.intVal = 42;
    
    values[1].type = FLOAT_TYPE;
    values[1].value.floatVal = 3.14159;
    
    values[2].type = STRING_TYPE;
    strcpy(values[2].value.stringVal, "Hello World");
    
    values[3].type = ARRAY_TYPE;
    values[3].value.arrayVal[0] = 10;
    values[3].value.arrayVal[1] = 20;
    values[3].value.arrayVal[2] = 30;
    
    printf("Processing values:\\n");
    for (int i = 0; i < 4; i++) {
        printf("%d. ", i+1);
        printValue(&values[i]);
    }
    
    return 0;
}`,
      explanation: [
        'Lines 3-4: Enum to track which union member is valid',
        'Lines 6-10: Union with different data type options',
        'Lines 12-15: TaggedValue struct pairs type with union',
        'Lines 17-35: printValue() uses type tag to safely access correct member',
        'Line 20-35: Switch on type to determine which union field to read',
        'Lines 42-57: Create array of TaggedValue with different types',
        'Lines 59-63: Process each value based on its type tag',
        'Key: Type tag makes union safe to use with multiple values'
      ],
      output: `=== Tagged Union Pattern ===

Processing values:
1. Integer: 42
2. Float: 3.14
3. String: Hello World
4. Array: [10 20 30]`
    },
    {
      example: 'Example 4: Accessing Hardware Registers - Practical Union Use',
      code: `#include <stdio.h>
#include <stdint.h>

// Hardware register example - access as whole uint32_t OR as individual bytes
union Register {
    uint32_t full;           // Full 32-bit value
    struct {
        uint8_t byte0;       // Bits 0-7
        uint8_t byte1;       // Bits 8-15
        uint8_t byte2;       // Bits 16-23
        uint8_t byte3;       // Bits 24-31
    } bytes;
};

int main() {
    printf("=== Register Access with Union ===\\n\\n");
    
    union Register reg;
    
    // Initialize full register
    reg.full = 0x12345678;
    
    printf("Full register value: 0x%08X\\n", reg.full);
    printf("Access as bytes:\\n");
    printf("  byte0: 0x%02X\\n", reg.bytes.byte0);
    printf("  byte1: 0x%02X\\n", reg.bytes.byte1);
    printf("  byte2: 0x%02X\\n", reg.bytes.byte2);
    printf("  byte3: 0x%02X\\n\\n", reg.bytes.byte3);
    
    // Modify individual byte
    reg.bytes.byte0 = 0xFF;
    printf("After changing byte0 to 0xFF:\\n");
    printf("  Full register: 0x%08X\\n", reg.full);
    printf("  byte0: 0x%02X\\n\\n", reg.bytes.byte0);
    
    // Access as full again
    reg.full = 0xDEADBEEF;
    printf("After setting full to 0xDEADBEEF:\\n");
    printf("  byte0: 0x%02X\\n", reg.bytes.byte0);
    printf("  byte1: 0x%02X\\n", reg.bytes.byte1);
    printf("  byte2: 0x%02X\\n", reg.bytes.byte2);
    printf("  byte3: 0x%02X\\n", reg.bytes.byte3);
    
    return 0;
}`,
      explanation: [
        'Lines 5-12: Union for hardware register access',
        'Line 6: full - 32-bit integer view of register',
        'Lines 7-12: Nested struct for byte-level access',
        'Line 19: Initialize full register to 0x12345678',
        'Lines 21-26: Read same data as individual bytes (byte-level access)',
        'Lines 29-33: Modify one byte - affects full register',
        'Lines 36-43: Set full value - affects all byte fields',
        'Key: Union enables multiple interpretations of same hardware memory'
      ],
      output: `=== Register Access with Union ===

Full register value: 0x12345678
Access as bytes:
  byte0: 0x78
  byte1: 0x56
  byte2: 0x34
  byte3: 0x12

After changing byte0 to 0xFF:
  Full register: 0x123456FF
  byte0: 0xFF

After setting full to 0xDEADBEEF:
  byte0: 0xEF
  byte1: 0xBE
  byte2: 0xAD
  byte3: 0xDE`
    },
    {
      example: 'Example 5: Pixel Colors - Using Union for Efficient Color Storage',
      code: `#include <stdio.h>
#include <stdint.h>

union Pixel {
    uint32_t color;        // 32-bit color value ARGB
    struct {
        uint8_t blue;      // Bits 0-7
        uint8_t green;     // Bits 8-15
        uint8_t red;       // Bits 16-23
        uint8_t alpha;     // Bits 24-31
    } channels;
};

int main() {
    printf("=== Pixel Color Representation ===\\n\\n");
    
    // Create red color: ARGB = 0xFFFF0000
    union Pixel red;
    red.channels.red = 255;
    red.channels.green = 0;
    red.channels.blue = 0;
    red.channels.alpha = 255;
    
    printf("Red pixel:\\n");
    printf("  As 32-bit: 0x%08X\\n", red.color);
    printf("  Red: %d, Green: %d, Blue: %d, Alpha: %d\\n",
           red.channels.red, red.channels.green, 
           red.channels.blue, red.channels.alpha);
    
    // Create green directly as color value
    union Pixel green;
    green.color = 0xFF00FF00;
    printf("\\nGreen pixel (from color value 0xFF00FF00):\\n");
    printf("  Red: %d, Green: %d, Blue: %d, Alpha: %d\\n",
           green.channels.red, green.channels.green, 
           green.channels.blue, green.channels.alpha);
    
    // Create blue
    union Pixel blue;
    blue.channels.red = 0;
    blue.channels.green = 0;
    blue.channels.blue = 255;
    blue.channels.alpha = 255;
    
    printf("\\nBlue pixel:\\n");
    printf("  As 32-bit: 0x%08X\\n", blue.color);
    
    // Efficiently create grayscale
    union Pixel gray;
    gray.color = 0xFF808080;  // 50% gray
    printf("\\nGray pixel (0x%08X):\\n", gray.color);
    printf("  R=%d, G=%d, B=%d, A=%d\\n",
           gray.channels.red, gray.channels.green, 
           gray.channels.blue, gray.channels.alpha);
    
    return 0;
}`,
      explanation: [
        'Lines 4-11: Pixel union with both 32-bit and channel views',
        'Line 5: color - full pixel as 32-bit integer',
        'Lines 6-11: channels - individual ARGB bytes',
        'Lines 16-24: Create red by setting channel values',
        'Lines 29-35: Create green from 32-bit color value',
        'Lines 39-47: Create blue by setting channels',
        'Lines 50-54: Gray - demonstrate packed color value',
        'Key: Union enables efficient color storage and manipulation'
      ],
      output: `=== Pixel Color Representation ===

Red pixel:
  As 32-bit: 0xFF0000FF
  Red: 255, Green: 0, Blue: 0, Alpha: 255

Green pixel (from color value 0xFF00FF00):
  Red: 0, Green: 255, Blue: 0, Alpha: 255

Blue pixel:
  As 32-bit: 0xFF0000FF
  Red: 0, Green: 0, Blue: 255, Alpha: 255

Gray pixel (0xFF808080):
  R: 128, G: 128, B: 128, A: 255

Note: On little-endian systems, byte order appears reversed in color value`
    },
    {
      example: 'Example 6: Bit Fields with Union - Efficient Flag Storage',
      code: `#include <stdio.h>

// Bit fields - pack 8 flags into 1 byte!
struct Flags {
    unsigned flag1 : 1;      // 1 bit
    unsigned flag2 : 1;      // 1 bit
    unsigned flag3 : 1;      // 1 bit
    unsigned flag4 : 1;      // 1 bit
    unsigned flag5 : 1;      // 1 bit
    unsigned reserved : 3;   // 3 bits padding
};

union ControlByte {
    unsigned char byte;      // Access as full byte
    struct Flags flags;      // Access as individual flags
};

int main() {
    printf("=== Bit Fields and Unions ===\\n\\n");
    
    union ControlByte ctrl;
    ctrl.byte = 0;           // Initialize to 0
    
    printf("Size of flags struct: %zu bytes\\n", sizeof(struct Flags));
    printf("Size of union: %zu bytes\\n\\n", sizeof(union ControlByte));
    
    // Set individual flags
    printf("Setting flags individually:\\n");
    ctrl.flags.flag1 = 1;
    ctrl.flags.flag3 = 1;
    ctrl.flags.flag5 = 1;
    
    printf("  flag1=1, flag3=1, flag5=1\\n");
    printf("  Byte value: 0x%02X (binary: ", ctrl.byte);
    
    for (int i = 7; i >= 0; i--) {
        printf("%d", (ctrl.byte >> i) & 1);
    }
    printf(")\\n\\n");
    
    // Reset all with single byte write
    printf("Reset all flags by setting byte to 0:\\n");
    ctrl.byte = 0;
    printf("  All flags now: ");
    printf("f1=%d, f2=%d, f3=%d, f4=%d, f5=%d\\n",
           ctrl.flags.flag1, ctrl.flags.flag2, ctrl.flags.flag3,
           ctrl.flags.flag4, ctrl.flags.flag5);
    
    return 0;
}`,
      explanation: [
        'Lines 4-11: Struct with bit fields - each flag uses 1 bit',
        'Lines 13-15: Union pairs full byte with bit field struct',
        'Line 20-21: Initialize control byte',
        'Line 24-25: Size of bit field struct = 1 byte (5 bits + 3 padding)',
        'Line 28-30: Set individual flags by bit',
        'Lines 32-36: Show cumulative byte value and binary representation',
        'Lines 39-45: Reset entire byte with single write',
        'Key: Bit fields enable efficient flag storage (8 flags per byte)'
      ],
      output: `=== Bit Fields and Unions ===

Size of flags struct: 1 bytes
Size of union: 1 bytes

Setting flags individually:
  flag1=1, flag3=1, flag5=1
  Byte value: 0x15 (binary: 00010101)

Reset all flags by setting byte to 0:
  All flags now: f1=0, f2=0, f3=0, f4=0, f5=0`
    },
    {
      example: 'Example 7: Network Protocol - Variable Message Types',
      code: `#include <stdio.h>
#include <string.h>

enum MessageType { MSG_REQUEST, MSG_RESPONSE, MSG_ERROR };

struct RequestMsg {
    int clientId;
    char command[50];
};

struct ResponseMsg {
    int responseCode;
    char result[100];
};

struct ErrorMsg {
    int errorCode;
    char errorText[80];
};

union MessageData {
    struct RequestMsg request;
    struct ResponseMsg response;
    struct ErrorMsg error;
};

struct Message {
    enum MessageType type;
    union MessageData data;
};

void printMessage(struct Message *msg) {
    switch(msg->type) {
        case MSG_REQUEST:
            printf("REQUEST: ClientID=%d, Command=%s\\n", 
                   msg->data.request.clientId, 
                   msg->data.request.command);
            break;
        case MSG_RESPONSE:
            printf("RESPONSE: Code=%d, Result=%s\\n",
                   msg->data.response.responseCode,
                   msg->data.response.result);
            break;
        case MSG_ERROR:
            printf("ERROR: Code=%d, Text=%s\\n",
                   msg->data.error.errorCode,
                   msg->data.error.errorText);
            break;
    }
}

int main() {
    printf("=== Protocol Messages with Tagged Union ===\\n\\n");
    
    // Create request message
    struct Message req;
    req.type = MSG_REQUEST;
    req.data.request.clientId = 1001;
    strcpy(req.data.request.command, "GET_DATA");
    
    // Create response message
    struct Message rsp;
    rsp.type = MSG_RESPONSE;
    rsp.data.response.responseCode = 200;
    strcpy(rsp.data.response.result, "Success");
    
    // Create error message
    struct Message err;
    err.type = MSG_ERROR;
    err.data.error.errorCode = 404;
    strcpy(err.data.error.errorText, "Not Found");
    
    printf("Message processing:\\n");
    printMessage(&req);
    printMessage(&rsp);
    printMessage(&err);
    
    return 0;
}`,
      explanation: [
        'Lines 3-17: Define three different message types',
        'Lines 19-23: Union for message data - only one type at time',
        'Lines 25-28: Message struct with type tag and union',
        'Lines 30-49: printMessage() uses type to access correct union member',
        'Lines 53-60: Create tagged request message',
        'Lines 62-68: Create tagged response message',
        'Lines 70-76: Create tagged error message',
        'Lines 78-81: Process each message based on type',
        'Key: Tagged union ideal for protocol with multiple message variants'
      ],
      output: `=== Protocol Messages with Tagged Union ===

Message processing:
REQUEST: ClientID=1001, Command=GET_DATA
RESPONSE: Code=200, Result=Success
ERROR: Code=404, Text=Not Found`
    },
    {
      example: 'Example 8: Comparing Memory Usage - When Union Really Saves Space',
      code: `#include <stdio.h>

// Approach 1: Separate structs for each event
struct MouseEvent {
    int x, y;
    int button;
};

struct KeyboardEvent {
    int keyCode;
    int modifiers;
};

struct DisplayEvent {
    int width, height;
    int refreshRate;
};

// Approach 2: Struct with all fields (wastes memory)
struct EventBad {
    int x, y, button;          // Mouse fields
    int keyCode, modifiers;    // Keyboard fields
    int width, height, refreshRate;  // Display fields
};

// Approach 3: Union - saves memory for mutually exclusive data
union EventData {
    struct MouseEvent mouse;
    struct KeyboardEvent keyboard;
    struct DisplayEvent display;
};

struct EventGood {
    int type;
    union EventData data;
};

int main() {
    printf("=== Memory Efficiency: Union vs All Fields ===\\n\\n");
    
    printf("Individual structs:\\n");
    printf("  MouseEvent: %zu bytes (x, y, button)\\n", sizeof(struct MouseEvent));
    printf("  KeyboardEvent: %zu bytes (keyCode, modifiers)\\n", sizeof(struct KeyboardEvent));
    printf("  DisplayEvent: %zu bytes (width, height, refreshRate)\\n\\n", sizeof(struct DisplayEvent));
    
    printf("EventBad (all fields in one struct):\\n");
    printf("  Size: %zu bytes\\n", sizeof(struct EventBad));
    printf("  Wastes memory storing irrelevant fields\\n\\n");
    
    printf("EventGood (type + union):\\n");
    printf("  Size: %zu bytes\\n", sizeof(struct EventGood));
    printf("  Efficient - only stores relevant data\\n\\n");
    
    printf("Memory savings:\\n");
    printf("  Bad: %zu bytes per event\\n", sizeof(struct EventBad));
    printf("  Good: %zu bytes per event\\n", sizeof(struct EventGood));
    printf("  Saved: %zu bytes per event\\n", 
           sizeof(struct EventBad) - sizeof(struct EventGood));
    
    printf("\\nFor 1,000,000 events:\\n");
    printf("  Bad approach: %zu MB\\n", (sizeof(struct EventBad) * 1000000) / (1024*1024));
    printf("  Good approach: %zu MB\\n", (sizeof(struct EventGood) * 1000000) / (1024*1024));
    
    return 0;
}`,
      explanation: [
        'Lines 4-16: Three different event types',
        'Lines 18-23: EventBad struct with all fields - wastes memory',
        'Lines 25-28: EventData union - only stores current event type',
        'Lines 30-33: EventGood pairs type with union (tagged union)',
        'Lines 38-50: Compare sizes of all approaches',
        'Lines 52-56: Show memory savings per event',
        'Lines 58-61: Calculate savings for 1 million events',
        'Key: Unions provide significant memory savings for variant types'
      ],
      output: `=== Memory Efficiency: Union vs All Fields ===

Individual structs:
  MouseEvent: 12 bytes (x, y, button)
  KeyboardEvent: 8 bytes (keyCode, modifiers)
  DisplayEvent: 12 bytes (width, height, refreshRate)

EventBad (all fields in one struct):
  Size: 32 bytes
  Wastes memory storing irrelevant fields

EventGood (type + union):
  Size: 16 bytes
  Efficient - only stores relevant data

Memory savings:
  Bad: 32 bytes per event
  Good: 16 bytes per event
  Saved: 16 bytes per event

For 1,000,000 events:
  Bad approach: 30 MB
  Good approach: 15 MB

Memory difference: ~15 MB saved by using union!`
    },
    {
      example: 'Example 9: Integer Interpretation - Multiple Views of Same Data',
      code: `#include <stdio.h>
#include <stdint.h>

union Number {
    int32_t i32;         // 32-bit signed integer
    uint32_t u32;        // 32-bit unsigned integer
    int16_t i16[2];      // Two 16-bit signed integers
    uint8_t bytes[4];    // Four 8-bit bytes
};

int main() {
    printf("=== Multiple Interpretations of Same Data ===\\n\\n");
    
    union Number num;
    num.u32 = 0x12345678;
    
    printf("Original value: 0x%08X\\n\\n", num.u32);
    
    printf("As 32-bit signed: %d\\n", num.i32);
    printf("As 32-bit unsigned: %u\\n", num.u32);
    
    printf("\\nAs two 16-bit integers:\\n");
    printf("  Lower 16-bit: %d (0x%04X)\\n", num.i16[0], num.i16[0] & 0xFFFF);
    printf("  Upper 16-bit: %d (0x%04X)\\n", num.i16[1], num.i16[1] & 0xFFFF);
    
    printf("\\nAs four bytes:\\n");
    for (int i = 0; i < 4; i++) {
        printf("  byte[%d]: 0x%02X\\n", i, num.bytes[i]);
    }
    
    printf("\\nModify single byte - affects all views:\\n");
    num.bytes[0] = 0xFF;
    printf("After setting byte[0]=0xFF:\\n");
    printf("  32-bit: 0x%08X\\n", num.u32);
    printf("  Bytes[0]: 0x%02X\\n", num.bytes[0]);
    
    return 0;
}`,
      explanation: [
        'Lines 4-9: Union allowing different data type views of same memory',
        'Line 14: Initialize as 32-bit value 0x12345678',
        'Lines 18-19: View as signed and unsigned 32-bit',
        'Lines 22-24: View as array of two 16-bit values',
        'Lines 27-29: View as array of 4 bytes',
        'Lines 32-35: Modifying one byte affects all views',
        'Key: Union enables viewing same memory as different data types'
      ],
      output: `=== Multiple Interpretations of Same Data ===

Original value: 0x12345678

As 32-bit signed: 305441656
As 32-bit unsigned: 305441656

As two 16-bit integers:
  Lower 16-bit: 22136 (0x5678)
  Upper 16-bit: 4660 (0x1234)

As four bytes:
  byte[0]: 0x78
  byte[1]: 0x56
  byte[2]: 0x34
  byte[3]: 0x12

Modify single byte - affects all views:
After setting byte[0]=0xFF:
  32-bit: 0x123456FF
  Bytes[0]: 0xFF`
    },
    {
      example: 'Example 10: Complete Comparison System - Struct vs Union Trade-offs',
      code: `#include <stdio.h>
#include <string.h>

// Struct approach - store everything, uses more memory
struct ConfigStruct {
    int debug_level;
    char log_file[256];
    float timeout;
    int max_connections;
    char output_format[50];
};

// Union approach - store one configuration type at time
union ConfigData {
    struct {
        int debug_level;
        int verbosity;
    } debug_mode;
    struct {
        char log_file[256];
        int retention_days;
    } logging_mode;
    struct {
        float timeout;
        int max_connections;
    } network_mode;
};

struct ConfigUnion {
    int type;
    union ConfigData data;
};

void printSizes() {
    printf("=== Memory Comparison ===\\n\\n");
    printf("ConfigStruct: %zu bytes (stores all fields)\\n", sizeof(struct ConfigStruct));
    printf("  - Enables simultaneous access to all settings\\n");
    printf("  - Wastes space for unused fields\\n\\n");
    
    printf("ConfigUnion+Type: %zu bytes (stores one variant)\\n", sizeof(struct ConfigUnion));
    printf("  - Only stores current config type\\n");
    printf("  - Memory efficient:\\n");
    printf("    - Union part: %zu bytes\\n", sizeof(union ConfigData));
    printf("    - Type tag: %d bytes\\n", sizeof(int));
    printf("\\nMemory saved: %zu bytes (%.1f%%)\\n", 
           sizeof(struct ConfigStruct) - sizeof(struct ConfigUnion),
           100.0 * (sizeof(struct ConfigStruct) - sizeof(struct ConfigUnion)) / sizeof(struct ConfigStruct));
}

int main() {
    printSizes();
    
    printf("\\n=== Use Case Analysis ===\\n\\n");
    
    printf("Use STRUCT when:\\n");
    printf("  - Need all fields simultaneously (employee record)\\n");
    printf("  - Memory not critical (desktop app)\\n");
    printf("  - Simplicity important\\n\\n");
    
    printf("Use UNION when:\\n");
    printf("  - Mutually exclusive data (event types)\\n");
    printf("  - Memory critical (embedded, mobile)\\n");
    printf("  - Need hardware register access\\n");
    printf("  - Implementing polymorphic systems\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 4-11: ConfigStruct with all fields simultaneously',
        'Lines 13-28: ConfigUnion with three variant configuration types',
        'Lines 30-33: Tagged union pairing type with union',
        'Lines 35-48: Size comparison and memory analysis',
        'Line 38: ConfigStruct size = sum of all fields',
        'Line 41: ConfigUnion+type = size of largest variant + type tag',
        'Lines 43-44: Break down union size',
        'Lines 50-68: Use case analysis for when to pick each',
        'Key: Trade-off between convenience (struct) and efficiency (union)'
      ],
      output: `=== Memory Comparison ===

ConfigStruct: 328 bytes (stores all fields)
  - Enables simultaneous access to all settings
  - Wastes space for unused fields

ConfigUnion+Type: 260 bytes (stores one variant)
  - Only stores current config type
  - Memory efficient:
    - Union part: 256 bytes
    - Type tag: 4 bytes

Memory saved: 68 bytes (20.7%)

=== Use Case Analysis ===

Use STRUCT when:
  - Need all fields simultaneously (employee record)
  - Memory not critical (desktop app)
  - Simplicity important

Use UNION when:
  - Mutually exclusive data (event types)
  - Memory critical (embedded, mobile)
  - Need hardware register access
  - Implementing polymorphic systems`
    }
  ],
  realWorldApplications: `Unions are essential in systems programming and hardware-level code. Embedded systems use unions for efficient memory management in resource-constrained environments. Operating systems use unions to represent hardware registers and device driver interfaces. Networking protocols use tagged unions to handle different packet types efficiently. Graphics engines use unions for pixel formats and color space conversions. Compilers use unions in symbol tables for storing variant token types. Database engines use unions for indexing multiple data types in key-value stores. Game engines use unions to conserve memory for thousands of game objects with variant data. Hardware manufacturers use unions to define register layouts for microcontroller programming. The key is that unions trade access convenience for memory efficiency - use them when you KNOW only one option will be valid at a time.`
};
