// Chapter 3: 2D Arrays - Complete Comprehensive Guide
export const chapter3 = {
  id: 'array_2d',
  title: 'Chapter 3: 2D Arrays (Matrices) - Complete Guide',
  description: 'Master 2D arrays: structure, creation, traversal, operations with comprehensive examples',
  info: `2D (Two-Dimensional) Arrays, also known as matrices, are data structures that organize elements in a table format with rows and columns. A 2D array is essentially an array of arrays.

**2D Array Basics:**
A 2D array is declared as: int matrix[rows][cols];
- First index represents row (horizontal position)
- Second index represents column (vertical position)
- Elements accessed as matrix[i][j] where i = row, j = column
- Memory allocated contiguously in row-major order (most languages)
- Total elements = rows × columns

**Memory Layout Example:**
For int matrix[3][4], memory is:
Row 0: [0,0] [0,1] [0,2] [0,3]
Row 1: [1,0] [1,1] [1,2] [1,3]
Row 2: [2,0] [2,1] [2,2] [2,3]

**Key Operations on 2D Arrays:**
1. **Creation & Initialization**: Declaring and initializing matrices
2. **Input/Output**: Reading and displaying matrix elements
3. **Traversal**: Row-wise, column-wise, diagonal traversal
4. **Matrix Operations**: Addition, multiplication, transpose
5. **Searching**: Finding elements in 2D structure
6. **Special Matrices**: Identity, Upper/Lower triangular, etc.`,

  useCases: [
    { case: 'Game Board - Chess/Checkers', example: '8x8 matrix representing board positions, each cell has piece information' },
    { case: 'Pixel Matrix - Image Processing', example: 'Height×Width matrix of pixel values for image manipulation' },
    { case: 'Spreadsheet/Marks Sheet', example: 'N×M matrix storing student marks across multiple subjects' },
    { case: 'Map/Grid System', example: 'Game map represented as 2D grid for pathfinding and collision' },
    { case: 'Matrix Math - Engineering', example: 'Mathematical matrices for solving linear equations and transformations' },
    { case: 'Tic-tac-toe Board', example: '3×3 matrix for game state with X, O, and empty positions' }
  ],

  codeExamples: [
    {
      example: 'Example 1: 2D Array Declaration and Initialization',
      code: `#include <stdio.h>

int main() {
    // Method 1: 2D array with initialization
    int matrix1[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    
    // Method 2: Partial initialization
    int matrix2[3][3] = {
        {1, 2},
        {3, 4},
        {5}
    };
    
    // Method 3: Just declaration (garbage values)
    int matrix3[2][2];
    
    printf("Matrix 1 (2x3):\\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", matrix1[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\nMatrix 2 (3x3) - partial init:\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", matrix2[i][j]);
        }
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: [
        'First dimension (2): Number of rows',
        'Second dimension (3): Number of columns',
        'Nested braces organize elements by row',
        'Each row is a 1D array inside the 2D array',
        'Partial initialization: Missing elements become 0',
        'Access element: matrix[row][col]',
        'Nested loops needed: Outer for rows, inner for columns',
        'Double loop structure is essential for 2D traversal'
      ],
      output: 'Matrix 1 (2x3):\n1 2 3\n4 5 6\n\nMatrix 2 (3x3) - partial init:\n1 2 0\n3 4 0\n5 0 0'
    },

    {
      example: 'Example 2: Reading 2D Array Input from User',
      code: `#include <stdio.h>

int main() {
    int rows, cols;
    printf("Enter number of rows: ");
    scanf("%d", &rows);
    printf("Enter number of columns: ");
    scanf("%d", &cols);
    
    int matrix[10][10]; // Using fixed max size
    
    printf("\\nEnter %d x %d matrix elements:\\n", rows, cols);
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            printf("matrix[%d][%d]: ", i, j);
            scanf("%d", &matrix[i][j]);
        }
    }
    
    printf("\\nYour matrix:\\n");
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            printf("%4d ", matrix[i][j]);
        }
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Read dimensions (rows and columns) from user first',
        'Nested loop: Outer loop for rows, inner for columns',
        'matrix[i][j] accesses element at row i, column j',
        '&matrix[i][j] gets address for scanf input',
        'After input, display using similar nested loop structure',
        'Format specifier %4d right-aligns numbers with 4 character width',
        'Always validate that rows and cols are within array bounds',
        'Practice entering 2x3 and 3x3 matrices'
      ],
      output: 'Enter number of rows: 2\nEnter number of columns: 3\n\nEnter 2 x 3 matrix elements:\nmatrix[0][0]: 1\nmatrix[0][1]: 2\nmatrix[0][2]: 3\nmatrix[1][0]: 4\nmatrix[1][1]: 5\nmatrix[1][2]: 6\n\nYour matrix:\n   1    2    3\n   4    5    6'
    },

    {
      example: 'Example 3: Row-wise and Column-wise Traversal',
      code: `#include <stdio.h>

int main() {
    int matrix[3][3] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    
    printf("Original Matrix:\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", matrix[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\nRow-wise traversal:\\n");
    for (int i = 0; i < 3; i++) {
        printf("Row %d: ", i);
        for (int j = 0; j < 3; j++) {
            printf("%d ", matrix[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\nColumn-wise traversal:\\n");
    for (int j = 0; j < 3; j++) {
        printf("Column %d: ", j);
        for (int i = 0; i < 3; i++) {
            printf("%d ", matrix[i][j]);
        }
        printf("\\n");
    }
    
    printf("\\nDiagonal (top-left to bottom-right):\\n");
    for (int i = 0; i < 3; i++) {
        printf("%d ", matrix[i][i]);
    }
    printf("\\n");
    
    printf("\\nAnti-diagonal (top-right to bottom-left):\\n");
    for (int i = 0; i < 3; i++) {
        printf("%d ", matrix[i][2-i]);
    }
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Row-wise: Fix row i, vary column j (left to right, top to bottom)',
        'Column-wise: Fix column j, vary row i (top to bottom, left to right)',
        'Row-wise is natural order in memory (row-major)',
        'Diagonal: Access matrix[i][i] where i goes 0 to n-1',
        'Anti-diagonal: Access matrix[i][n-1-i]',
        'Different traversals useful for different algorithms',
        'Always verify loop conditions match matrix dimensions',
        'Practice identifying traversal patterns'
      ],
      output: 'Original Matrix:\n1 2 3\n4 5 6\n7 8 9\n\nRow-wise traversal:\nRow 0: 1 2 3\nRow 1: 4 5 6\nRow 2: 7 8 9\n\nColumn-wise traversal:\nColumn 0: 1 4 7\nColumn 1: 2 5 8\nColumn 2: 3 6 9\n\nDiagonal (top-left to bottom-right):\n1 5 9\n\nAnti-diagonal (top-right to bottom-left):\n3 5 7'
    },

    {
      example: 'Example 4: Matrix Addition',
      code: `#include <stdio.h>

int main() {
    int matrixA[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    
    int matrixB[2][3] = {
        {7, 8, 9},
        {10, 11, 12}
    };
    
    int result[2][3];
    
    printf("Matrix A:\\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) printf("%d ", matrixA[i][j]);
        printf("\\n");
    }
    
    printf("\\nMatrix B:\\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) printf("%d ", matrixB[i][j]);
        printf("\\n");
    }
    
    printf("\\nMatrix Addition Process:\\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            result[i][j] = matrixA[i][j] + matrixB[i][j];
            printf("result[%d][%d] = %d + %d = %d\\n", i, j, 
                   matrixA[i][j], matrixB[i][j], result[i][j]);
        }
    }
    
    printf("\\nResult (A + B):\\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) printf("%d ", result[i][j]);
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Matrix addition: Add corresponding elements',
        'Matrices must have same dimensions (rows and columns)',
        'result[i][j] = A[i][j] + B[i][j]',
        'Element-wise operation: Each element added separately',
        'Result matrix has same dimension as input matrices',
        'Time Complexity: O(rows × cols)',
        'Useful in image processing, graphics, scientific computing',
        'Easy to extend for subtraction and other operations'
      ],
      output: 'Matrix A:\n1 2 3\n4 5 6\n\nMatrix B:\n7 8 9\n10 11 12\n\nMatrix Addition Process:\nresult[0][0] = 1 + 7 = 8\nresult[0][1] = 2 + 8 = 10\nresult[0][2] = 3 + 9 = 12\nresult[1][0] = 4 + 10 = 14\nresult[1][1] = 5 + 11 = 16\nresult[1][2] = 6 + 12 = 18\n\nResult (A + B):\n8 10 12\n14 16 18'
    },

    {
      example: 'Example 5: Matrix Transpose',
      code: `#include <stdio.h>

int main() {
    int matrix[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    int transpose[3][2];
    
    printf("Original Matrix (2x3):\\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) printf("%d ", matrix[i][j]);
        printf("\\n");
    }
    
    printf("\\nTranspose Process:\\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            transpose[j][i] = matrix[i][j];
            printf("transpose[%d][%d] = matrix[%d][%d] = %d\\n", 
                   j, i, i, j, matrix[i][j]);
        }
    }
    
    printf("\\nTransposed Matrix (3x2):\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 2; j++) printf("%d ", transpose[i][j]);
        printf("\\n");
    }
    
    printf("\\nObservation:\\n");
    printf("Original: 2 rows × 3 columns\\n");
    printf("Transpose: 3 rows × 2 columns\\n");
    printf("Rows become columns and vice versa\\n");
    
    return 0;
}`,
      explanation: [
        'Transpose swaps rows and columns',
        'Original[i][j] becomes Transpose[j][i]',
        'Dimensions swap: m×n becomes n×m',
        'Transpose[j][i] = Original[i][j]',
        'Important operation in linear algebra',
        'Used in mathematical computations',
        'Useful for solving system of equations',
        'Watch the index swapping carefully'
      ],
      output: 'Original Matrix (2x3):\n1 2 3\n4 5 6\n\nTranspose Process:\ntranspose[0][0] = matrix[0][0] = 1\ntranspose[1][0] = matrix[0][1] = 2\ntranspose[2][0] = matrix[0][2] = 3\ntranspose[0][1] = matrix[1][0] = 4\ntranspose[1][1] = matrix[1][1] = 5\ntranspose[2][1] = matrix[1][2] = 6\n\nTransposed Matrix (3x2):\n1 4\n2 5\n3 6\n\nObservation:\nOriginal: 2 rows × 3 columns\nTranspose: 3 rows × 2 columns\nRows become columns and vice versa'
    },

    {
      example: 'Example 6: Matrix Multiplication',
      code: `#include <stdio.h>

int main() {
    int matrixA[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    
    int matrixB[3][2] = {
        {7, 8},
        {9, 10},
        {11, 12}
    };
    
    int result[2][2] = {{0}};
    
    printf("Matrix A (2x3):\\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) printf("%d ", matrixA[i][j]);
        printf("\\n");
    }
    
    printf("\\nMatrix B (3x2):\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 2; j++) printf("%d ", matrixB[i][j]);
        printf("\\n");
    }
    
    printf("\\nMultiplication Process:\\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            printf("result[%d][%d] = ", i, j);
            for (int k = 0; k < 3; k++) {
                result[i][j] += matrixA[i][k] * matrixB[k][j];
                printf("%d*%d ", matrixA[i][k], matrixB[k][j]);
                if (k < 2) printf("+ ");
            }
            printf("= %d\\n", result[i][j]);
        }
    }
    
    printf("\\nResult Matrix (2x2):\\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) printf("%d ", result[i][j]);
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Matrix multiplication: A(m×n) × B(n×p) = C(m×p)',
        'Number of columns in A must equal rows in B',
        'result[i][j] = sum of A[i][k] * B[k][j] for all k',
        'Triple nested loop: i, j for result dimensions, k for multiplication',
        'Time Complexity: O(rows_A × cols_A × cols_B)',
        'Initialize result matrix with zeros',
        'Each element is dot product of corresponding row and column',
        'Foundation of many algorithms in graphics and ML'
      ],
      output: 'Matrix A (2x3):\n1 2 3\n4 5 6\n\nMatrix B (3x2):\n7 8\n9 10\n11 12\n\nMultiplication Process:\nresult[0][0] = 1*7 + 2*9 + 3*11 = 58\nresult[0][1] = 1*8 + 2*10 + 3*12 = 64\nresult[1][0] = 4*7 + 5*9 + 6*11 = 139\nresult[1][1] = 4*8 + 5*10 + 6*12 = 154\n\nResult Matrix (2x2):\n58 64\n139 154'
    },

    {
      example: 'Example 7: Finding Element in 2D Array',
      code: `#include <stdio.h>

int main() {
    int matrix[3][4] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    int target = 7;
    
    printf("Matrix:\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) printf("%3d ", matrix[i][j]);
        printf("\\n");
    }
    
    printf("\\nSearching for element: %d\\n\\n", target);
    
    int found = 0;
    int foundRow = -1, foundCol = -1;
    
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            printf("Checking matrix[%d][%d] = %d ", i, j, matrix[i][j]);
            if (matrix[i][j] == target) {
                printf("✓ FOUND!\\n");
                found = 1;
                foundRow = i;
                foundCol = j;
                i = 3; // Break outer loop
                break;
            } else {
                printf("(no match)\\n");
            }
        }
    }
    
    if (found) {
        printf("\\nElement found at position: [%d][%d]\\n", foundRow, foundCol);
    } else {
        printf("\\nElement not found in matrix\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Nested loop to traverse all elements',
        'Compare each element with target',
        'Track found status and position (row, col)',
        'Use flags or break statements to exit loops early',
        'Time Complexity: O(rows × cols)',
        'Worst case: Element at last position or not found',
        'Best case: Element at first position',
        'Useful for feature detection in images'
      ],
      output: 'Matrix:\n  1    2    3    4\n  5    6    7    8\n  9   10   11   12\n\nSearching for element: 7\n\nChecking matrix[0][0] = 1 (no match)\nChecking matrix[0][1] = 2 (no match)\nChecking matrix[0][2] = 3 (no match)\nChecking matrix[0][3] = 4 (no match)\nChecking matrix[1][0] = 5 (no match)\nChecking matrix[1][1] = 6 (no match)\nChecking matrix[1][2] = 7 ✓ FOUND!\n\nElement found at position: [1][2]'
    },

    {
      example: 'Example 8: Finding Row and Column Sums',
      code: `#include <stdio.h>

int main() {
    int matrix[3][4] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    
    int rowSum[3] = {0};
    int colSum[4] = {0};
    
    printf("Matrix:\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) printf("%3d ", matrix[i][j]);
        printf("\\n");
    }
    
    printf("\\nCalculating row sums:\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            rowSum[i] += matrix[i][j];
        }
        printf("Row %d sum: ", i);
        for (int j = 0; j < 4; j++) printf("%d ", matrix[i][j]);
        printf("= %d\\n", rowSum[i]);
    }
    
    printf("\\nCalculating column sums:\\n");
    for (int j = 0; j < 4; j++) {
        for (int i = 0; i < 3; i++) {
            colSum[j] += matrix[i][j];
        }
        printf("Column %d sum: ", j);
        for (int i = 0; i < 3; i++) printf("%d ", matrix[i][j]);
        printf("= %d\\n", colSum[j]);
    }
    
    printf("\\nRow sums: ");
    for (int i = 0; i < 3; i++) printf("%d ", rowSum[i]);
    printf("\\n");
    
    printf("Column sums: ");
    for (int j = 0; j < 4; j++) printf("%d ", colSum[j]);
    printf("\\n");
    
    return 0;
}`,
      explanation: [
        'Row sum: Sum elements in each row',
        'Column sum: Sum elements in each column',
        'Row sums use outer loop on rows, inner on columns',
        'Column sums use outer loop on columns, inner on rows',
        'Store results in 1D arrays (rowSum and colSum)',
        'rowSum size = number of rows',
        'colSum size = number of columns',
        'Useful for matrix analysis and statistics'
      ],
      output: 'Matrix:\n  1    2    3    4\n  5    6    7    8\n  9   10   11   12\n\nCalculating row sums:\nRow 0 sum: 1 2 3 4 = 10\nRow 1 sum: 5 6 7 8 = 26\nRow 2 sum: 9 10 11 12 = 42\n\nCalculating column sums:\nColumn 0 sum: 1 5 9 = 15\nColumn 1 sum: 2 6 10 = 18\nColumn 2 sum: 3 7 11 = 21\nColumn 3 sum: 4 8 12 = 24\n\nRow sums: 10 26 42\nColumn sums: 15 18 21 24'
    },

    {
      example: 'Example 9: Identity Matrix Creation',
      code: `#include <stdio.h>

int main() {
    int identity[4][4] = {{0}};
    
    printf("Creating 4x4 Identity Matrix:\\n");
    printf("Rule: Element = 1 if row index == column index, else 0\\n\\n");
    
    for (int i = 0; i < 4; i++) {
        for (int j = 0; j < 4; j++) {
            if (i == j) {
                identity[i][j] = 1;
                printf("identity[%d][%d] = 1\\n", i, j);
            }
        }
    }
    
    printf("\\nIdentity Matrix:\\n");
    for (int i = 0; i < 4; i++) {
        for (int j = 0; j < 4; j++) printf("%d ", identity[i][j]);
        printf("\\n");
    }
    
    printf("\\nProperties of Identity Matrix:\\n");
    printf("1. Diagonal elements = 1\\n");
    printf("2. All other elements = 0\\n");
    printf("3. When multiplied with any matrix A, result = A\\n");
    printf("4. Denoted as 'I' in matrix algebra\\n");
    
    return 0;
}`,
      explanation: [
        'Identity matrix has 1s on main diagonal, 0s elsewhere',
        'Main diagonal: positions where i == j',
        'Initialize all elements to 0 first',
        'Set diagonal elements to 1',
        'Must be square matrix (n×n)',
        'Special property: A × I = A for any matrix A',
        'Used in linear algebra and matrix operations',
        'Useful in graphics transformations'
      ],
      output: 'Creating 4x4 Identity Matrix:\nRule: Element = 1 if row index == column index, else 0\n\nidentity[0][0] = 1\nidentity[1][1] = 1\nidentity[2][2] = 1\nidentity[3][3] = 1\n\nIdentity Matrix:\n1 0 0 0\n0 1 0 0\n0 0 1 0\n0 0 0 1\n\nProperties of Identity Matrix:\n1. Diagonal elements = 1\n2. All other elements = 0\n3. When multiplied with any matrix A, result = A\n4. Denoted as "I" in matrix algebra'
    },

    {
      example: 'Example 10: Rotating Matrix 90 Degrees',
      code: `#include <stdio.h>

int main() {
    int matrix[3][3] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    
    int rotated[3][3];
    
    printf("Original Matrix:\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) printf("%d ", matrix[i][j]);
        printf("\\n");
    }
    
    printf("\\nRotating 90 degrees clockwise...\\n");
    printf("Rule: rotated[j][n-1-i] = original[i][j]\\n");
    printf("n = size of matrix (3 in this case)\\n\\n");
    
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            rotated[j][2-i] = matrix[i][j];
            printf("rotated[%d][%d] = matrix[%d][%d] = %d\\n", j, 2-i, i, j, matrix[i][j]);
        }
    }
    
    printf("\\nRotated Matrix (90° clockwise):\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) printf("%d ", rotated[i][j]);
        printf("\\n");
    }
    
    printf("\\nObservation:\\n");
    printf("First row of original  (1 2 3) becomes last column of rotated\\n");
    printf("Last row of original   (7 8 9) becomes first column of rotated\\n");
    
    return 0;
}`,
      explanation: [
        'Rotation changes position and orientation',
        '90° clockwise: rotated[j][n-1-i] = original[i][j]',
        'Where (i,j) maps to (j, n-1-i)',
        'Row i becomes column (n-1-i)',
        'Used in image rotation, game development',
        't-dagger matrix operation in computer vision',
        'Can be extended to 90°, 180°, 270° rotations',
        'Important for graphics and image processing'
      ],
      output: 'Original Matrix:\n1 2 3\n4 5 6\n7 8 9\n\nRotating 90 degrees clockwise...\nRule: rotated[j][n-1-i] = original[i][j]\nn = size of matrix (3 in this case)\n\nrotated[0][2] = matrix[0][0] = 1\nrotated[1][2] = matrix[0][1] = 2\nrotated[2][2] = matrix[0][2] = 3\nrotated[0][1] = matrix[1][0] = 4\nrotated[1][1] = matrix[1][1] = 5\nrotated[2][1] = matrix[1][2] = 6\nrotated[0][0] = matrix[2][0] = 7\nrotated[1][0] = matrix[2][1] = 8\nrotated[2][0] = matrix[2][2] = 9\n\nRotated Matrix (90° clockwise):\n7 4 1\n8 5 2\n9 6 3\n\nObservation:\nFirst row of original  (1 2 3) becomes last column of rotated\nLast row of original   (7 8 9) becomes first column of rotated'
    }
  ],

  keyPoints: [
    '2D arrays are stored row-major: rows are contiguous in memory',
    'Access elements using matrix[row][col] notation',
    'Nested loops required: outer for rows, inner for columns',
    'Dimensions must match for matrix addition/subtraction',
    'Matrix multiplication requires: A_cols == B_rows',
    'Transpose swaps rows and columns: A[i][j] → A[j][i]',
    'Always track row and column indices separately',
    'Initialize arrays properly to avoid garbage values',
    'Row-wise traversal is cache-friendly in most languages'
  ]
};
