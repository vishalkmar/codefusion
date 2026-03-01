// LoopsIterationChapters/chapter2.js - while Loop

export const loopsChapter2 = {
  id: 'loops_chapter_2',
  title: 'while Loop',
  info: `The while loop is a fundamental iteration control structure that executes a block of code as long as a specified condition remains true. Unlike the for loop which has a predetermined iteration count, the while loop is ideal for situations where you don't know how many times the loop will execute beforehand. The while loop first evaluates the condition, and if true, executes the loop body. This process repeats until the condition becomes false. The while loop is particularly useful for event-driven programming, reading input until a sentinel value, validating user input, and processing data streams. Understanding when to use while loops instead of for loops is crucial for writing efficient and readable code. The while loop requires careful attention to loop termination to avoid infinite loops.`,
  
  useCases: [
    'Reading input until a specific termination condition (sentinel value)',
    'Processing data streams of unknown length',
    'Implementing event-driven loops that depend on external conditions',
    'User input validation with retry logic',
    'Searching and filtering operations with undefined endpoints',
    'Simulating real-time systems and state machines'
  ],

  features: [
    'Condition is evaluated before each iteration (pre-test loop)',
    'Loop body may never execute if condition is initially false',
    'Simple syntax with just condition and body',
    'Flexibility to modify loop variable anywhere in the loop body',
    'No loop counter initialization required in loop statement',
    'Suitable for event-based and streaming scenarios'
  ],

  tricks: [
    {
      title: 'Sentinel Value Pattern',
      code: `int num;
while ((num = scanf("%d", &num)) == 1 && num != -1) {
    printf("You entered: %d\\n", num);
}
printf("Loop terminated with sentinel value\\n");`,
      explanation: 'Use a special value (sentinel) to signal loop termination. This pattern is essential for input processing where the number of iterations is unknown.'
    },
    {
      title: 'Decrementing Counter Loop',
      code: `int count = 5;
while (count > 0) {
    printf("Countdown: %d\\n", count);
    count--;
}
printf("Blastoff!\\n");`,
      explanation: 'While loops work perfectly for countdown operations where you decrement a variable until reaching a termination condition.'
    },
    {
      title: 'Combining Conditions with Logical Operators',
      code: `int attempts = 0;
int MAX_ATTEMPTS = 3;
int password_correct = 0;

while (attempts < MAX_ATTEMPTS && !password_correct) {
    // Attempt password entry
    attempts++;
}`,
      explanation: 'Use logical operators (&&, ||) to combine multiple conditions for more sophisticated loop control based on different criteria.'
    },
    {
      title: 'Do-While Alternative for Guarantee Execution',
      code: `int choice;
while (true) {
    printf("Menu: 1=Continue 2=Exit\\n");
    scanf("%d", &choice);
    if (choice == 2) break;
}`,
      explanation: 'When guaranteed at least one execution is needed, use a while(true) with a break inside, similar to do-while but more flexible.'
    },
    {
      title: 'Complex Condition Evaluation',
      code: `int x = 10, y = 5;
while (x > 0 && (y = x * 2) > 5) {
    printf("x=%d, y=%d\\n", x, y);
    x -= 3;  // Move toward termination
}`,
      explanation: 'Conditions can include assignments and complex expressions. The assignment occurs during condition evaluation, affecting subsequent iterations.'
    }
  ],

  codeExamples: [
    {
      title: 'Basic While Loop - Counting',
      code: `#include <stdio.h>

int main() {
    int i = 1;
    
    printf("Counting from 1 to 5 using while loop:\\n");
    while (i <= 5) {
        printf("%d ", i);
        i++;
    }
    printf("\\nDone!\\n");
    
    return 0;
}`,
      explanation: 'This demonstrates the basic structure of a while loop. The counter variable i is initialized before the loop, and the condition is checked before each iteration.',
      output: 'Counting from 1 to 5 using while loop:\n1 2 3 4 5\nDone!'
    },
    {
      title: 'Summing User Input Until Sentinel',
      code: `#include <stdio.h>

int main() {
    int num, sum = 0;
    
    printf("Enter numbers to sum (enter -1 to stop):\\n");
    
    while (1) {
        printf("Enter a number: ");
        scanf("%d", &num);
        
        if (num == -1) {
            break;  // Exit loop when sentinel value is entered
        }
        
        sum += num;
        printf("Current sum: %d\\n", sum);
    }
    
    printf("\\nFinal sum: %d\\n", sum);
    return 0;
}`,
      explanation: 'Shows the sentinel value pattern where a special value (-1) signals the end of input. This approach works for unknown input lengths.',
      output: 'Enter numbers to sum (enter -1 to stop):\nEnter a number: 10\nCurrent sum: 10\nEnter a number: 20\nCurrent sum: 30\nEnter a number: -1\n\nFinal sum: 30'
    },
    {
      title: 'Validating User Input with While Loop',
      code: `#include <stdio.h>

int main() {
    int age;
    
    printf("Age Validation Program\\n");
    printf("Enter your age: ");
    
    while (scanf("%d", &age) != 1 || age < 0 || age > 150) {
        printf("Invalid input! Please enter a valid age (0-150): ");
        while (getchar() != '\\n');  // Clear input buffer
    }
    
    printf("\\nYour age %d is valid!\\n", age);
    return 0;
}`,
      explanation: 'Demonstrates input validation using while loop with multiple conditions. The loop continues if input is invalid, age is negative, or exceeds 150.',
      output: 'Age Validation Program\nEnter your age: 200\nInvalid input! Please enter a valid age (0-150): 25\n\nYour age 25 is valid!'
    },
    {
      title: 'Finding Greatest Common Divisor (GCD)',
      code: `#include <stdio.h>

int main() {
    int a = 48, b = 18;
    
    printf("Finding GCD of %d and %d using Euclidean algorithm:\\n", a, b);
    
    while (b != 0) {
        printf("a=%d, b=%d\\n", a, b);
        int temp = b;
        b = a % b;
        a = temp;
    }
    
    printf("\\nGreatest Common Divisor: %d\\n", a);
    return 0;
}`,
      explanation: 'This example uses a while loop to implement the Euclidean algorithm for finding GCD. The loop continues until b becomes 0, showing how while loops handle algorithm patterns.',
      output: 'Finding GCD of 48 and 18 using Euclidean algorithm:\na=48, b=18\na=18, b=12\na=12, b=6\na=6, b=0\n\nGreatest Common Divisor: 6'
    }
  ],

  realWorldApplications: `While loops are essential in real-world applications including network server loops that continuously listen for client connections, game loops in animations and interactive applications, file parsing where the end of file is unknown, event processing systems, real-time data acquisition from sensors, web scraping to process pages until completion, and database cursor operations. Operating systems use while loops in process scheduling and context switching. Embedded systems use while loops in firmware for monitoring sensor inputs. Compilers use while loops for lexical analysis of source code tokens. Communication protocols use while loops for packet handling and transmission control. Financial trading systems use while loops to continuously monitor market conditions and execute trades based on events.`
};
