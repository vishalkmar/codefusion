// Chapter 4: Header Files (.h) - Organization, Declarations, Best Practices

export const preprocessorChapter4 = {
  id: 'header_files',
  title: 'Chapter 4: Header Files (.h) - Structure, Declarations, Interfaces, and Best Practices',
  info: `Header files (.h or .hpp) are the interface between modules. They declare what's available from a .c implementation file, enabling code reuse and modularity.

HEADER FILE PHILOSOPHY:
Header (.h): PUBLIC INTERFACE
  - Function declarations (prototypes)
  - Type definitions (structs, enums, typedefs)
  - Macro definitions
  - External variable declarations
  - Documentation

Implementation (.c): PRIVATE DETAILS
  - Function implementations
  - Static variables (private to file)
  - Static functions (not exposed)
  - Internal helpers

SEPARATION OF CONCERNS:
Users of a module:
  - See: declarations in .h file
  - Don't see: implementation details in .c file
  - Can't accidentally access static items

HEADER FILE STRUCTURE:

#ifndef MYMODULE_H
#define MYMODULE_H

#include <necessary_headers>

// Type definitions
typedef struct { ... } MyType;

// Function declarations
void function1(int param);
int function2(const char *str);

#endif

HEADER GUARDS:
#ifndef MODULENAME_H
#define MODULENAME_H
// Content
#endif

Prevents multiple inclusion of same header, avoiding:
- Duplicate type definitions
- Function redeclaration errors
- Infinite circular includes

ORGANIZATION PATTERNS:

1. THIN HEADERS (Fast compilation)
   - Only essential declarations
   - Avoid unnecessary #includes
   - Use forward declarations when possible

2. THICK HEADERS (Convenience)
   - Includes everything needed
   - Client doesn't need multiple includes
   - Slower compilation but easier use

3. PIMPL PATTERN (Pointer to Implementation)
   - Header shows only public interface pointer
   - Implementation details hidden in opaque struct
   - Users can't see internal structure

NAMING CONVENTIONS:
- mymodule.h / mymodule.c - Paired files
- MYMODULE_H - Header guard symbol
- mymodule_function() - Namespaced functions
- MyModule - Namespace prefix in libraries`,

  useCases: [
    { case: 'Module Interface', example: 'math.h declares add, multiply; math.c implements' },
    { case: 'Data Structures', example: 'linkedlist.h exports List type; linkedlist.c has implementation' },
    { case: 'Library APIs', example: 'sqlite3.h defines all public functions for SQLite' },
    { case: 'Code Organization', example: 'Large projects split into logical modules each with .h+.c' },
    { case: 'Abstraction', example: 'File format handler exposes parse() in header, details hidden' },
    { case: 'Team Collaboration', example: 'One person writes module.c, others include module.h and use it' }
  ],

  features: [
    { feature: 'Header Guards', example: '#ifndef prevents multiple inclusion' },
    { feature: 'Function Prototypes', example: 'int function(int x); - declares but doesn\'t implement' },
    { feature: 'Type Declarations', example: 'struct, enum, typedef - define data structures' },
    { feature: 'Extern Variables', example: 'extern int global_var; - declares external variable' },
    { feature: 'Documentation', example: 'Comments explaining what functions do' },
    { feature: '#include Guards', example: 'Prevent circular includes with ifdef' }
  ],

  tricks: [
    {
      trick: 'Always use header guards or #pragma once',
      description: 'Prevents double-inclusion which causes compilation errors',
      example: `// Traditional approach (portable):
// mylib.h
#ifndef MYLIB_H
#define MYLIB_H

// declarations here

#endif

// Modern approach (most compilers):
// mylib.h
#pragma once

// declarations here

// Note: #pragma once is easier but not in C standard
// Use #ifndef for maximum portability`
    },

    {
      trick: 'Use forward declarations to minimize dependencies',
      description: 'Declare only what you need, include only what you use',
      example: `// BAD - includes everything
// drawing.h
#include "graphics.h"      // Entire graphics header
#include "camera.h"         // Entire camera header
#include "light.h"          // Entire light header

struct Scene {
    Graphics *graphics;
    Camera *camera;
    Light *light;
};

// GOOD - forward declare what you use
// drawing.h
struct Graphics;  // Forward declaration - just say it exists
struct Camera;
struct Light;

struct Scene {
    Graphics *graphics;    // Pointers OK with forward declaration
    Camera *camera;
    Light *light;
};

// drawing.c can then #include the full headers
#include "graphics.h"
#include "camera.h"`
    },

    {
      trick: 'Avoid static functions in headers - define in .c files',
      description: 'Static functions should be private to implementation',
      example: `// math.h - PUBLIC interface only
#ifndef MATH_H
#define MATH_H

int add(int a, int b);
int subtract(int a, int b);

#endif

// math.c - implementation with private helper
#include "math.h"

// Static helper - private to this file
static int check_overflow(int a, int b) {
    // ... overflow checking
    return 0;
}

int add(int a, int b) {
    if (check_overflow(a, b)) return 0;
    return a + b;
}

// Users can't call check_overflow() - it's not in header`
    },

    {
      trick: 'Use const and const pointers to document immutability',
      description: 'Const in function signatures shows what won\'t be modified',
      example: `// print.h - shows intent through const
#ifndef PRINT_H
#define PRINT_H

// Takes const string - won't modify it
void print_line(const char *str);

// Takes const Data - won't modify it
struct Data { int x; int y; };
void process(const struct Data *data);

// Both bad - may modify, or may not
void unclear1(char *str);
void unclear2(struct Data *data);

#endif

// Users reading header know:
// print_line() won't touch the string
// process() won't modify the data
// Function signatures are contracts`
    },

    {
      trick: 'Organize headers by concern - utilities, data structures, main API',
      description: 'Clear organization makes large projects navigable',
      example: `// Project structure for library:
mylib/
  ├── mylib.h              // Master header - includes all public APIs
  ├── mylib_config.h       // Configuration constants
  ├── mylib_types.h        // Common type definitions
  ├── mylib_utils.h        // Utility functions
  ├── mylib_list.h         // Linked list implementation
  ├── mylib_tree.h         // Tree implementation
  └── src/
      ├── mylib.c
      ├── mylib_utils.c
      ├── mylib_list.c
      └── mylib_tree.c

// Users include:
#include <mylib.h>         // Gets all public APIs

// Or specific modules:
#include <mylib_list.h>    // Just lists`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Simple Header with Function Declarations',
      code: `// calculator.h
#ifndef CALCULATOR_H
#define CALCULATOR_H

// Function declarations (prototypes)
int add(int a, int b);
int subtract(int a, int b);
int multiply(int a, int b);
int divide(int a, int b);

#endif

// Main file shows how it's used
#include <stdio.h>
#include "calculator.h"

int main() {
    printf("=== Using Header with Declarations ===\\n");
    
    int result1 = add(10, 5);
    printf("10 + 5 = %d\\n", result1);
    
    int result2 = multiply(4, 7);
    printf("4 * 7 = %d\\n", result2);
    
    return 0;
}

// calculator.c - implementation (not shown in one file example)
// Would have: int add(int a, int b) { return a + b; } etc`,
      explanation: [
        'Header declares function signatures only',
        'Clients know what functions exist and their parameters',
        'Implementation details in .c file (not visible)',
        'Header guard prevents double-inclusion'
      ],
      output: `=== Using Header with Declarations ===
10 + 5 = 15
4 * 7 = 28`
    },

    {
      example: 'Example 2: Header with Struct Definition',
      code: `// person.h
#ifndef PERSON_H
#define PERSON_H

// Type definition in header
typedef struct {
    int id;
    char name[100];
    int age;
} Person;

// Functions operating on that type
Person create_person(int id, const char *name, int age);
void display_person(const Person *p);
int get_years_until_retirement(const Person *p);

#endif

// Usage:
#include <stdio.h>
#include <string.h>
#include "person.h"

Person create_person(int id, const char *name, int age) {
    Person p;
    p.id = id;
    strcpy(p.name, name);
    p.age = age;
    return p;
}

void display_person(const Person *p) {
    printf("Person(id=%d, name=%s, age=%d)\\n", p->id, p->name, p->age);
}

int get_years_until_retirement(const Person *p) {
    return p->age >= 65 ? 0 : 65 - p->age;
}

int main() {
    printf("=== Header with Struct ===\\n");
    
    Person alice = create_person(1, "Alice", 30);
    display_person(&alice);
    
    printf("Years to retirement: %d\\n", get_years_until_retirement(&alice));
    
    return 0;
}`,
      explanation: [
        'Struct definition in header - available to users',
        'Functions in header declare their interface',
        'Users can create Person instances using the struct',
        'Implementation details (how functions work) hidden in .c'
      ],
      output: `=== Header with Struct ===
Person(id=1, name=Alice, age=30)
Years to retirement: 35`
    },

    {
      example: 'Example 3: Header with Constants and Macros',
      code: `// config.h
#ifndef CONFIG_H
#define CONFIG_H

// Configuration constants
#define MAX_USERS 1000
#define MAX_NAME_LENGTH 100
#define VERSION "1.0.0"

// Useful macros
#define MIN(a, b) ((a) < (b) ? (a) : (b))
#define MAX(a, b) ((a) > (b) ? (a) : (b))

// Status codes
#define SUCCESS 0
#define ERROR_NULL_POINTER 1
#define ERROR_OUT_OF_MEMORY 2
#define ERROR_INVALID_ARG 3

#endif

// Usage throughout project:
#include <stdio.h>
#include "config.h"

typedef struct {
    char names[MAX_USERS][MAX_NAME_LENGTH];
    int count;
} UserList;

int main() {
    printf("=== Header with Configuration ===\\n");
    printf("Version: %s\\n", VERSION);
    printf("Max users: %d\\n", MAX_USERS);
    
    int a = 15, b = 23;
    printf("MIN(%d, %d) = %d\\n", a, b, MIN(a, b));
    printf("MAX(%d, %d) = %d\\n", a, b, MAX(a, b));
    
    return SUCCESS;  // Returns 0
}`,
      explanation: [
        'Header defines project-wide configuration',
        'Constants available to all files that include header',
        'Macros for utilities and status codes',
        'Single source of truth for constants'
      ],
      output: `=== Header with Configuration ===
Version: 1.0.0
Max users: 1000
MIN(15, 23) = 15
MAX(15, 23) = 23`
    },

    {
      example: 'Example 4: Header with Forward Declarations',
      code: `// window.h - minimal dependencies
#ifndef WINDOW_H
#define WINDOW_H

// Forward declarations - just say types exist
struct Graphics;
struct Input;
struct Scene;

// Actual type definition
typedef struct {
    int width;
    int height;
    struct Graphics *graphics;   // OK - pointer with forward decl
    struct Input *input;
    struct Scene *scene;
} Window;

// Function declarations
Window* create_window(int w, int h);
void render_window(Window *w);
void destroy_window(Window *w);

#endif

// graphics.h - other headers
// #ifndef GRAPHICS_H
// struct Graphics { ... };
// #endif

// window.c - implementation can #include full headers
#include "window.h"
#include "graphics.h"
#include "input.h"
#include "scene.h"

Window* create_window(int w, int h) {
    Window *win = malloc(sizeof(Window));
    win->width = w;
    win->height = h;
    // ... initialization
    return win;
}`,
      explanation: [
        'Forward declarations minimize header dependencies',
        'Clients only see what they need to see',
        'Implementation file includes full headers',
        'Faster compilation with fewer dependencies'
      ],
      output: '(No output - architectural example)'
    }
  ],

  realWorldApplications: `Header files are fundamental to organizing C codebases. The C standard library's organization (stdio.h, stdlib.h, math.h) is essentially a collection of headers exposing standard functions. Large projects like the Linux kernel use headers extensively to organize thousands of files. Graphics APIs like OpenGL expose all functionality through headers (gl.h, glext.h). Database libraries like SQLite provide header files defining the C interface. Operating systems use headers for system call definitions. The POSIX standard defines itself through headers (unistd.h, sys/socket.h, etc.). Professional libraries following API design practices carefully craft headers to expose stable interfaces while hiding implementation. Understanding header design is essential for writing maintainable, scalable C code and collaborating effectively on large projects. Good header discipline enables code reuse across projects and enables teams to work independently on different modules.`
};
