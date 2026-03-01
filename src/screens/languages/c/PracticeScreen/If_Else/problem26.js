// Problem 26: Triangle type (equilateral / isosceles / scalene)

export const ifElseProblem26 = {
  id: 'triangle_type',
  title: 'Problem 26: Triangle Type (Equilateral / Isosceles / Scalene)',
  description: 'Classify a triangle based on the equality of its sides',
  
  cProgram: `#include <stdio.h>

int main() {
    float side1, side2, side3;
    
    printf("Enter side 1: ");
    scanf("%f", &side1);
    
    printf("Enter side 2: ");
    scanf("%f", &side2);
    
    printf("Enter side 3: ");
    scanf("%f", &side3);
    
    if (side1 == side2 && side2 == side3) {
        printf("Triangle is EQUILATERAL\\n");
    }
    else if (side1 == side2 || side2 == side3 || side1 == side3) {
        printf("Triangle is ISOSCELES\\n");
    }
    else {
        printf("Triangle is SCALENE\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare three float variables for sides',
    'Step 3: Input all three sides from user',
    'Step 4: Check if all three sides are equal',
    'Step 5: If yes, triangle is EQUILATERAL',
    'Step 6: Else check if any two sides are equal',
    'Step 7: If yes, triangle is ISOSCELES',
    'Step 8: Else triangle is SCALENE',
    'Step 9: Print triangle type'
  ],

  dryRun: [
    {
      input: 'side1=5, side2=5, side3=5',
      execution: [
        'Check: 5==5 && 5==5?',
        'Result: TRUE',
        'Print: "Triangle is EQUILATERAL"'
      ],
      output: 'Triangle is EQUILATERAL'
    },
    {
      input: 'side1=5, side2=5, side3=8',
      execution: [
        'Check: All equal? FALSE',
        'Check: 5==5 || 5==8 || 5==8?',
        'Result: TRUE',
        'Print: "Triangle is ISOSCELES"'
      ],
      output: 'Triangle is ISOSCELES'
    }
  ],

  output: `Enter side 1: 5
Enter side 2: 5
Enter side 3: 5
Triangle is EQUILATERAL

Enter side 1: 5
Enter side 2: 5
Enter side 3: 8
Triangle is ISOSCELES`
};
