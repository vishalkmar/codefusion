// Problem 27: Triangle by angles (acute / right / obtuse)

export const ifElseProblem27 = {
  id: 'triangle_angles',
  title: 'Problem 27: Triangle By Angles (Acute / Right / Obtuse)',
  description: 'Classify a triangle based on its angles using Pythagorean theorem',
  
  cProgram: `#include <stdio.h>

int main() {
    float a, b, c, a_sq, b_sq, c_sq;
    
    printf("Enter side a: ");
    scanf("%f", &a);
    
    printf("Enter side b: ");
    scanf("%f", &b);
    
    printf("Enter side c: ");
    scanf("%f", &c);
    
    a_sq = a * a;
    b_sq = b * b;
    c_sq = c * c;
    
    if (a_sq + b_sq == c_sq) {
        printf("Triangle is RIGHT ANGLED\\n");
    }
    else if (a_sq + b_sq > c_sq) {
        printf("Triangle is ACUTE ANGLED\\n");
    }
    else {
        printf("Triangle is OBTUSE ANGLED\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare float variables for sides and their squares',
    'Step 3: Input three sides from user',
    'Step 4: Calculate squares of all sides: a², b², c²',
    'Step 5: Check if a² + b² == c² (Right angled)',
    'Step 6: Check if a² + b² > c² (Acute angled)',
    'Step 7: Else, a² + b² < c² (Obtuse angled)',
    'Step 8: Print angle type'
  ],

  dryRun: [
    {
      input: 'a=3, b=4, c=5',
      execution: [
        'a² = 9, b² = 16, c² = 25',
        'Check: 9 + 16 == 25?',
        'Result: TRUE',
        'Print: "Triangle is RIGHT ANGLED"'
      ],
      output: 'Triangle is RIGHT ANGLED'
    }
  ],

  output: `Enter side a: 3
Enter side b: 4
Enter side c: 5
Triangle is RIGHT ANGLED`
};
