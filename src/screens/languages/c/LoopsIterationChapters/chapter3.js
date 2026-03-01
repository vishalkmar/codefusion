// LoopsIterationChapters/chapter3.js - do-while Loop

export const loopsChapter3 = {
  id: 'loops_chapter_3',
  title: 'do-while Loop',
  info: `The do-while loop is a post-test loop that executes the loop body at least once before checking the loop condition. Unlike the while loop which checks the condition before entering the loop, the do-while loop guarantees that the code inside the loop body will execute at least one time, regardless of the condition. After the first execution, the condition is evaluated, and if true, the loop continues; otherwise it terminates. The do-while loop is particularly useful for menu-driven programs, input validation with retry logic, and situations where you need to execute a block of code before deciding whether to repeat it. The do-while loop syntax includes the keyword do, followed by the loop body in braces, and finally the while keyword with the condition. Understanding when to use do-while ensures your code handles scenarios that require at-least-once execution patterns.`,
  
  useCases: [
    'Menu-driven programs where the menu must display at least once',
    'Input validation with automatic retry logic',
    'Game loops where the first iteration must always execute',
    'Processing queued tasks with guaranteed first execution',
    'Implementing repeat-until patterns with termination conditions',
    'Real-time systems requiring minimum one cycle completion'
  ],

  features: [
    'Loop body executes at least once (post-test loop)',
    'Condition is checked after each iteration, not before',
    'Ends with semicolon after the while condition',
    'Ideal for operations that must run before evaluation',
    'Cleaner syntax for repeat-until logic patterns',
    'Prevents zero-iteration issues in certain algorithms'
  ],

  tricks: [
    {
      title: 'Menu System Implementation',
      code: `int choice;
do {
    printf("1. Option A\\n2. Option B\\n3. Exit\\n");
    printf("Choose: ");
    scanf("%d", &choice);
    
    switch(choice) {
        case 1: printf("You chose A\\n"); break;
        case 2: printf("You chose B\\n"); break;
        case 3: printf("Exiting...\\n"); break;
    }
} while (choice != 3);`,
      explanation: 'The do-while loop ensures the menu displays and processes user input at least once, which is essential for menu-driven applications.'
    },
    {
      title: 'Guaranteed Retry on Invalid Input',
      code: `int num;
do {
    printf("Enter a positive number: ");
    scanf("%d", &num);
    
    if (num <= 0) {
        printf("Invalid! Must be positive.\\n");
    }
} while (num <= 0);

printf("Valid number: %d\\n", num);`,
      explanation: 'The do-while loop guarantees at least one input attempt, then retries if the input is invalid, without duplicating the prompt code.'
    },
    {
      title: 'Processing Until Specific Condition',
      code: `int power = 2;
int result;
do {
    result = 2 * power;
    printf("2 * %d = %d\\n", power, result);
    power *= 2;
} while (result < 1000);`,
      explanation: 'Calculate values until reaching a threshold while guaranteeing at least one calculation, useful for algorithms with stopping conditions.'
    },
    {
      title: 'Verification Loop with Multiple Attempts',
      code: `int attempts = 0;
int correct = 0;
do {
    printf("Attempt %d: Enter password: ", ++attempts);
    char pwd[20];
    scanf("%s", pwd);
    
    if (strcmp(pwd, "secret") == 0) {
        correct = 1;
    } else {
        printf("Wrong! Try again.\\n");
    }
} while (!correct && attempts < 3);`,
      explanation: 'Combines do-while with additional conditions to implement a verification system that attempts at least once but respects a maximum attempt limit.'
    },
    {
      title: 'State Machine Transition',
      code: `int state = START;
do {
    switch(state) {
        case START: state = processStart(); break;
        case MIDDLE: state = processMiddle(); break;
        case END: state = END_STATE; break;
    }
} while (state != END_STATE);`,
      explanation: 'Implement state machine loops where at least one state transition must occur, useful in protocol handling and workflow engines.'
    }
  ],

  codeExamples: [
    {
      title: 'Basic do-while Loop - Display Numbers',
      code: `#include <stdio.h>

int main() {
    int i = 1;
    
    printf("Numbers using do-while loop:\\n");
    do {
        printf("%d ", i);
        i++;
    } while (i <= 5);
    
    printf("\\nDone!\\n");
    return 0;
}`,
      explanation: 'Demonstrates the basic syntax of do-while. The loop body executes first, then the condition is checked. Note the semicolon after the while condition.',
      output: 'Numbers using do-while loop:\n1 2 3 4 5\nDone!'
    },
    {
      title: 'Menu-Driven Calculator',
      code: `#include <stdio.h>

int main() {
    int choice, a, b, result;
    
    do {
        printf("\\n=== Calculator Menu ===\\n");
        printf("1. Add\\n2. Subtract\\n3. Exit\\n");
        printf("Enter choice: ");
        scanf("%d", &choice);
        
        if (choice == 1 || choice == 2) {
            printf("Enter first number: ");
            scanf("%d", &a);
            printf("Enter second number: ");
            scanf("%d", &b);
            
            if (choice == 1) {
                result = a + b;
                printf("Result: %d + %d = %d\\n", a, b, result);
            } else {
                result = a - b;
                printf("Result: %d - %d = %d\\n", a, b, result);
            }
        }
    } while (choice != 3);
    
    printf("\\nGoodbye!\\n");
    return 0;
}`,
      explanation: 'Shows typical menu-driven application pattern using do-while. The menu displays at least once, and continues until user selects exit option.',
      output: '=== Calculator Menu ===\n1. Add\n2. Subtract\n3. Exit\nEnter choice: 1\nEnter first number: 10\nEnter second number: 5\nResult: 10 + 5 = 15\n\n=== Calculator Menu ===\n1. Add\n2. Subtract\n3. Exit\nEnter choice: 3\n\nGoodbye!'
    },
    {
      title: 'Input Validation with Retry',
      code: `#include <stdio.h>

int main() {
    int age;
    
    printf("Age Verification System\\n");
    
    do {
        printf("Enter your age (18-100): ");
        scanf("%d", &age);
        
        if (age < 18 || age > 100) {
            printf("Invalid age! Please try again.\\n");
        }
    } while (age < 18 || age > 100);
    
    printf("\\nAge verified! You are %d years old.\\n", age);
    return 0;
}`,
      explanation: 'Demonstrates input validation pattern where at least one attempt is guaranteed, making the code cleaner than while loop alternatives.',
      output: 'Age Verification System\nEnter your age (18-100): 15\nInvalid age! Please try again.\nEnter your age (18-100): 25\n\nAge verified! You are 25 years old.'
    },
    {
      title: 'Roll Dice Until Getting Six',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    int dice;
    int rolls = 0;
    
    srand(time(0));  // Seed random number generator
    
    printf("Rolling dice until we get a 6...\\n");
    
    do {
        dice = (rand() % 6) + 1;  // Random number 1-6
        rolls++;
        printf("Roll %d: Got %d\\n", rolls, dice);
    } while (dice != 6);
    
    printf("\\nSuccess! Got a 6 in %d rolls.\\n", rolls);
    return 0;
}`,
      explanation: 'Shows practical use of do-while for simulating repeated events. The loop continues until a specific outcome occurs, guaranteeing at least one attempt.',
      output: 'Rolling dice until we get a 6...\nRoll 1: Got 3\nRoll 2: Got 1\nRoll 3: Got 5\nRoll 4: Got 6\n\nSuccess! Got a 6 in 4 rolls.'
    }
  ],

  realWorldApplications: `Do-while loops are fundamental in interactive applications including ATM systems, point-of-sale terminals, and automated menu systems that require at least one display cycle. User authentication systems use do-while for login attempts with minimum one try. Game development uses do-while for game loops ensuring at least one frame renders. Device firmware uses do-while for sensor polling where at least one reading must occur. Laboratory and scientific instruments use do-while loops for measurement cycles that must complete at least once. Embedded systems use do-while for boot sequences and initialization routines. Network protocols use do-while for packet transmission with guaranteed delivery attempts. Medical devices use do-while for vital sign monitoring cycles. Airline booking systems and restaurant reservation systems use do-while for transaction confirmation dialogs.`
};
