// Problem 25: Triangle validity (sum of two sides > third)

export const ifElseProblem25 = {
  id: 'triangle_validity',
  title: 'Problem 25: Triangle Validity (Sum of Two Sides > Third)',
  description: 'Check if three given sides can form a valid triangle',
  
  cProgram: `#include <stdio.h>

int main() {
    float side1, side2, side3;
    
    printf("Enter side 1: ");
    scanf("%f", &side1);
    
    printf("Enter side 2: ");
    scanf("%f", &side2);
    
    printf("Enter side 3: ");
    scanf("%f", &side3);
    
    if ((side1 + side2 > side3) && (side2 + side3 > side1) && (side1 + side3 > side2)) {
        printf("Triangle is VALID\\n");
    }
    else {
        printf("Triangle is INVALID\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare three float variables for sides: side1, side2, side3',
    'Step 3: Input all three sides from user',
    'Step 4: Apply triangle inequality theorem:',
    '   - side1 + side2 > side3',
    '   - side2 + side3 > side1',
    '   - side1 + side3 > side2',
    'Step 5: If all three conditions are true, triangle is VALID',
    'Step 6: Else triangle is INVALID',
    'Step 7: Print result'
  ],

  dryRun: [
    {
      input: 'side1=3, side2=4, side3=5',
      execution: [
        'Check: (3+4>5) && (4+5>3) && (3+5>4)?',
        '(7>5) && (9>3) && (8>4)?',
        'TRUE && TRUE && TRUE = TRUE',
        'Print: "Triangle is VALID"'
      ],
      output: 'Triangle is VALID'
    },
    {
      input: 'side1=1, side2=2, side3=10',
      execution: [
        'Check: (1+2>10) && (2+10>1) && (1+10>2)?',
        '(3>10) && ... = FALSE',
        'Print: "Triangle is INVALID"'
      ],
      output: 'Triangle is INVALID'
    }
  ],

  output: `Enter side 1: 3
Enter side 2: 4
Enter side 3: 5
Triangle is VALID

Enter side 1: 1
Enter side 2: 2
Enter side 3: 10
Triangle is INVALID`
};
