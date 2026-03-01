// Problem 28: Quadratic equation roots nature (D > 0, D = 0, D < 0)

export const ifElseProblem28 = {
  id: 'quadratic_roots_nature',
  title: 'Problem 28: Quadratic Equation Roots Nature (D > 0, D = 0, D < 0)',
  description: 'Determine the nature of roots using discriminant (D = b² - 4ac)',
  
  cProgram: `#include <stdio.h>
#include <math.h>

int main() {
    float a, b, c, discriminant, root1, root2;
    
    printf("Enter coefficient a: ");
    scanf("%f", &a);
    
    printf("Enter coefficient b: ");
    scanf("%f", &b);
    
    printf("Enter coefficient c: ");
    scanf("%f", &c);
    
    discriminant = (b * b) - (4 * a * c);
    
    if (discriminant > 0) {
        printf("Roots are REAL and DISTINCT\\n");
        root1 = (-b + sqrt(discriminant)) / (2 * a);
        root2 = (-b - sqrt(discriminant)) / (2 * a);
        printf("Root 1: %.2f\\n", root1);
        printf("Root 2: %.2f\\n", root2);
    }
    else if (discriminant == 0) {
        printf("Roots are REAL and EQUAL\\n");
        root1 = -b / (2 * a);
        printf("Root: %.2f\\n", root1);
    }
    else {
        printf("Roots are IMAGINARY\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h and math.h headers',
    'Step 2: Declare variables for coefficients (a, b, c) and roots',
    'Step 3: Input coefficients of quadratic equation',
    'Step 4: Calculate discriminant: D = b² - 4ac',
    'Step 5: If D > 0, two distinct real roots exist',
    'Step 6: If D = 0, two equal real roots exist',
    'Step 7: If D < 0, roots are imaginary (complex)',
    'Step 8: Use quadratic formula: x = (-b ± √D) / 2a',
    'Step 9: Print nature and values of roots'
  ],

  dryRun: [
    {
      input: 'a=1, b=-5, c=6',
      execution: [
        'D = (-5)² - (4*1*6)',
        'D = 25 - 24 = 1',
        'D > 0? TRUE',
        'Root1 = (5 + 1) / 2 = 3',
        'Root2 = (5 - 1) / 2 = 2'
      ],
      output: 'Roots are REAL and DISTINCT\nRoot 1: 3.00\nRoot 2: 2.00'
    }
  ],

  output: `Enter coefficient a: 1
Enter coefficient b: -5
Enter coefficient c: 6
Roots are REAL and DISTINCT
Root 1: 3.00
Root 2: 2.00`
};
