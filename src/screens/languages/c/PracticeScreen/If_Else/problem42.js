// Problem 42: Find roots + print nature + print larger root (quadratic complete handling)

export const ifElseProblem42 = {
  id: 'quadratic_complete',
  title: 'Problem 42: Find Roots + Print Nature + Print Larger Root (Complete)',
  description: 'Complete quadratic equation solver with all details and larger root',
  
  cProgram: `#include <stdio.h>
#include <math.h>

int main() {
    float a, b, c, discriminant, root1, root2, larger_root;
    
    printf("Enter coefficient a: ");
    scanf("%f", &a);
    
    printf("Enter coefficient b: ");
    scanf("%f", &b);
    
    printf("Enter coefficient c: ");
    scanf("%f", &c);
    
    discriminant = (b * b) - (4 * a * c);
    
    printf("\\nQuadratic Equation: %.2fx^2 + %.2fx + %.2f = 0\\n", a, b, c);
    printf("Discriminant (D): %.2f\\n", discriminant);
    
    if (discriminant > 0) {
        root1 = (-b + sqrt(discriminant)) / (2 * a);
        root2 = (-b - sqrt(discriminant)) / (2 * a);
        
        printf("Nature: REAL and DISTINCT\\n");
        printf("Root 1: %.2f\\n", root1);
        printf("Root 2: %.2f\\n", root2);
        
        if (root1 > root2) {
            larger_root = root1;
        }
        else {
            larger_root = root2;
        }
        printf("Larger Root: %.2f\\n", larger_root);
    }
    else if (discriminant == 0) {
        root1 = -b / (2 * a);
        printf("Nature: REAL and EQUAL\\n");
        printf("Root: %.2f\\n", root1);
    }
    else {
        printf("Nature: IMAGINARY (Complex)\\n");
        printf("No real roots exist\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h and math.h headers',
    'Step 2: Declare variables for coefficients and roots',
    'Step 3: Input coefficients a, b, c',
    'Step 4: Calculate discriminant D = b² - 4ac',
    'Step 5: If D > 0: Complex logic for two distinct roots',
    'Step 6:   - Calculate root1 and root2 using quadratic formula',
    '   - Compare roots to find larger one',
    '   - Print all details including larger root',
    'Step 7: If D = 0: Calculate single root',
    'Step 8: If D < 0: Print imaginary roots message',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'a=1, b=-5, c=6',
      execution: [
        'D = 25 - 24 = 1 (> 0)',
        'root1 = (5 + 1) / 2 = 3',
        'root2 = (5 - 1) / 2 = 2',
        'larger_root = 3'
      ],
      output: 'Nature: REAL and DISTINCT\nRoot 1: 3.00\nRoot 2: 2.00\nLarger Root: 3.00'
    }
  ],

  output: `Enter coefficient a: 1
Enter coefficient b: -5
Enter coefficient c: 6

Quadratic Equation: 1.00x^2 + -5.00x + 6.00 = 0
Discriminant (D): 1.00
Nature: REAL and DISTINCT
Root 1: 3.00
Root 2: 2.00
Larger Root: 3.00`
};
