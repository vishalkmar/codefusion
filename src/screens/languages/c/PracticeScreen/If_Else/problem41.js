// Problem 41: Calculator using if-else (+, -, *, /) with divide-by-zero handling

export const ifElseProblem41 = {
  id: 'calculator_basic',
  title: 'Problem 41: Calculator Using If-Else (+, -, *, /) With Divide-by-Zero Handling',
  description: 'Implement a basic calculator with all operations and error handling',
  
  cProgram: `#include <stdio.h>

int main() {
    float num1, num2, result;
    char operator;
    
    printf("Enter first number: ");
    scanf("%f", &num1);
    
    printf("Enter operator (+, -, *, /): ");
    scanf(" %c", &operator);
    
    printf("Enter second number: ");
    scanf("%f", &num2);
    
    if (operator == '+') {
        result = num1 + num2;
        printf("%.2f + %.2f = %.2f\\n", num1, num2, result);
    }
    else if (operator == '-') {
        result = num1 - num2;
        printf("%.2f - %.2f = %.2f\\n", num1, num2, result);
    }
    else if (operator == '*') {
        result = num1 * num2;
        printf("%.2f * %.2f = %.2f\\n", num1, num2, result);
    }
    else if (operator == '/') {
        if (num2 != 0) {
            result = num1 / num2;
            printf("%.2f / %.2f = %.2f\\n", num1, num2, result);
        }
        else {
            printf("ERROR: Division by zero!\\n");
        }
    }
    else {
        printf("Invalid operator\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: num1, num2, result (float), operator (char)',
    'Step 3: Input first number from user',
    'Step 4: Input operator from user',
    'Step 5: Input second number from user',
    'Step 6: Check operator using nested if-else:',
    '   - If +: result = num1 + num2',
    '   - If -: result = num1 - num2',
    '   - If *: result = num1 * num2',
    '   - If /: Check if num2 != 0, then divide',
    'Step 7: If division with num2 == 0, print error',
    'Step 8: Print result or error message'
  ],

  dryRun: [
    {
      input: 'num1=10, operator=+, num2=5',
      execution: [
        'Check: operator == \'+\'? TRUE',
        'result = 10 + 5 = 15',
        'Print: "10.00 + 5.00 = 15.00"'
      ],
      output: '10.00 + 5.00 = 15.00'
    }
  ],

  output: `Enter first number: 10
Enter operator (+, -, *, /): +
Enter second number: 5
10.00 + 5.00 = 15.00`
};
