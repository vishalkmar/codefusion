// LoopsIterationChapters/chapter6.js - Infinite Loops and Pattern Basics

export const loopsChapter6 = {
  id: 'loops_chapter_6',
  title: 'Infinite Loops and Pattern Basics',
  info: `Infinite loops are loops that theoretically never terminate on their own, instead relying on external events or explicit break statements to exit. While infinite loops are often considered programming errors, intentional infinite loops are crucial in embedded systems, server applications, and real-time systems that must continuously process events. The most common pattern for intentional infinite loops is while(1) or for(;;). Properly designed infinite loops include guard conditions, timeout mechanisms, and state-based exits to ensure they terminate when appropriate. Pattern printing with loops demonstrates fundamental algorithmic thinking by combining nested loops with character output. Patterns teach loop control, variable manipulation, and output formatting. Starting with simple patterns like rectangles and triangles, you progress to complex patterns like pyramids, diamonds, and ASCII art. Understanding both infinite loops and pattern generation forms a bridge between basic loop syntax and advanced algorithmic problem-solving. These concepts are essential for embedded programming, event-driven systems, and demonstrating proficiency with nested loops.`,
  
  useCases: [
    'Server loops continuously listening for client connections',
    'Game loops refreshing display and processing events at fixed intervals',
    'Embedded system loops polling sensors continuously',
    'REPL (Read-Eval-Print-Loop) implementations in interpreters',
    'Pattern printing for algorithm visualization and ASCII art',
    'Animation and rendering loops in graphical applications'
  ],

  features: [
    'Intentional infinite loops use while(1) or for(;) syntax',
    'Exit mechanisms include break statements or boolean flags',
    'Timeout and guard conditions prevent true infinite execution',
    'Essential in server and embedded system architectures',
    'Patterns combine nested loops with formatted output',
    'Pattern generation teaches loop nesting and control flow'
  ],

  tricks: [
    {
      title: 'Using while(1) with Break',
      code: `int running = 1;
while (running) {
    printf("Event loop iteration\\n");
    
    // Check for termination condition
    if (some_condition) {
        running = 0;  // Exit loop safely
    }
}
printf("Exited safely\\n");`,
      explanation: 'Replace bare while(1) with a flag-controlled loop for safer, clearer exit conditions. This pattern is more readable and maintainable.'
    },
    {
      title: 'Timeout Protection for Infinite Loops',
      code: `#include <time.h>
time_t start = time(NULL);
int TIMEOUT = 5;  // 5 seconds

while (1) {
    if (difftime(time(NULL), start) > TIMEOUT) {
        printf("Timeout reached!\\n");
        break;
    }
    
    // Process event
}`,
      explanation: 'Implement timeout protection in infinite loops to prevent true infinite execution in case of error conditions.'
    },
    {
      title: 'Pattern Generation - Rectangle',
      code: `int rows = 3, cols = 5;
for (int i = 0; i < rows; i++) {
    for (int j = 0; j < cols; j++) {
        printf("* ");
    }
    printf("\\n");
}`,
      explanation: 'Basic pattern: use nested loops to generate rectangular grids. The outer loop controls rows, inner loop controls columns.'
    },
    {
      title: 'Pattern Generation - Right Triangle',
      code: `int n = 5;
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= i; j++) {
        printf("* ");
    }
    printf("\\n");
}`,
      explanation: 'Triangle pattern: inner loop iterations depend on outer loop variable, creating expanding rows.'
    },
    {
      title: 'Pattern Generation - Diamond with ASCII',
      code: `int n = 5;
// Upper half
for (int i = 1; i <= n; i++) {
    for (int j = 0; j < n - i; j++) printf(" ");
    for (int j = 0; j < 2*i - 1; j++) printf("*");
    printf("\\n");
}
// Lower half
for (int i = n-1; i >= 1; i--) {
    for (int j = 0; j < n - i; j++) printf(" ");
    for (int j = 0; j < 2*i - 1; j++) printf("*");
    printf("\\n");
}`,
      explanation: 'Complex pattern combining spacing, expanding, and contracting rows. Demonstrates advanced pattern control with multiple nested loops.'
    }
  ],

  codeExamples: [
    {
      title: 'Intentional Infinite Loop - Event Loop Simulation',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    srand(time(0));
    int counter = 0;
    
    printf("Simulating event loop (runs 5 iterations then exits)\\n");
    printf("========================================\\n");
    
    while (1) {
        counter++;
        printf("Event %d: Processing incoming request...\\n", counter);
        
        // Simulate random event completion
        int random_delay = rand() % 200;
        
        if (counter >= 5) {
            printf("\\nShutdown signal received.\\n");
            break;  // Exit the infinite loop
        }
    }
    
    printf("========================================\\n");
    printf("Infinite loop exited safely after %d events\\n", counter);
    
    return 0;
}`,
      explanation: 'Demonstrates an intentional infinite loop pattern used in server applications. The loop continues indefinitely until a shutdown condition is met.',
      output: 'Simulating event loop (runs 5 iterations then exits)\n========================================\nEvent 1: Processing incoming request...\nEvent 2: Processing incoming request...\nEvent 3: Processing incoming request...\nEvent 4: Processing incoming request...\nEvent 5: Processing incoming request...\n\nShutdown signal received.\n========================================\nInfinite loop exited safely after 5 events'
    },
    {
      title: 'Pattern Printing - Pyramid',
      code: `#include <stdio.h>

int main() {
    int n = 5;
    
    printf("Pyramid Pattern:\\n");
    
    for (int i = 1; i <= n; i++) {
        // Print leading spaces
        for (int j = 0; j < n - i; j++) {
            printf(" ");
        }
        // Print stars
        for (int j = 0; j < 2 * i - 1; j++) {
            printf("*");
        }
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: 'Creates a pyramid pattern using nested loops. First inner loop handles spacing, second handles the expanding number of stars per row.',
      output: 'Pyramid Pattern:\n    *\n   ***\n  *****\n ****** \n*********'
    },
    {
      title: 'Pattern Printing - Diamond',
      code: `#include <stdio.h>

int main() {
    int n = 4;
    
    printf("Diamond Pattern:\\n");
    
    // Upper half
    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < n - i; j++) {
            printf(" ");
        }
        for (int j = 0; j < 2 * i - 1; j++) {
            printf("*");
        }
        printf("\\n");
    }
    
    // Lower half
    for (int i = n - 1; i >= 1; i--) {
        for (int j = 0; j < n - i; j++) {
            printf(" ");
        }
        for (int j = 0; j < 2 * i - 1; j++) {
            printf("*");
        }
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: 'Creates diamond pattern by combining an expanding (pyramid) and contracting section. Demonstrates symmetrical pattern generation.',
      output: 'Diamond Pattern:\n   *\n  ***\n *****\n*******\n *****\n  ***\n   *'
    },
    {
      title: 'Pattern Printing - Number Hollow Rectangle',
      code: `#include <stdio.h>

int main() {
    int rows = 5, cols = 7;
    
    printf("Hollow Rectangle Pattern:\\n");
    
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            // Print * on borders, space in middle
            if (i == 0 || i == rows - 1 || j == 0 || j == cols - 1) {
                printf("*");
            } else {
                printf(" ");
            }
        }
        printf("\\n");
    }
    
    return 0;
}`,
      explanation: 'Demonstrates conditional output within nested loops to create hollow patterns. Uses boundary conditions to determine what to print.',
      output: 'Hollow Rectangle Pattern:\n*******\n*     *\n*     *\n*     *\n*******'
    }
  ],

  realWorldApplications: `Infinite loops are fundamental in operating system kernels that continuously schedule processes and handle interrupts. Web servers use infinite loops to accept client connections indefinitely. Game engines use infinite loops for rendering and physics calculations at fixed frame rates. Embedded systems use infinite loops for sensor polling, motor control, and real-time processing. Robotics platforms use infinite loops for reading sensor input and controlling actuators. IoT devices use infinite loops for network communication and data collection. Audio/video streaming applications use infinite loops for continuous frame processing. Traffic light controllers use infinite loops for state transitions and signal timing. Medical monitoring devices use infinite loops for continuous vital sign measurement. ATM machines use infinite loops for transaction processing while waiting for card insertion.`
};
