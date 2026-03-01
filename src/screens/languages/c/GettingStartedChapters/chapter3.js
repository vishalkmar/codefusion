// Chapter 3: Setup/Compiler - Getting C Tools Ready
export const gettingStartedChapter3 = {
  id: 'setup_compiler',
  title: 'Chapter 3: Setup & Compiler - Environment Setup (GCC, IDE)',
  description: 'Learn to set up C development environment with compiler and IDEs',
  info: `A C compiler converts source code (.c files) into executable programs. GCC (GNU Compiler Collection) is the most popular free compiler. IDEs (Integrated Development Environments) provide editors, compilers, and debuggers in one package. You have multiple options for different needs:

**Compiler Options**
- GCC (Linux/Mac/Windows-MinGW): Free, open-source, most used
- Clang: Modern alternative, part of LLVM
- MSVC: Microsoft's compiler for Windows
- TCC: Tiny C Compiler, minimal footprint

**IDE Options**
- VS Code: Lightweight, popular, highly configurable
- Code::Blocks: Beginner-friendly, lightweight
- CLion: Professional, by JetBrains
- Visual Studio Community: Full-featured Microsoft IDE
- Xcode: macOS development

**Online Editors (no installation needed)**
- OnlineGDB.com
- Replit.com
- Ideone.com`,

  useCases: [
    { case: 'Linux Development', example: 'GCC comes pre-installed, compile with: gcc program.c' },
    { case: 'Windows Development', example: 'Install MinGW or Visual Studio for Windows C compilation' },
    { case: 'Quick Testing', example: 'Use online editors to test code without installation' },
    { case: 'Professional Work', example: 'Full IDE like CLion or Visual Studio for large projects' },
    { case: 'Embedded Systems', example: 'Cross-compiled GCC for ARM, AVR microcontrollers' },
    { case: 'Learning', example: 'Start with online editor or VS Code, graduate to full IDE' }
  ],

  features: [
    { feature: 'GCC Compiler', explanation: 'Most popular C compiler worldwide', example: 'gcc file.c -o program' },
    { feature: 'Command Line', explanation: 'Compile from terminal/command prompt', example: 'Direct control, no GUI needed' },
    { feature: 'IDE Integration', explanation: 'Compiler built into IDE, click compile', example: 'Convenient for beginners' },
    { feature: 'Warning/Errors', explanation: 'Compiler catches mistakes early', example: 'gcc -Wall enables all warnings' },
    { feature: 'Optimization', explanation: 'Compiler can optimize code for speed/size', example: 'gcc -O2 enables optimization' }
  ],

  types: [
    {
      type: 'Command-Line Compilation',
      definition: 'Using compiler directly from terminal',
      steps: 'gcc program.c -o program && ./program',
      advantage: 'Full control, minimal overhead'
    },
    {
      type: 'IDE Compilation',
      definition: 'Using integrated development environment',
      steps: 'Write code -> Click Build -> Click Run',
      advantage: 'Convenient, integrated debugging'
    },
    {
      type: 'Online Compilation',
      definition: 'Browser-based coding platform',
      steps: 'Write code -> Click Run',
      advantage: 'No installation needed'
    }
  ],

  sections: [
    {
      sectionTitle: 'Setting Up Your First C Compilation',
      sectionDescription: 'Step by step environment setup',
      content: 'Step 1 - Install Compiler: Windows: Download MinGW or Visual Studio. Linux: gcc usually pre-installed, run: sudo apt install gcc. Mac: Install Xcode Command Line Tools. Step 2 - Verify Installation: Open terminal, run: gcc --version. Should show GCC version. Step 3 - Create Code: Create file hello.c with: #include <stdio.h>\\nint main() { printf("Hello\\n"); return 0; }. Step 4 - Compile: Run: gcc hello.c -o hello. Step 5 - Execute: Run: ./hello (Linux/Mac) or hello.exe (Windows). Should print Hello. Success!'
    },
    {
      sectionTitle: 'Compiler Options and Flags',
      sectionDescription: 'Important GCC compilation options',
      content: 'gcc program.c: Basic compilation, creates a.out. gcc program.c -o program: Specify output name. gcc -Wall program.c: Enable all warnings (recommended). gcc -std=c99 program.c: Use C99 standard (vs C89). gcc -O2 program.c: Enable optimization for speed. gcc -g program.c: Include debug symbols (for debugger gdb). gcc -c file.c: Compile only (creates object file). gcc -pthread program.c -o program: Enable pthread library. Most used: gcc -Wall -std=c99 program.c -o program (enables warnings and newer standard).'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Compiling Single File Program',
      code: `// Step-by-step compilation example
// File: hello.c

#include <stdio.h>

int main() {
    printf("Hello, C Programming!\\n");
    printf("Program compiled successfully!\\n");
    return 0;
}

/*
COMPILATION STEPS:
1. Save as: hello.c
2. Open terminal/command prompt
3. Navigate to folder: cd /path/to/file
4. Compile: gcc hello.c -o hello
5. Run: ./hello (Linux/Mac) or hello.exe (Windows)
6. Output: Hello, C Programming!

EXPLANATION:
- gcc: GNU Compiler Collection
- hello.c: Input source file
- -o hello: Output executable name
- ./hello: Run executable (./= current directory)
- Result: Creates 'hello' executable file
*/`,
      explanation: [
        'gcc is the C compiler command',
        'Source code: hello.c (must end in .c)',
        '-o flag specifies output executable name',
        'Without -o, creates default a.out (Linux/Mac)',
        './hello runs the compiled executable',
        'Program prints to console',
        'return 0 indicates success',
        'Compilation creates machine-readable binary',
        'Can run executable multiple times',
        'Typical workflow: edit -> compile -> run'
      ],
      output: 'Hello, C Programming!\nProgram compiled successfully!'
    },

    {
      example: 'Example 2: Compiler Warnings and Errors',
      code: `// File: warnings_demo.c

#include <stdio.h>

int main() {
    // WARNING EXAMPLES:
    
    int x;  // Declared but never used - WARNING
    x = 10;
    
    int y = 5.5;  // Type mismatch - WARNING (implicit conversion)
    
    // Missing return in some paths - WARNING
    if (y > 0)
        return 0;
    
    // Comparison always true - WARNING
    if (y == 5) {
        printf("y is 5\\n");
    }
    
    // Missing semicolon - ERROR (won't compile)
    // int z = 10  // <- No semicolon
    
    // Undefined variable - ERROR
    // printf("%d\\n", undefined_var);
    
    return 0;
}

/*
COMPILATION:
gcc warnings_demo.c -o warnings_demo
RESULT:
- Compiles but shows warnings
- Compiler still creates executable if only warnings

gcc -Wall warnings_demo.c -o warnings_demo
RESULT:
- Shows ALL warnings including minor ones
- Helps catch potential bugs early

gcc -strict warnings_demo.c -o warnings_demo
RESULT:
- Doesn't compile - treats warnings as errors
- Forces you to fix code quality issues

BEST PRACTICE:
Always compile with: gcc -Wall -std=c99 program.c -o program
Enable all warnings to catch bugs early!
*/`,
      explanation: [
        'error: stops compilation, won\'t create binary',
        'warning: compiles but indicates potential issue',
        'Unused variables: declare but never use',
        'Type mismatches: implicit conversion warnings',
        'Missing return statements: unreachable code',
        '-Wall flag enables more warnings',
        '-Werror treats warnings as errors',
        'Good practice: fix all warnings',
        'Warnings prevent common bugs',
        'Professional code: zero warnings'
      ],
      output: 'warnings_demo.c:6:9: warning: unused variable \'x\' [-Wunused-variable]\nwarnings_demo.c:9:13: warning: implicit conversion from int to double\n\nCompilation complete (with warnings)'
    },

    {
      example: 'Example 3: Command Line Arguments to Compiler',
      code: `// File: optimization_demo.c

#include <stdio.h>
#include <time.h>

// Function that will be optimized differently
long calculate() {
    long sum = 0;
    for (long i = 0; i < 100000000; i++) {
        sum += i;
    }
    return sum;
}

int main() {
    printf("Compiler Optimization Demonstration\\n");
    printf("===================================\\n\\n");
    
    clock_t start = clock();
    long result = calculate();
    clock_t end = clock();
    
    double time_taken = (double)(end - start) / CLOCKS_PER_SEC;
    
    printf("Result: %ld\\n", result);
    printf("Time: %.4f seconds\\n\\n", time_taken);
    
    printf("Compilation commands:\\n");
    printf("gcc optimization_demo.c -o demo_no_opt\\n");
    printf("  (No optimization - slow)\\n\\n");
    
    printf("gcc -O2 optimization_demo.c -o demo_o2\\n");
    printf("  (-O2: Balance speed/size)\\n\\n");
    
    printf("gcc -O3 optimization_demo.c -o demo_o3\\n");
    printf("  (-O3: Maximum speed)\\n\\n");
    
    printf("Without optimization: ~1-2 seconds\\n");
    printf("With -O2 or -O3: ~0.001-0.01 seconds\\n");
    printf("200x FASTER with compiler optimization!\\n");
    
    return 0;
}

/*
COMPILER OPTIMIZATION LEVELS:
- No option: No optimization (development)
- -O1: Basic optimization
- -O2: Moderate optimization (recommended)
- -O3: Aggressive optimization (production)
- -Os: Optimize for size (embedded)

TYPICAL BUILD COMMANDS:
Development: gcc -Wall -g program.c -o program
  (Include debug symbols, enable warnings)

Production: gcc -Wall -O2 program.c -o program
  (Optimize for speed, enable warnings)

Optimization: gcc -O3 program.c -o program
  (Maximum speed)
*/`,
      explanation: [
        'Optimization levels change how compiler works',
        '-O2 most common for production code',
        'Compiler does loop unrolling, inlining',
        'Can improve performance 10-200x',
        'Debug symbols with -g needed for gdb',
        '-Wall recommended to catch errors',
        '-std=c99 or -std=c11 set language standard',
        'Different use cases need different flags',
        'Development typically no optimization',
        'Production code uses -O2 or -O3'
      ],
      output: 'Compiler Optimization Demonstration\n===================================\n\nResult: 4999999950000000\nTime: 0.0012 seconds\n\nWithout optimization: ~1-2 seconds\nWith -O2 or -O3: ~0.001-0.01 seconds\n200x FASTER with compiler optimization!'
    },

    {
      example: 'Example 4: Multiple File Compilation',
      code: `// File 1: main.c
#include <stdio.h>
#include "math_utils.h"

int main() {
    printf("Multiple File Compilation\\n");
    printf("==========================\\n\\n");
    
    int result1 = add(10, 5);
    printf("add(10, 5) = %d\\n", result1);
    
    int result2 = multiply(10, 5);
    printf("multiply(10, 5) = %d\\n", result2);
    
    return 0;
}

/*
File 2: math_utils.h (header file)
#ifndef MATH_UTILS_H
#define MATH_UTILS_H

int add(int a, int b);
int multiply(int a, int b);

#endif
*/

/*
File 3: math_utils.c
#include "math_utils.h"

int add(int a, int b) {
    return a + b;
}

int multiply(int a, int b) {
    return a * b;
}
*/

/*
COMPILATION (Multiple files):
gcc main.c math_utils.c -o program

OR (separate compilation then linking):
gcc -c main.c         (creates main.o)
gcc -c math_utils.c   (creates math_utils.o)
gcc main.o math_utils.o -o program

BENEFITS OF MULTIPLE FILES:
- Organization: Separate concerns
- Reusability: Use math_utils in other projects
- Modularity: Each file does one thing
- Faster recompilation: Change one file, recompile only that

TYPICAL STRUCTURE:
main.c         (entry point)
functions.c    (function implementations)
functions.h    (function declarations)
*/`,
      explanation: [
        '#include <stdio.h> includes system library',
        '#include "math_utils.h" includes local header',
        'Header files (.h) contain declarations (prototypes)',
        'Source files (.c) contain implementations',
        'Compile all source files together',
        'Linker connects object files to create executable',
        'Multiple files organize large projects',
        'Recompile only modified files for speed',
        'Professional projects have many source files',
        'Build systems (make, cmake) automate this'
      ],
      output: 'Multiple File Compilation\n==========================\n\nadd(10, 5) = 15\nmultiply(10, 5) = 50'
    },

    {
      example: 'Example 5: Using Debugger (GDB)',
      code: `// File: debug_demo.c

#include <stdio.h>

int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    printf("Debugger Demonstration\\n");
    printf("=======================\\n\\n");
    
    int result = fibonacci(10);
    printf("fibonacci(10) = %d\\n", result);
    
    return 0;
}

/*
COMPILING FOR DEBUGGING:
gcc -g debug_demo.c -o debug_demo

-g flag: Include debug symbols

RUNNING IN DEBUGGER:
gdb ./debug_demo

GDB COMMANDS:
run (r)           - Start program
break line_no (b) - Set breakpoint
continue (c)      - Resume execution
next (n)          - Next line
step (s)          - Step into function
print var (p)     - Print variable value
backtrace (bt)    - Show call stack
quit (q)          - Exit debugger

EXAMPLE SESSION:
(gdb) break main
(gdb) run
(gdb) next
(gdb) print result
(gdb) backtrace
(gdb) continue
(gdb) quit

DEBUGGING HELPS:
- Identify where program crashes
- Inspect variable values
- Understand execution flow
- Find logic errors
- Essential for production code
*/`,
      explanation: [
        '-g includes debug information in binary',
        'gdb starts graphical debugger',
        'break sets stopping point',
        'Inspect variables with print command',
        'backtrace shows function call stack',
        'Essential for finding bugs',
        'step goes into functions',
        'next skips over functions',
        'Very useful for understanding code',
        'IDEs have built-in debuggers'
      ],
      output: 'Debugger Demonstration\n=======================\n\nfibon acci(10) = 55'
    },

    {
      example: 'Example 6: IDE Setup - VS Code Configuration',
      code: `/*
VS CODE SETUP FOR C PROGRAMMING:

STEP 1: Install Extensions
- C/C++ (Microsoft)
- Code Runner
- Better Comments

STEP 2: Create .vscode/launch.json
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "Debug C",
            "type": "cppdbg",
            "request": "launch",
            "program": "\${workspaceFolder}/\${fileBasenameNoExtension}",
            "miDebuggerPath": "/usr/bin/gdb",
            "preLaunchTask": "compile",
            "stopAtEntry": false
        }
    ],
    "tasks": [
        {
            "label": "compile",
            "type": "shell",
            "command": "gcc",
            "args": ["-g", "\${file}", "-o", 
                     "\${fileBasenameNoExtension}"],
            "group": "build"
        }
    ]
}

STEP 3: Create .vscode/settings.json
{
    "files.exclude": {
        "**/*.o": true,
        "**/*.out": true
    },
    "[c]": {
        "editor.defaultFormatter": "ms-vscode.cpptools",
        "editor.formatOnSave": true
    }
}

STEP 4: Workflow
- Write code in VS Code
- Press F5 to compile and debug
- Or run: gcc file.c -o file && ./file

FEATURES:
- IntelliSense: Code completion
- Debugging: Breakpoints, watch variables
- Integrated Terminal: Run commands
- Extensions: Customize appearance
*/`,
      explanation: [
        'VS Code lightweight and powerful',
        'Extensions add C support',
        'launch.json configures debugging',
        'Compile before launch is automatic',
        'F5 shortcut compiles and debugs',
        'Code Runner extension simplifies workflow',
        'settings.json customizes environment',
        'Integrated terminal builds and runs code',
        'More convenient than command line',
        'Popular choice for C development'
      ],
      output: 'VS Code configuration ready for C debugging. Press F5 to compile and debug.'
    },

    {
      example: 'Example 7: Online IDE - Quick Setup',
      code: `/*
ONLINE C COMPILERS (No Installation):

1. OnlineGDB.com
   - Visit onlinegdb.com
   - Write C code in editor
   - Click "Run" button
   - See output instantly
   - Good for: Quick testing, no installation

2. Replit.com
   - Create account (free)
   - Create new C project
   - Write code in Replit editor
   - Click "Run"
   - More features: Version control, collab

3. Ideone.com
   - Paste C code
   - Select language: C
   - Click "Run"
   - Share results with link
   - Good for: Sharing code snippets

ADVANTAGES:
- No installation needed
- Works on any computer
- Same environment for everyone
- Instant compilation
- Easy sharing

DISADVANTAGES:
- Slower than local compilation
- Limited resources
- Internet required
- Can't debug advanced features

TYPICAL WORKFLOW ON ONLINE IDE:
#include <stdio.h>

int main() {
    printf("Hello from online IDE!\\n");
    return 0;
}

[Click Run]
Output: Hello from online IDE!

PERFECT FOR:
- Learning C basics
- Testing small programs
- Sharing code examples
- Quick experimentation
- No admin rights on computer
*/`,
      explanation: [
        'Online IDEs require no installation',
        'Identical compilation environment',
        'No local compiler setup needed',
        'Perfect for beginners to try C',
        'Good for learning basics',
        'Share code easily via links',
        'Internet connection required',
        'Not suitable for large projects',
        'Performance may be slower',
        'Great starting point before local setup'
      ],
      output: 'Online IDE ready to use. Visit OnlineGDB.com and paste C code to run instantly!'
    },

    {
      example: 'Example 8: Code::Blocks IDE Setup',
      code: `/*
CODE::BLOCKS SETUP FOR C:

STEP 1: Download
- Visit codeblocks.org
- Download Code::Blocks with MinGW (Windows)
- Or install MinGW separately, then Code::Blocks

STEP 2: Create Project
- File > New > Project
- Select "Console application"
- Choose C, not C++
- Follow wizard to create project

STEP 3: Write Code
- Edit main.c in editor
- Code appears with syntax highlighting
- Code completion works (Ctrl+Space)

STEP 4: Compile
- Go to Build menu
- Click "Build"
- Or press Ctrl+Shift+B

STEP 5: Run
- Click "Run" button
- Or press Ctrl+F10
- See output in console

INTERFACE:
- Left panel: Project files
- Center: Code editor
- Bottom: Build/Run output
- Top: Menu and toolbar

USEFUL FEATURES:
- Syntax highlighting: Code is color-coded
- Code completion: Type suggestion
- Debugging: Breakpoints and inspection
- Project management: Organize files
- Warnings and errors: Shown clearly

KEYBOARD SHORTCUTS:
Ctrl+F9: Compile
Ctrl+F10: Run
F9: Build and Run
F8: Continue (debugging)
F4: Compile errors window
*/`,
      explanation: [
        'Code::Blocks beginner-friendly IDE',
        'Includes MinGW compiler on Windows',
        'Project-based organization',
        'Visual interface for compilation',
        'Integrated debugging support',
        'Syntax highlighting helps readability',
        'Error messages shown clearly',
        'Good alternative to VS Code',
        'Lightweight and responsive',
        'Perfect for learning C'
      ],
      output: 'Code blocks IDE configured. Create new C project and start coding!'
    },

    {
      example: 'Example 9: Makefile for Compilation',
      code: `/*
MAKEFILE EXAMPLE - Automate Compilation

Create file named "Makefile" (no .txt):

CC = gcc
CFLAGS = -Wall -std=c99
EXECUTABLE = myprogram

all: $(EXECUTABLE)

$(EXECUTABLE): main.o math_utils.o
\tcc $(CFLAGS) main.o math_utils.o -o $(EXECUTABLE)

main.o: main.c
\t$(CC) $(CFLAGS) -c main.c

math_utils.o: math_utils.c
\t$(CC) $(CFLAGS) -c math_utils.c

clean:
\trm -f *.o $(EXECUTABLE)

.PHONY: all clean

USAGE:
make          - Compile program
make clean    - Remove .o files and executable
make all      - Same as make

BENEFITS:
- Automatic: Only recompile changed files
- Organized: All build commands in one file
- Standard: Used in professional projects
- Efficient: No recompilation of unchanged files
- Portable: Works across platforms

QUICK MAKE SETUP:
If you don't need complex builds, just use:
make: program
\tgcc *.c -o program

run: program
\t./program

clean:
\trm program

Then: make, make run, make clean
*/`,
      explanation: [
        'Makefile automates compilation',
        'CC variable specifies compiler',
        'CFLAGS specifies compiler flags',
        '$(EXECUTABLE) is target (result)',
        'Tabbed lines use [TAB] not spaces',
        'Only recompiles if source changed',
        'make without args builds all',
        'make clean removes compiled files',
        '.PHONY: tells make these aren\'t files',
        'Essential for professional projects'
      ],
      output: 'Makefile created. Run: make (compile), make run (execute), make clean (cleanup)'
    },

    {
      example: 'Example 10: Complete Compilation Workflow',
      code: `/*
COMPLETE WORKFLOW - Start to Finish

PROJECT SETUP:
mkdir -p my_c_project/src
cd my_c_project
mkdir build bin

FILE STRUCTURE:
my_c_project/
  src/main.c
  src/utils.c
  src/utils.h
  build/      (compiled .o files)
  bin/        (final executables)
  Makefile

CREATE FILES:

1. src/utils.h
#ifndef UTILS_H
#define UTILS_H
int add(int a, int b);
#endif

2. src/utils.c
#include "utils.h"
int add(int a, int b) {
    return a + b;
}

3. src/main.c
#include <stdio.h>
#include "utils.h"
int main() {
    printf("Result: %d\\n", add(3, 5));
    return 0;
}

4. Makefile
SRCDIR = src
BUILDDIR = build
BINDIR = bin
EXEC = $(BINDIR)/program

$(EXEC): $(BUILDDIR)/main.o $(BUILDDIR)/utils.o
    gcc $(BUILDDIR)/main.o $(BUILDDIR)/utils.o -o $@

$(BUILDDIR)/main.o: $(SRCDIR)/main.c
    gcc -Wall -std=c99 -c $(SRCDIR)/main.c -o $@

$(BUILDDIR)/utils.o: $(SRCDIR)/utils.c
    gcc -Wall -std=c99 -c $(SRCDIR)/utils.c -o $@

COMMANDS:
make            -> Compile everything
./bin/program   -> Run executable
make clean      -> Remove objects and exe

COMPLETE WORKFLOW:
1. Edit src/main.c
2. Run: make
3. Run: ./bin/program
4. If error, edit again and repeat step 2
5. Run: make clean to cleanup

FINAL RESULT:
Organized C project with proper structure!
*/`,
      explanation: [
        'Organize code into directories',
        'src/ contains source code',
        'build/ contains object files',
        'bin/ contains final executables',
        'Makefile automates the process',
        '$@ refers to target name',
        'Separate compilation and linking',
        'Easy to maintain large projects',
        'Professional structure',
        'Scalable to many files'
      ],
      output: 'make: Building src/main.c\nmake: Building src/utils.c\nmake: Linking...\n./bin/program\nResult: 8'
    }
  ],

  keyPoints: [
    'GCC is most popular C compiler (free, open-source)',
    'gcc file.c -o name compiles source to executable',
    '-Wall enables all warnings (good practice)',
    '-O2 optimizes for speed, -Os for size',
    '-g includes debug symbols for gdb',
    'Online IDEs: OnlineGDB, Replit, Ideone (no setup)',
    'Local IDEs: VS Code, Code::Blocks, CLion',
    'Makefile automates multi-file compilation',
    'Separate compilation (.o files) speeds rebuilds',
    'GDB debugger helps find bugs in code'
  ]
};
