// Chapter 4: Pattern Programs - Number Patterns, Star Patterns, Character Patterns, Advanced Patterns

export const advancedChapter4 = {
  id: 'pattern_programs',
  title: 'Chapter 4: Pattern Programs - Comprehensive Pattern Generation with Loops and Logic',
  info: `Pattern programs teach nested loops, mathematical thinking, and algorithmic visualization. They seem simple but teach deep concepts.

WHY PATTERNS MATTER:

Visual Learning: Seeing patterns output helps understand algorithm flow
Nested Loops: Patterns naturally require multiple loop levels
Logic Building: Converting requirements to code (e.g., "triangle" → loop logic)
Performance Thinking: Some patterns have smart optimizations
Interview Preparation: Common coding interview question

PATTERN TYPES:

1. NUMBER PATTERNS - Mathematical sequences
   5
   5 4
   5 4 3
   5 4 3 2
   5 4 3 2 1

2. STAR PATTERNS - Visual geometry
   *
   * *
   * * *
   * * * *
   * * * * *

3. PYRAMID PATTERNS - Centered alignment
       *
      * *
     * * *
    * * * *
   * * * * *

4. CHARACTER PATTERNS - Alphabetic sequences
   A
   AB
   ABC
   ABCD

5. DIAMOND PATTERNS - Complex geometries
      *
     * *
    * * *
   * * * *
    * * *
     * *
      *

6. HOLLOW PATTERNS - Borders only
   * * * * *
   *       *
   *       *
   *       *
   * * * * *

CORE PATTERNS TEACH:
- Single loop: straightforward iteration
- Double loop: nested iteration (outer controls rows, inner controls columns)
- Triple loop: complex nesting (patterns with sub-patterns)
- Conditions: if/else determines what character to print
- String manipulation: building strings dynamically
- Spacing: proper alignment and padding

OPTIMIZATION:
Smart patterns use single loop or math instead of nested loops
Example: Right triangle that uses formula: space = n-i, stars = i

KEY INSIGHT:
Every pattern is: (row calculation) → (column iteration) → (decide what to print)`,

  useCases: [
    { case: 'Algorithm Visualization', example: 'Understand how loops work by seeing output' },
    { case: 'Interview Practice', example: 'Common coding interview question across all companies' },
    { case: 'Loop Mastery', example: 'Master nested loops, conditions, and string building' },
    { case: 'Graphics Generation', example: 'Console ASCII art, simple pixel-based graphics' },
    { case: 'Game Development', example: 'Game boards, level layouts, map generation patterns' },
    { case: 'Data Visualization', example: 'Text-based charts, histograms, progress bars' }
  ],

  features: [
    { feature: 'Number Patterns', example: 'Ascending/descending numbers in triangular form' },
    { feature: 'Star Patterns', example: 'Asterisks arranged in geometric shapes' },
    { feature: 'Pyramid Patterns', example: 'Centered patterns with proper spacing' },
    { feature: 'Character Patterns', example: 'Alphabetic sequences (A, AB, ABC...)' },
    { feature: 'Diamond Patterns', example: 'Complex shapes combining triangles' },
    { feature: 'Hollow Patterns', example: 'Outlined shapes with empty interior' }
  ],

  tricks: [
    {
      trick: 'Pattern structure: outer loop for rows, inner loop for columns',
      description: 'Universal pattern formula',
      example: `// UNIVERSAL PATTERN FORMULA
// n = number of rows
// For each row i from 1 to n:
//   Print leading spaces (if centered/right-aligned)
//   For each column j:
//     Decide what to print (number, star, letter, space)
//   Print newline

// Example 1: Simple right triangle
n = 5
for i = 1 to n:
    for j = 1 to i:
        print "*"
    print newline

// Output:
// *
// * *
// * * *
// * * * *
// * * * * *

// Example 2: Inverted right triangle
n = 5
for i = 1 to n:
    for j = 1 to (n - i + 1):
        print "*"
    print newline

// Output:
// * * * * *
// * * * *
// * * *
// * *
// *

// Example 3: Centered triangle (pyramid)
n = 5
for i = 1 to n:
    for j = 1 to (n - i):
        print " "  // leading spaces
    for j = 1 to i:
        print "*"
    print newline

// The key: always outer loop = rows, inner loop = columns`
    },

    {
      trick: 'For centered patterns: spaces = (n - i) on both sides',
      description: 'Centering formula for pyramid-like patterns',
      example: `// Centered pyramid formula
n = 5
for i = 1 to n:
    // Leading spaces
    for j = 1 to (n - i):
        print " "
    
    // Stars (or whatever character)
    for j = 1 to (2*i - 1):
        print "*"
    
    // Trailing spaces (optional for display)
    for j = 1 to (n - i):
        print " "
    
    print newline

// Result for n=5:
//     *        (4 spaces, 1 star)
//    * * *     (3 spaces, 3 stars)
//   * * * * *  (2 spaces, 5 stars)
//  * * * * * * * (1 space, 7 stars)
// * * * * * * * * * (0 spaces, 9 stars)

// Pattern in spaces and stars:
// Row i: (n-i) spaces, then (2i-1) characters
// This ensures perfect centering`
    },

    {
      trick: 'Use modulo/ternary for complex decision logic',
      description: 'Decide what to print using conditions',
      example: `// Checkerboard pattern using (i+j) % 2
n = 5
for i = 1 to n:
    for j = 1 to n:
        if (i + j) % 2 == 0:
            print "*"
        else:
            print " "
    print newline

// Output (checkerboard):
// * * * * *
//  * * * * 
// * * * * *
//  * * * * 
// * * * * *

// Diamond hollow pattern using distance formula
n = 5
for i = -n to n:
    for j = -n to n:
        distance = abs(i) + abs(j)
        if distance == n:
            print "*"
        else if distance < n:
            print " "
        else:
            print " "
    print newline

// Key insight: Use math/logic to decide print character
// Not always just loops - sometimes formula-based`
    },

    {
      trick: 'Build strings in memory, then print (faster than char-by-char)',
      description: 'Batch printing is more efficient',
      example: `// Slow approach (char-by-char print)
for i = 1 to n:
    for j = 1 to i:
        printf("*");  // 1 print call per char
    printf("\\n");

// Fast approach (build string, then print)
for i = 1 to n:
    string line = "";
    for j = 1 to i:
        line += "*";  // String concatenation in memory
    printf("%s\\n", line);  // 1 print call per line

// Even faster (pre-allocate string)
for i = 1 to n:
    char line[256];
    int pos = 0;
    for j = 1 to i:
        line[pos++] = '*';
    line[pos] = '\\0';
    printf("%s\\n", line);

// In C: direct printf is usually fine
// But understanding accumulation helps optimize other code`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Number Patterns - Rows with Numbers',
      code: `#include <stdio.h>

void number_pattern_increasing(int n) {
    printf("Number Pattern - Increasing:\\n");
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d ", j);
        }
        printf("\\n");
    }
}

void number_pattern_decreasing(int n) {
    printf("\\nNumber Pattern - Decreasing:\\n");
    for (int i = 1; i <= n; i++) {
        for (int j = i; j >= 1; j--) {
            printf("%d ", j);
        }
        printf("\\n");
    }
}

void number_pattern_same_row(int n) {
    printf("\\nNumber Pattern - Same Row Number:\\n");
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d ", i);
        }
        printf("\\n");
    }
}

int main() {
    printf("=== Number Patterns ===\\n\\n");
    int n = 5;
    
    number_pattern_increasing(n);
    number_pattern_decreasing(n);
    number_pattern_same_row(n);
    
    return 0;
}`,
      explanation: [
        'Outer loop controls rows (1 to n)',
        'Inner loop prints numbers 1 to row number',
        'Different variations: increasing, decreasing, same',
        'Good for understanding double loops',
        'Easy to extend: different number sequences'
      ],
      output: `=== Number Patterns ===

Number Pattern - Increasing:
1 
1 2 
1 2 3 
1 2 3 4 
1 2 3 4 5 

Number Pattern - Decreasing:
1 
2 1 
3 2 1 
4 3 2 1 
5 4 3 2 1 

Number Pattern - Same Row Number:
1 
2 2 
3 3 3 
4 4 4 4 
5 5 5 5 5`
    },

    {
      example: 'Example 2: Star Patterns - Right Triangle and Variations',
      code: `#include <stdio.h>

void right_triangle(int n) {
    printf("Right Triangle:\\n");
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("* ");
        }
        printf("\\n");
    }
}

void inverted_triangle(int n) {
    printf("\\nInverted Triangle:\\n");
    for (int i = n; i >= 1; i--) {
        for (int j = 1; j <= i; j++) {
            printf("* ");
        }
        printf("\\n");
    }
}

void left_aligned_right_triangle(int n) {
    printf("\\nLeft Triangle (inverted positions):\\n");
    for (int i = 1; i <= n; i++) {
        // Leading spaces
        for (int j = 1; j <= (n - i); j++) {
            printf("  ");
        }
        // Stars
        for (int j = 1; j <= i; j++) {
            printf("* ");
        }
        printf("\\n");
    }
}

int main() {
    printf("=== Star Patterns ===\\n\\n");
    int n = 5;
    
    right_triangle(n);
    inverted_triangle(n);
    left_aligned_right_triangle(n);
    
    return 0;
}`,
      explanation: [
        'Right triangle: i stars in row i',
        'Inverted: n-i+1 stars in row i',
        'Left-aligned: combine spacing and stars',
        'Key: loop iteration count changes per row',
        'Foundation for all pattern-based code'
      ],
      output: `=== Star Patterns ===

Right Triangle:
* 
* * 
* * * 
* * * * 
* * * * * 

Inverted Triangle:
* * * * * 
* * * * 
* * * 
* * 
* 

Left Triangle (inverted positions):
        * 
      * * 
    * * * 
  * * * * 
* * * * *`
    },

    {
      example: 'Example 3: Pyramid Pattern - Centered Triangle',
      code: `#include <stdio.h>

void pyramid(int n) {
    printf("Pyramid Pattern:\\n");
    for (int i = 1; i <= n; i++) {
        // Leading spaces
        for (int j = 1; j <= (n - i); j++) {
            printf(" ");
        }
        // Stars
        for (int j = 1; j <= (2 * i - 1); j++) {
            printf("*");
        }
        printf("\\n");
    }
}

void diamond(int n) {
    printf("\\nDiamond Pattern:\\n");
    // Upper half
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= (n - i); j++) {
            printf(" ");
        }
        for (int j = 1; j <= (2 * i - 1); j++) {
            printf("*");
        }
        printf("\\n");
    }
    // Lower half
    for (int i = n - 1; i >= 1; i--) {
        for (int j = 1; j <= (n - i); j++) {
            printf(" ");
        }
        for (int j = 1; j <= (2 * i - 1); j++) {
            printf("*");
        }
        printf("\\n");
    }
}

int main() {
    printf("=== Pyramid and Diamond Patterns ===\\n\\n");
    int n = 5;
    
    pyramid(n);
    diamond(n);
    
    return 0;
}`,
      explanation: [
        'Pyramid: centered triangle using spaces',
        'Formula: (n-i) spaces, then (2i-1) stars',
        'Diamond: upper half then lower half mirrored',
        'Spacing is critical for centering',
        'Shows advanced use of nested loops'
      ],
      output: `=== Pyramid and Diamond Patterns ===

Pyramid Pattern:
    *
   ***
  *****
 *******
*********

Diamond Pattern:
    *
   ***
  *****
 *******
*********
 *******
  *****
   ***
    *`
    },

    {
      example: 'Example 4: Character Patterns - Alphabetic Sequences',
      code: `#include <stdio.h>

void alphabet_pattern_increasing(int n) {
    printf("Alphabet - Increasing:\\n");
    for (int i = 0; i < n; i++) {
        for (int j = 0; j <= i; j++) {
            printf("%c ", 'A' + j);
        }
        printf("\\n");
    }
}

void alphabet_pattern_row_char(int n) {
    printf("\\nAlphabet - Same Char Per Row:\\n");
    for (int i = 0; i < n; i++) {
        for (int j = 0; j <= i; j++) {
            printf("%c ", 'A' + i);
        }
        printf("\\n");
    }
}

void alphabet_pattern_pyramid(int n) {
    printf("\\nAlphabet Pyramid:\\n");
    for (int i = 0; i < n; i++) {
        // Spaces
        for (int j = 0; j < (n - i - 1); j++) {
            printf(" ");
        }
        // Increasing chars
        for (int j = 0; j <= i; j++) {
            printf("%c", 'A' + j);
        }
        // Decreasing chars
        for (int j = i - 1; j >= 0; j--) {
            printf("%c", 'A' + j);
        }
        printf("\\n");
    }
}

int main() {
    printf("=== Alphabet Patterns ===\\n\\n");
    int n = 5;
    
    alphabet_pattern_increasing(n);
    alphabet_pattern_row_char(n);
    alphabet_pattern_pyramid(n);
    
    return 0;
}`,
      explanation: [
        'Letters can be used instead of numbers or stars',
        'Use \'A\' + offset for letter calculation',
        'Increasing: j from 0 to i gives A,B,C...',
        'Same char: use i instead of j for character',
        'Pyramid with increasing then decreasing letters'
      ],
      output: `=== Alphabet Patterns ===

Alphabet - Increasing:
A 
A B 
A B C 
A B C D 
A B C D E 

Alphabet - Same Char Per Row:
A 
B B 
C C C 
D D D D 
E E E E E 

Alphabet Pyramid:
    A    
   ABA   
  ABCBA  
 ABCDCBA 
ABCDEDCBA`
    },

    {
      example: 'Example 5: Hollow Square - Border Pattern',
      code: `#include <stdio.h>

void hollow_square(int n) {
    printf("Hollow Square (%d x %d):\\n", n, n);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            // Border: first row, last row, first col, last col
            if (i == 1 || i == n || j == 1 || j == n) {
                printf("* ");
            } else {
                printf("  ");
            }
        }
        printf("\\n");
    }
}

void hollow_rectangle(int rows, int cols) {
    printf("\\nHollow Rectangle (%d x %d):\\n", rows, cols);
    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= cols; j++) {
            if (i == 1 || i == rows || j == 1 || j == cols) {
                printf("* ");
            } else {
                printf("  ");
            }
        }
        printf("\\n");
    }
}

void hollow_diamond(int n) {
    printf("\\nHollow Diamond:\\n");
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= (n - i); j++) printf(" ");
        for (int j = 1; j <= (2 * i - 1); j++) {
            if (j == 1 || j == (2 * i - 1)) printf("*");
            else printf(" ");
        }
        printf("\\n");
    }
    for (int i = n - 1; i >= 1; i--) {
        for (int j = 1; j <= (n - i); j++) printf(" ");
        for (int j = 1; j <= (2 * i - 1); j++) {
            if (j == 1 || j == (2 * i - 1)) printf("*");
            else printf(" ");
        }
        printf("\\n");
    }
}

int main() {
    printf("=== Hollow Patterns ===\\n\\n");
    
    hollow_square(5);
    hollow_rectangle(4, 7);
    hollow_diamond(5);
    
    return 0;
}`,
      explanation: [
        'Print border character only on edges',
        'Use conditions: first/last row or column',
        'Empty space in interior',
        'Works for squares, rectangles, diamonds',
        'Key concept: border detection logic'
      ],
      output: `=== Hollow Patterns ===

Hollow Square (5 x 5):
* * * * * 
*       * 
*       * 
*       * 
* * * * * 

Hollow Rectangle (4 x 7):
* * * * * * * 
*           * 
*           * 
* * * * * * * 

Hollow Diamond:
      *
     * *
    *   *
   *     *
  *       *
   *     *
    *   *
     * *
      *`
    },

    {
      example: 'Example 6: Complex Pattern - Pascal\'s Triangle Numbers',
      code: `#include <stdio.h>
#include <math.h>

// Calculate binomial coefficient C(n,k)
int binomial(int n, int k) {
    if (k == 0 || k == n) return 1;
    
    int result = 1;
    for (int i = 0; i < k; i++) {
        result = result * (n - i) / (i + 1);
    }
    return result;
}

void pascals_triangle(int n) {
    printf("Pascal's Triangle:\\n");
    for (int i = 0; i < n; i++) {
        // Leading spaces
        for (int j = 0; j < (n - i - 1); j++) {
            printf("  ");
        }
        // Numbers
        for (int j = 0; j <= i; j++) {
            printf("%4d ", binomial(i, j));
        }
        printf("\\n");
    }
}

int main() {
    printf("=== Complex Patterns ===\\n\\n");
    
    pascals_triangle(8);
    
    printf("\\nEach number = sum of two above it\\n");
    printf("Shows combinatorics relationships\\n");
    
    return 0;
}`,
      explanation: [
        'Pascal\'s triangle uses mathematical formula',
        'Each element = C(n,k) = binomial coefficient',
        'Shows nested loops + mathematical computation',
        'More complex than simple star patterns',
        'Demonstrates algorithm sophistication'
      ],
      output: `=== Complex Patterns ===

Pascal's Triangle:
                 1 
               1    1 
             1    2    1 
           1    3    3    1 
         1    4    6    4    1 
       1    5   10   10    5    1 
     1    6   15   20   15    6    1 
   1    7   21   35   35   21    7    1 

Each number = sum of two above it
Shows combinatorics relationships`
    },

    {
      example: 'Example 7: Optimization - Using Math Instead of Loops',
      code: `#include <stdio.h>

void pattern_loop_based(int n) {
    printf("Loop-Based Right Triangle:\\n");
    // Traditional approach: stars = i for row i
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("*");
        }
        printf("\\n");
    }
}

void pattern_math_optimized(int n) {
    printf("\\nMath-Optimized Right Triangle:\\n");
    // Using string operations instead of loop
    char line[100] = "";
    for (int i = 1; i <= n; i++) {
        line[i-1] = '*';
        printf("%.*s\\n", i, line);  // Print first i characters
    }
}

void pattern_sprintf_optimized(int n) {
    printf("\\nUsing sprintf (Even Faster):\\n");
    char stars[100] = "";
    for (int i = 0; i < n; i++) stars[i] = '*';
    stars[n] = '\\0';
    
    for (int i = 1; i <= n; i++) {
        printf("%.*s\\n", i, stars);  // Print first i of pre-made string
    }
}

int main() {
    printf("=== Pattern Optimization ===\\n\\n");
    int n = 5;
    
    pattern_loop_based(n);
    pattern_math_optimized(n);
    pattern_sprintf_optimized(n);
    
    printf("\\nOptimization lesson:\\n");
    printf("- Traditional: nested loops, simple logic\\n");
    printf("- Optimized: pre-compute, use math/strings\\n");
    printf("- Trade-off: simplicity vs performance\\n");
    
    return 0;
}`,
      explanation: [
        'Traditional approach: nested loops for each char',
        'Optimized: pre-build string, use printf formatting',
        'Shows performance optimization concept',
        'Real code balances readability and speed',
        'printf %.*s prints first N characters'
      ],
      output: `=== Pattern Optimization ===

Loop-Based Right Triangle:
*
**
***
****
*****

Math-Optimized Right Triangle:
*
**
***
****
*****

Using sprintf (Even Faster):
*
**
***
****
*****

Optimization lesson:
- Traditional: nested loops, simple logic
- Optimized: pre-compute, use math/strings
- Trade-off: simplicity vs performance`
    },

    {
      example: 'Example 8: Advanced Pattern - Spiral Number Matrix',
      code: `#include <stdio.h>

void spiral_pattern(int n) {
    printf("Spiral Pattern (Clockwise):\\n");
    int matrix[10][10];
    int num = 1;
    int top = 0, bottom = n - 1, left = 0, right = n - 1;
    
    while (top <= bottom && left <= right) {
        // Fill top row left to right
        for (int j = left; j <= right; j++) {
            matrix[top][j] = num++;
        }
        top++;
        
        // Fill right column top to bottom
        for (int i = top; i <= bottom; i++) {
            matrix[i][right] = num++;
        }
        right--;
        
        // Fill bottom row right to left
        if (top <= bottom) {
            for (int j = right; j >= left; j--) {
                matrix[bottom][j] = num++;
            }
            bottom--;
        }
        
        // Fill left column bottom to top
        if (left <= right) {
            for (int i = bottom; i >= top; i--) {
                matrix[i][left] = num++;
            }
            left++;
        }
    }
    
    // Print matrix
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            printf("%3d ", matrix[i][j]);
        }
        printf("\\n");
    }
}

int main() {
    printf("=== Advanced Spiral Pattern ===\\n\\n");
    spiral_pattern(5);
    
    printf("\\nAlgorithm:\\n");
    printf("1. Fill top row left-to-right\\n");
    printf("2. Fill right column top-to-bottom\\n");
    printf("3. Fill bottom row right-to-left\\n");
    printf("4. Fill left column bottom-to-top\\n");
    printf("5. Repeat with smaller boundary\\n");
    
    return 0;
}`,
      explanation: [
        'Most advanced pattern: spiral requires algorithm thinking',
        'Maintain boundaries: top, bottom, left, right',
        'Fill in order: top row, right col, bottom row, left col',
        'Shrink boundaries after each pass',
        'Teaches 2D array manipulation and algorithm design'
      ],
      output: `=== Advanced Spiral Pattern ===

  1   2   3   4   5 
 16  17  18  19   6 
 15  24  25  20   7 
 14  23  22  21   8 
 13  12  11  10   9 

Algorithm:
1. Fill top row left-to-right
2. Fill right column top-to-bottom
3. Fill bottom row right-to-left
4. Fill left column bottom-to-top
5. Repeat with smaller boundary`
    }
  ],

  realWorldApplications: `Pattern programs seem like toys, but teach critical thinking. Game map generation uses spiral patterns to place rooms. Text-based UIs render borders and boxes using hollow patterns. ASCII art and terminal graphics rely on these techniques. More importantly, the nested loop logic appears everywhere: image processing (2D pixel grids), matrix operations (machine learning), game boards, spreadsheet rendering. The spacing and positioning calculations teach important lessons about coordinate systems. Even modern graphics programming has echoes of pattern logic - just applied to 3D coordinates instead of 2D console positions. Understanding how to transform a visual requirement into loop logic is fundamental - interview questions use patterns specifically because they test this ability. The optimization techniques (pre-computing strings, using math instead of loops) appear in real performance optimization work where every nanosecond helps.`
};
