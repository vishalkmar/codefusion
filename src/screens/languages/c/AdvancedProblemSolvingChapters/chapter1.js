// Chapter 1: Bit Manipulation - Basics, Operators, Practical Applications

export const advancedChapter1 = {
  id: 'bit_manipulation',
  title: 'Chapter 1: Bit Manipulation - Operators, Techniques, and Practical Applications',
  info: `Bit manipulation works directly with binary representations of numbers. Essential for systems programming, compression, cryptography, and performance optimization.

BITWISE OPERATORS:

1. AND (&) - Both bits must be 1
   0101 & 0011 = 0001
   a & 1 = Get last bit
   a & ~1 = Clear last bit

2. OR (|) - At least one bit is 1
   0101 | 0011 = 0111
   a | 1 = Set last bit to 1
   a | other = Combine flags

3. XOR (^) - Bits must be different
   0101 ^ 0011 = 0110
   a ^ a = 0 (toggle property)
   a ^ 0 = a (identity)

4. NOT (~) - Flip all bits
   ~0101 = ...1010
   ~0 = -1 (all bits set)

5. LEFT SHIFT (<<) - Multiply by 2^n
   0101 << 1 = 1010 (5 * 2 = 10)
   0101 << 2 = 10100 (5 * 4 = 20)

6. RIGHT SHIFT (>>) - Divide by 2^n
   1010 >> 1 = 0101 (10 / 2 = 5)
   1010 >> 2 = 0010 (10 / 4 = 2)

COMMON TECHNIQUES:

Check if bit is set:
  if (num & (1 << i))  // Bit i set?

Set bit i:
  num |= (1 << i)

Clear bit i:
  num &= ~(1 << i)

Toggle bit i:
  num ^= (1 << i)

Check if power of 2:
  (num & (num - 1)) == 0

Count set bits:
  Loop and check each bit

PRACTICAL USES:
- Flag combinations (permissions, settings)
- Performance optimization (faster than arithmetic)
- Graphics and compression
- Cryptography
- Device driver bit fields
- Game development (entity flags)`,

  useCases: [
    { case: 'Permission Flags', example: 'READ=1, WRITE=2, EXECUTE=4 combined with | and checked with &' },
    { case: 'Color Representation', example: 'RGB stored as 0xRRGGBB - manipulate R,G,B separately' },
    { case: 'Bitmap Indexing', example: 'Using bits to track which items are selected (8 items per byte)' },
    { case: 'Game Entity Flags', example: 'Combine: VISIBLE|SOLID|MOVING|DAMAGED in single byte' },
    { case: 'Fast Division/Multiplication', example: 'x<<2 is faster than x*4' },
    { case: 'Data Packing', example: 'Store multiple small integers in single byte using bit fields' }
  ],

  features: [
    { feature: 'Bitwise AND (&)', example: 'Isolate bits: (0b1101 & 0b1010) = 0b1000' },
    { feature: 'Bitwise OR (|)', example: 'Combine bits: (0b1100 | 0b1010) = 0b1110' },
    { feature: 'Bitwise XOR (^)', example: 'Toggle bits: (0b1100 ^ 0b1010) = 0b0110' },
    { feature: 'Bitwise NOT (~)', example: 'Invert: ~0b1100 = ...0011' },
    { feature: 'Left Shift (<<)', example: 'Multiply: 5 << 2 = 20 (5*4)' },
    { feature: 'Right Shift (>>)', example: 'Divide: 20 >> 2 = 5 (20/4)' }
  ],

  tricks: [
    {
      trick: 'Use bit shifts for fast multiplication/division by powers of 2',
      description: 'Bit operations faster than arithmetic on most processors',
      example: `// Slower (arithmetic)
int result = x * 8;      // Multiply by 8
int half = y / 4;        // Divide by 4

// Faster (bit operations)
int result = x << 3;     // 8 = 2^3, so shift left 3
int half = y >> 2;       // 4 = 2^2, so shift right 2

// Performance note: Modern compilers often optimize auto,
// but explicit bit ops show intent + sometimes still faster in loops`
    },

    {
      trick: 'Check if number is power of 2 efficiently',
      description: 'Powers of 2 have exactly one bit set',
      example: `// A power of 2: 1000 (8)
// One less:     0111 (7)
// AND:           0000 (0)

bool is_power_of_2(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}

// Examples:
is_power_of_2(8)  → true  (1000 & 0111 = 0000)
is_power_of_2(6)  → false (0110 & 0101 = 0100)
is_power_of_2(16) → true  (10000 & 01111 = 00000)`
    },

    {
      trick: 'XOR trick: swap two numbers without temp variable',
      description: 'XOR property: a^a=0, a^0=a enables swapping',
      example: `// Traditional swap
int temp = a;
a = b;
b = temp;

// XOR swap (no temp needed)
a = a ^ b;
b = a ^ b;  // b = a^b ^ b = a
a = a ^ b;  // a = a^b ^ a = b

// Step by step: a=5 (101), b=3 (011)
// Step 1: a = 101 ^ 011 = 110 (6)
// Step 2: b = 110 ^ 011 = 101 (5)
// Step 3: a = 110 ^ 101 = 011 (3)
// Result: a=3, b=5 (swapped!)`
    },

    {
      trick: 'Count set bits (1s) in number',
      description: 'Multiple approaches with different speed/clarity tradeoffs',
      example: `// Approach 1: Check each bit (clear)
int count_bits_v1(int n) {
    int count = 0;
    while (n) {
        if (n & 1) count++;
        n >>= 1;
    }
    return count;
}

// Approach 2: Brian Kernighan trick (faster)
int count_bits_v2(int n) {
    int count = 0;
    while (n) {
        n &= n - 1;  // Removes rightmost 1 bit
        count++;
    }
    return count;
}

// Example: 1010 (10)
// V1: Check bits 0,1,0,1 = 2 ones
// V2: 1010 & 1001=1000, 1000 & 0111=0000 = 2 iterations`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Basic Bitwise Operations',
      code: `#include <stdio.h>

int main() {
    printf("=== Basic Bitwise Operations ===\\n\\n");
    
    int a = 0b1100;  // 12
    int b = 0b1010;  // 10
    
    printf("a = %d (binary: 1100)\\n", a);
    printf("b = %d (binary: 1010)\\n\\n", b);
    
    printf("Bitwise AND:  %d & %d = %d\\n", a, b, a & b);      // 8
    printf("Bitwise OR:   %d | %d = %d\\n", a, b, a | b);      // 14
    printf("Bitwise XOR:  %d ^ %d = %d\\n", a, b, a ^ b);      // 6
    printf("Bitwise NOT:  ~%d = %d\\n", a, ~a);
    
    printf("\\nShift operations:\\n");
    printf("%d << 1 = %d\\n", 5, 5 << 1);  // 10
    printf("%d << 2 = %d\\n", 5, 5 << 2);  // 20
    printf("%d >> 1 = %d\\n", 20, 20 >> 1); // 10
    printf("%d >> 2 = %d\\n", 20, 20 >> 2); // 5
    
    return 0;
}`,
      explanation: [
        'AND (&): Set bits in both numbers',
        'OR (|): Set bits in either number',
        'XOR (^): Set bits in exactly one number',
        'NOT (~): Invert all bits',
        'Left shift (<<): Multiply by 2^n',
        'Right shift (>>): Divide by 2^n'
      ],
      output: `=== Basic Bitwise Operations ===

a = 12 (binary: 1100)
b = 10 (binary: 1010)

Bitwise AND:  12 & 10 = 8
Bitwise OR:   12 | 10 = 14
Bitwise XOR:  12 ^ 10 = 6
Bitwise NOT:  ~12 = -13

Shift operations:
5 << 1 = 10
5 << 2 = 20
20 >> 1 = 10
20 >> 2 = 5`
    },

    {
      example: 'Example 2: Permission Flags with Bitwise Ops',
      code: `#include <stdio.h>

#define READ    1   // 001
#define WRITE   2   // 010
#define EXECUTE 4   // 100

void print_permissions(int perms) {
    printf("Permissions: ");
    if (perms & READ)    printf("READ ");
    if (perms & WRITE)   printf("WRITE ");
    if (perms & EXECUTE) printf("EXECUTE");
    printf("\\n");
}

int main() {
    printf("=== Permission Flags ===\\n\\n");
    
    int user_perms = 0;
    printf("Initial: ");
    print_permissions(user_perms);
    
    // Grant read and write
    user_perms |= READ;
    user_perms |= WRITE;
    printf("After granting READ|WRITE: ");
    print_permissions(user_perms);
    
    // Grant execute
    user_perms |= EXECUTE;
    printf("After granting EXECUTE: ");
    print_permissions(user_perms);
    
    // Remove write
    user_perms &= ~WRITE;
    printf("After removing WRITE: ");
    print_permissions(user_perms);
    
    // Check specific permissions
    printf("\\nHas READ? %s\\n", (user_perms & READ) ? "YES" : "NO");
    printf("Has WRITE? %s\\n", (user_perms & WRITE) ? "YES" : "NO");
    
    return 0;
}`,
      explanation: [
        '#define assigns each bit position to a name',
        'user_perms |= permission grants permission',
        'user_perms &= ~permission removes permission',
        'user_perms & permission checks if set',
        'Multiple permissions combined in single integer'
      ],
      output: `=== Permission Flags ===

Initial: 
After granting READ|WRITE: READ WRITE 
After granting EXECUTE: READ WRITE EXECUTE 
After removing WRITE: READ EXECUTE 

Has READ? YES
Has WRITE? NO`
    },

    {
      example: 'Example 3: Check and Manipulate Individual Bits',
      code: `#include <stdio.h>

void print_binary(int n) {
    for (int i = 7; i >= 0; i--) {
        printf("%d", (n >> i) & 1);
    }
    printf("\\n");
}

int main() {
    printf("=== Individual Bit Manipulation ===\\n\\n");
    
    int num = 0b01010100;  // 84
    
    printf("Original: %d = ", num);
    print_binary(num);
    
    // Check bit 2
    int bit_2 = (num >> 2) & 1;
    printf("Bit at position 2: %d\\n", bit_2);
    
    // Check bit 3
    int bit_3 = (num >> 3) & 1;
    printf("Bit at position 3: %d\\n", bit_3);
    
    // Set bit 0
    num |= (1 << 0);
    printf("\\nAfter setting bit 0: %d = ", num);
    print_binary(num);
    
    // Clear bit 4
    num &= ~(1 << 4);
    printf("After clearing bit 4: %d = ", num);
    print_binary(num);
    
    // Toggle bit 6
    num ^= (1 << 6);
    printf("After toggling bit 6: %d = ", num);
    print_binary(num);
    
    return 0;
}`,
      explanation: [
        '(n >> i) & 1 extracts bit at position i',
        'n |= (1 << i) sets bit at position i',
        'n &= ~(1 << i) clears bit at position i',
        'n ^= (1 << i) toggles bit at position i',
        'print_binary visualizes the operations'
      ],
      output: `=== Individual Bit Manipulation ===

Original: 84 = 01010100
Bit at position 2: 1
Bit at position 3: 0

After setting bit 0: 85 = 01010101
After clearing bit 4: 69 = 01000101
After toggling bit 6: 5 = 00000101`
    },

    {
      example: 'Example 4: Check Power of 2 and Count Set Bits',
      code: `#include <stdio.h>

int is_power_of_2(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}

int count_set_bits(int n) {
    int count = 0;
    while (n) {
        n &= n - 1;  // Remove rightmost 1 bit
        count++;
    }
    return count;
}

int main() {
    printf("=== Power of 2 and Bit Counting ===\\n\\n");
    
    // Check power of 2
    printf("Power of 2 check:\\n");
    for (int i = 1; i <= 16; i++) {
        if (is_power_of_2(i)) {
            printf("%d is power of 2\\n", i);
        }
    }
    
    printf("\\nSet bits count:\\n");
    int test[] = {5, 15, 31, 10};
    for (int i = 0; i < 4; i++) {
        printf("Number %d has %d set bits\\n", test[i], count_set_bits(test[i]));
    }
    
    return 0;
}`,
      explanation: [
        'n & (n-1) == 0 works if n is power of 2',
        'Powers of 2: 1,2,4,8,16,32 (single bit set)',
        'n &= (n-1) removes rightmost 1 bit',
        'Loop until all bits are removed = count of 1s',
        '5 (101) has 2 bits, 15 (1111) has 4 bits'
      ],
      output: `=== Power of 2 and Bit Counting ===

Power of 2 check:
1 is power of 2
2 is power of 2
4 is power of 2
8 is power of 2
16 is power of 2

Set bits count:
Number 5 has 2 set bits
Number 15 has 4 set bits
Number 31 has 5 set bits
Number 10 has 2 set bits`
    },

    {
      example: 'Example 5: XOR Swapping Trick',
      code: `#include <stdio.h>

int main() {
    printf("=== XOR Swap Trick ===\\n\\n");
    
    int a = 5;
    int b = 10;
    
    printf("Before swap: a = %d, b = %d\\n", a, b);
    printf("Binary: a = %08b, b = %08b\\n", a, b);
    
    // XOR swap (no temporary variable!)
    a = a ^ b;
    b = a ^ b;
    a = a ^ b;
    
    printf("\\nAfter XOR swap: a = %d, b = %d\\n", a, b);
    printf("Binary: a = %08b, b = %08b\\n", a, b);
    
    printf("\\nExplanation of XOR swap:\\n");
    printf("Step 1: a = a ^ b\\n");
    printf("Step 2: b = a ^ b = (a^b) ^ b = a\\n");
    printf("Step 3: a = a ^ b = (a^b) ^ a = b\\n");
    printf("Result: a and b are swapped!\\n");
    
    return 0;
}`,
      explanation: [
        'XOR swap uses: (a^b)^b = a and (a^b)^a = b',
        'No temporary variable needed',
        'Useful in systems with limited memory',
        'Slightly slower than temp var in practice',
        'More for algorithmic elegance'
      ],
      output: `=== XOR Swap Trick ===

Before swap: a = 5, b = 10

After XOR swap: a = 10, b = 5

Explanation of XOR swap:
Step 1: a = a ^ b
Step 2: b = a ^ b = (a^b) ^ b = a
Step 3: a = a ^ b = (a^b) ^ a = b
Result: a and b are swapped!`
    }
  ],

  realWorldApplications: `Bit manipulation is critical in systems programming and performance-critical code. Operating system kernels use bitwise operations for interrupt handling, memory paging, and process scheduling. Graphics engines use bit manipulation for color encoding (8 bits each for R,G,B) and efficient flag management. Cryptographic algorithms rely heavily on XOR and bit rotation. Database systems use bitmaps for efficient indexing. Network protocols define packet headers using bit fields. Embedded systems optimize memory usage by packing multiple flags into single bytes. Compression algorithms like Huffman coding work directly with bits. Modern CPUs have specialized instructions for bit manipulation (popcount for counting set bits). Understanding bits is essential for writing efficient systems code and understanding why low-level optimizations matter.`
};
