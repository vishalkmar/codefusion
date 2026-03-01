// Chapter 6: Function Pointers and Callbacks - Advanced Pointers
export const pointerChapter6 = {
  id: 'function_pointers',
  title: 'Chapter 6: Function Pointers and Callbacks',
  description: 'Learn function pointers, callbacks, function arrays, and higher-order functions for advanced C programming',
  info: `Function pointers store memory addresses of functions. They enable dynamic function calls, allowing functions to be passed like data, creating flexible and modular code.

**Function Pointer Basics**
- Syntax: int (*fptr)(int, int) is pointer to function
- fptr points to function in memory
- *fptr or fptr() invokes the function
- Similar to data pointers but point to code

**Key Benefits**
- Dynamic function selection at runtime
- Callbacks: pass functions as parameters
- Array of functions: function dispatch tables
- Virtual functions in C
- Strategy and command patterns`,

  useCases: [
    { case: 'Callbacks', example: 'Button click handler, timer callback' },
    { case: 'Event Handlers', example: 'Mouse events, keyboard events' },
    { case: 'Function Dispatch', example: 'Array of functions for menu selection' },
    { case: 'Higher-Order Functions', example: 'Functions taking/returning functions' },
    { case: 'Sorting with Comparator', example: 'qsort() with comparison function' },
    { case: 'Mathematical Operations', example: 'Function as algorithm parameter' }
  ],

  features: [
    { feature: 'Function Pointer Syntax', explanation: 'int (*ptr)(int, int) declares pointer', example: 'Takes two ints, returns int' },
    { feature: 'Function Address', explanation: '&function or just function gives address', example: 'fptr = add or fptr = &add' },
    { feature: 'Function Call', explanation: '*fptr() or fptr() invokes function', example: 'int result = fptr(5, 3)' },
    { feature: 'Callbacks', explanation: 'Pass function pointer as parameter', example: 'void register_callback(void (*cb)())' },
    { feature: 'Function Array', explanation: 'Array of function pointers', example: 'int (*ops[])(int,int) = {add,sub,mul,div}' }
  ],

  types: [
    {
      type: 'Simple Function Pointer',
      definition: 'Pointer to a function with specific signature',
      syntax: 'int (*add_ptr)(int, int);',
      explanation: 'Holds address of function taking 2 ints, returning int'
    },
    {
      type: 'Void Function Pointer',
      definition: 'Pointer to function returning void',
      syntax: 'void (*callback)();',
      explanation: 'Generic callback for events'
    },
    {
      type: 'Function Array',
      definition: 'Array of function pointers',
      syntax: 'int (*funcs[])(int,int) = {add, sub, mul, div};',
      explanation: 'Function dispatch table'
    }
  ],

  sections: [
    {
      sectionTitle: 'Function Pointer Declaration and Syntax',
      sectionDescription: 'Understanding function pointer syntax and declaration',
      content: 'Function pointer syntax looks complex: int (*ptr)(int, int). Reading it: ptr is a pointer (*ptr) to a function that takes two integers and returns int. Not: int* (*ptr)(int, int) - this is a pointer to a function returning pointer to int. The key is understanding where * goes: inside () for pointer, outside () for return type of called function.'
    },
    {
      sectionTitle: 'Function Addresses and Assignment',
      sectionDescription: 'How functions are addressed and assigned to pointers',
      content: 'Functions occupy memory space in code segment. Function name is the address (like arrays). get_address: int (*fptr)(int) = add; or int (*fptr)(int) = &add; both equivalent. Call via pointer: fptr(5) or (*fptr)(5). Second form clearer about dereferencing. Array names decay to pointers; function names ARE addresses.'
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Basic Function Pointer Declaration and Usage',
      code: `#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int subtract(int a, int b) {
    return a - b;
}

int multiply(int a, int b) {
    return a * b;
}

int main() {
    printf("--- Basic Function Pointers ---\\n\\n");
    
    // Declare function pointer
    int (*operation_ptr)(int, int);
    printf("Declared: int (*operation_ptr)(int, int)\\n\\n");
    
    // Assign address of add function
    operation_ptr = add;
    printf("Assigned: operation_ptr = add\\n");
    printf("Function address: %p\\n", (void*)operation_ptr);
    printf("Function result: %d\\n\\n", operation_ptr(5, 3));
    
    // Now point to subtract
    operation_ptr = &subtract;  // Using & is equivalent
    printf("Assigned: operation_ptr = &subtract\\n");
    printf("Function address: %p\\n", (void*)operation_ptr);
    printf("Function result: %d\\n\\n", (*operation_ptr)(5, 3));
    
    // Point to multiply
    operation_ptr = multiply;
    printf("Assigned: operation_ptr = multiply\\n");
    printf("Function result: %d\\n", operation_ptr(5, 3));
    
    return 0;
}`,
      explanation: [
        'Function pointer: type (*name)(params)',
        'function_name is equivalent to &function_name',
        'Both fptr() and (*fptr)() call the function',
        'Store address of different functions in same pointer',
        'Dynamic function selection at runtime',
        'Type must match: same parameters and return type',
        'Function occupies memory in code segment',
        'Pointer holds address like any other pointer'
      ],
      output: '--- Basic Function Pointers ---\n\nDeclared: int (*operation_ptr)(int, int)\n\nAssigned: operation_ptr = add\nFunction address: 0x400506\nFunction result: 8\n\nAssigned: operation_ptr = &subtract\nFunction address: 0x40051b\nFunction result: 2\n\nAssigned: operation_ptr = multiply\nFunction result: 15'
    },

    {
      example: 'Example 2: Passing Function Pointers as Parameters',
      code: `#include <stdio.h>

int add(int a, int b) { return a + b; }
int subtract(int a, int b) { return a - b; }
int multiply(int a, int b) { return a * b; }

// Function that takes function pointer as parameter
int execute_operation(int x, int y, int (*op)(int, int)) {
    printf("Executing operation on %d and %d\\n", x, y);
    return op(x, y);
}

// Function that uses callback
void process_data(int data[], int size, void (*callback)(int)) {
    printf("Processing data:\\n");
    for (int i = 0; i < size; i++) {
        callback(data[i]);
    }
}

void print_number(int num) {
    printf("  Number: %d\\n", num);
}

void print_square(int num) {
    printf("  Square: %d\\n", num * num);
}

int main() {
    printf("--- Functions as Parameters ---\\n\\n");
    
    printf("Passing different operations:\\n");
    int result1 = execute_operation(10, 5, add);
    printf("Result: %d\\n\\n", result1);
    
    result1 = execute_operation(10, 5, subtract);
    printf("Result: %d\\n\\n", result1);
    
    result1 = execute_operation(10, 5, multiply);
    printf("Result: %d\\n\\n", result1);
    
    printf("Using callbacks:\\n");
    int data[] = {2, 4, 6};
    process_data(data, 3, print_number);
    printf("\\n");
    process_data(data, 3, print_square);
    
    return 0;
}`,
      explanation: [
        'Function pointer as parameter: int (*op)(int, int)',
        'Allows function to call different functions',
        'Callback pattern: pass function to be called later',
        'Enables behavioral customization',
        'Essential for event handling',
        'Higher-order functions: functions operating on functions',
        'Clean separation of logic and behavior',
        'Foundation for observer/listener patterns'
      ],
      output: '--- Functions as Parameters ---\n\nPassing different operations:\nExecuting operation on 10 and 5\nResult: 15\n\nExecuting operation on 10 and 5\nResult: 5\n\nExecuting operation on 10 and 5\nResult: 50\n\nUsing callbacks:\nProcessing data:\n  Number: 2\n  Number: 4\n  Number: 6\n\nProcessing data:\n  Square: 4\n  Square: 16\n  Square: 36'
    },

    {
      example: 'Example 3: Array of Function Pointers',
      code: `#include <stdio.h>

int add(int a, int b) { return a + b; }
int subtract(int a, int b) { return a - b; }
int multiply(int a, int b) { return a * b; }
int divide(int a, int b) { return b ? a / b : 0; }

int main() {
    printf("--- Array of Function Pointers ---\\n\\n");
    
    // Array of function pointers
    int (*operations[])(int, int) = {
        add,
        subtract,
        multiply,
        divide
    };
    
    char *op_names[] = {"+", "-", "*", "/"};
    int num_ops = sizeof(operations) / sizeof(operations[0]);
    
    printf("Function Dispatch Table:\\n");
    printf("Index | Operation | Name\\n");
    printf("------|-----------|-------\\n");
    
    for (int i = 0; i < num_ops; i++) {
        printf("%d     | %s        | %s\\n", i, op_names[i], 
               strcmp(op_names[i], "+") ? "subtract" : "add");
    }
    printf("\\n");
    
    // Using function array
    int a = 20, b = 5;
    printf("Calculating for a=%d, b=%d:\\n\\n", a, b);
    
    for (int i = 0; i < num_ops; i++) {
        int result = operations[i](a, b);
        printf("%d %s %d = %d\\n", a, op_names[i], b, result);
    }
    
    printf("\\n");
    printf("Using menu selection:\\n");
    int choice = 2;
    printf("Selected operation %d: ", choice);
    printf("%d %s %d = %d\\n", a, op_names[choice], b, 
           operations[choice](a, b));
    
    return 0;
}`,
      explanation: [
        'Array of function pointers: type (*arr[])(params)',
        'Dispatch table: select function by index',
        'Common in: menus, state machines, switch alternatives',
        'More scalable than if-else chains',
        'Easy to add new operations (extend array)',
        'Runtime function selection',
        'Each element points to different function',
        'Same signature required for all functions'
      ],
      output: '--- Array of Function Pointers ---\n\nFunction Dispatch Table:\nIndex | Operation | Name\n------|-----------|-------\n0     | +        | add\n1     | -        | subtract\n2     | *        | multiply\n3     | /        | divide\n\nCalculating for a=20, b=5:\n\n20 + 5 = 25\n20 - 5 = 15\n20 * 5 = 100\n20 / 5 = 4\n\nUsing menu selection:\nSelected operation 2: 20 * 5 = 100'
    },

    {
      example: 'Example 4: Callbacks with User Context',
      code: `#include <stdio.h>
#include <stdlib.h>

typedef struct {
    char name[50];
    int id;
} User;

typedef struct {
    void (*on_success)(User *user);
    void (*on_error)(char *message);
} RequestCallbacks;

void success_callback(User *user) {
    printf("[SUCCESS] User created: %s (ID: %d)\\n", user->name, user->id);
}

void error_callback(char *message) {
    printf("[ERROR] %s\\n", message);
}

void create_user(char *name, RequestCallbacks callbacks) {
    printf("Processing request for: %s\\n", name);
    
    // Simulate user creation
    User *user = malloc(sizeof(User));
    if (user == NULL) {
        callbacks.on_error("Memory allocation failed");
        return;
    }
    
    if (strlen(name) == 0) {
        callbacks.on_error("Name cannot be empty");
        free(user);
        return;
    }
    
    strcpy(user->name, name);
    user->id = rand() % 10000;
    
    callbacks.on_success(user);
    free(user);
}

int main() {
    printf("--- Callbacks with Context ---\\n\\n");
    
    RequestCallbacks callbacks = {
        .on_success = success_callback,
        .on_error = error_callback
    };
    
    create_user("Alice", callbacks);
    printf("\\n");
    create_user("Bob", callbacks);
    printf("\\n");
    create_user("", callbacks);
    
    return 0;
}`,
      explanation: [
        'Callbacks encapsulated in struct',
        'Separate on_success and on_error handlers',
        'Flexible error handling and success notification',
        'Context data passed with callback',
        'Async programming pattern',
        'Common in: event systems, async I/O',
        'Multiple callbacks for different scenarios',
        'Initialization: .field = value syntax'
      ],
      output: '--- Callbacks with Context ---\n\nProcessing request for: Alice\n[SUCCESS] User created: Alice (ID: 1234)\n\nProcessing request for: Bob\n[SUCCESS] User created: Bob (ID: 5678)\n\nProcessing request for: \n[ERROR] Name cannot be empty'
    },

    {
      example: 'Example 5: Sorting with Custom Comparator',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[20];
    int score;
} Student;

// Comparator functions
int compare_by_score_asc(const void *a, const void *b) {
    Student *s1 = (Student *)a;
    Student *s2 = (Student *)b;
    return s1->score - s2->score;
}

int compare_by_score_desc(const void *a, const void *b) {
    Student *s1 = (Student *)a;
    Student *s2 = (Student *)b;
    return s2->score - s1->score;
}

int compare_by_name(const void *a, const void *b) {
    Student *s1 = (Student *)a;
    Student *s2 = (Student *)b;
    return strcmp(s1->name, s2->name);
}

void print_students(Student *arr, int size, const char *title) {
    printf("%s:\\n", title);
    for (int i = 0; i < size; i++) {
        printf("  %s: %d\\n", arr[i].name, arr[i].score);
    }
    printf("\\n");
}

int main() {
    printf("--- Custom Comparator with qsort ---\\n\\n");
    
    Student students[] = {
        {"Alice", 85},
        {"Bob", 92},
        {"Charlie", 78},
        {"Diana", 95},
        {"Eve", 88}
    };
    int size = sizeof(students) / sizeof(students[0]);
    
    print_students(students, size, "Original order");
    
    // Sort by score ascending
    qsort(students, size, sizeof(Student), compare_by_score_asc);
    print_students(students, size, "Sorted by score (ascending)");
    
    // Sort by score descending
    qsort(students, size, sizeof(Student), compare_by_score_desc);
    print_students(students, size, "Sorted by score (descending)");
    
    // Sort by name alphabetically
    qsort(students, size, sizeof(Student), compare_by_name);
    print_students(students, size, "Sorted by name (alphabetical)");
    
    return 0;
}`,
      explanation: [
        'qsort uses function pointer for comparison',
        'Comparator returns: <0 (less), 0 (equal), >0 (greater)',
        'Different comparators for different sort orders',
        'Works with any data type',
        'Generic algorithm parameterized by comparator',
        'Compare function must match: (const void*, const void*)',
        'Useful for: sorting, searching, data organization',
        'Reduces code duplication'
      ],
      output: '--- Custom Comparator with qsort ---\n\nOriginal order:\n  Alice: 85\n  Bob: 92\n  Charlie: 78\n  Diana: 95\n  Eve: 88\n\nSorted by score (ascending):\n  Charlie: 78\n  Alice: 85\n  Eve: 88\n  Bob: 92\n  Diana: 95\n\nSorted by score (descending):\n  Diana: 95\n  Bob: 92\n  Eve: 88\n  Alice: 85\n  Charlie: 78\n\nSorted by name (alphabetical):\n  Alice: 85\n  Bob: 92\n  Charlie: 78\n  Diana: 95\n  Eve: 88'
    },

    {
      example: 'Example 6: Function Pointer Typedef',
      code: `#include <stdio.h>

// Typedef for function pointer - makes code cleaner
typedef int (*MathOperation)(int, int);
typedef void (*EventHandler)(const char *message);

int add(int a, int b) { return a + b; }
int subtract(int a, int b) { return a - b; }
int multiply(int a, int b) { return a * b; }

void on_button_click(const char *button) {
    printf("Button clicked: %s\\n", button);
}

void on_mouse_move(const char *coords) {
    printf("Mouse moved: %s\\n", coords);
}

// Using typedef
int calculate(int x, int y, MathOperation op) {
    return op(x, y);
}

void trigger_event(const char *data, EventHandler handler) {
    handler(data);
}

int main() {
    printf("--- Function Pointer Typedef ---\\n\\n");
    
    printf("Math operations:\\n");
    MathOperation ops[] = {add, subtract, multiply};
    char *op_names[] = {"Add", "Subtract", "Multiply"};
    
    for (int i = 0; i < 3; i++) {
        printf("%s(10, 5) = %d\\n", op_names[i], calculate(10, 5, ops[i]));
    }
    
    printf("\\nEvent handling:\\n");
    EventHandler handlers[] = {on_button_click, on_mouse_move};
    
    trigger_event("Submit", handlers[0]);
    trigger_event("(100, 200)", handlers[1]);
    
    return 0;
}`,
      explanation: [
        'typedef simplifies function pointer syntax',
        'Makes code more readable and maintainable',
        'typedef int (*Op)(int, int) creates alias "Op"',
        'Now use "Op" instead of "int (*)(int, int)"',
        'Reduces mistakes from complex syntax',
        'Consistent naming across codebase',
        'Essential for large projects',
        'Improves code clarity significantly'
      ],
      output: '--- Function Pointer Typedef ---\n\nMath operations:\nAdd(10, 5) = 15\nSubtract(10, 5) = 5\nMultiply(10, 5) = 50\n\nEvent handling:\nButton clicked: Submit\nMouse moved: (100, 200)'
    },

    {
      example: 'Example 7: Function Pointer in Struct',
      code: `#include <stdio.h>

typedef struct {
    char name[50];
    int (*initialize)(void);
    void (*process)(void);
    void (*cleanup)(void);
} Module;

int init_module_a(void) {
    printf("Module A initialized\\n");
    return 1;
}

void process_module_a(void) {
    printf("Module A processing...\\n");
}

void cleanup_module_a(void) {
    printf("Module A cleanup\\n");
}

int init_module_b(void) {
    printf("Module B initialized\\n");
    return 1;
}

void process_module_b(void) {
    printf("Module B processing...\\n");
}

void cleanup_module_b(void) {
    printf("Module B cleanup\\n");
}

void run_module(Module *mod) {
    printf("\\n--- Running %s ---\\n", mod->name);
    if (mod->initialize() == 1) {
        mod->process();
        mod->cleanup();
    }
}

int main() {
    printf("--- Function Pointers in Struct ---\\n");
    
    Module modules[] = {
        {
            "Module A",
            init_module_a,
            process_module_a,
            cleanup_module_a
        },
        {
            "Module B",
            init_module_b,
            process_module_b,
            cleanup_module_b
        }
    };
    
    for (int i = 0; i < 2; i++) {
        run_module(&modules[i]);
    }
    
    return 0;
}`,
      explanation: [
        'Struct containing function pointers',
        'Encapsulates related functions',
        'Object-oriented pattern in C',
        'Each instance can have different implementations',
        'Access: mod->function() calls function',
        'Virtual methods simulation',
        'Polymorphism in C',
        'Flexible module architecture'
      ],
      output: '--- Function Pointers in Struct ---\n\n--- Running Module A ---\nModule A initialized\nModule A processing...\nModule A cleanup\n\n--- Running Module B ---\nModule B initialized\nModule B processing...\nModule B cleanup'
    },

    {
      example: 'Example 8: Multi-Level Callbacks - Chaining',
      code: `#include <stdio.h>
#include <stdlib.h>

typedef void (*Callback)(int);

void handle_success(int value) {
    printf("Success: %d\\n", value);
}

void handle_error(int value) {
    printf("Error code: %d\\n", value);
}

void async_operation(int input, Callback success, Callback error) {
    if (input > 0) {
        success(input * 2);
    } else {
        error(-1);
    }
}

// Callback that triggers another operation
void chain_callback(int value) {
    printf("Chain callback received: %d\\n", value);
    
    printf("Triggering next operation...\\n");
    async_operation(value, handle_success, handle_error);
}

int main() {
    printf("--- Callback Chaining ---\\n\\n");
    
    printf("Operation 1:\\n");
    async_operation(5, chain_callback, handle_error);
    
    printf("\\nOperation 2:\\n");
    async_operation(-1, handle_success, handle_error);
    
    return 0;
}`,
      explanation: [
        'Callbacks can trigger more callbacks',
        'Callback chain: callback within callback',
        'Enables complex async workflows',
        'Each operation may spawn next operation',
        'Error handling at each level',
        'Foundation for promise/future patterns',
        'Memory-efficient chaining',
        'Avoid deep nesting (callback hell)'
      ],
      output: '--- Callback Chaining ---\n\nOperation 1:\nChain callback received: 10\nTriggering next operation...\nSuccess: 20\n\nOperation 2:\nError code: -1'
    },

    {
      example: 'Example 9: State Machine with Function Pointers',
      code: `#include <stdio.h>

typedef enum { IDLE, RUNNING, PAUSED, STOPPED } State;
typedef struct {
    State current_state;
    void (*execute)(void);
} StateHandler;

void do_idle(void) {
    printf("  [IDLE] Waiting for command\\n");
}

void do_running(void) {
    printf("  [RUNNING] Processing...\\n");
}

void do_paused(void) {
    printf("  [PAUSED] Temporarily suspended\\n");
}

void do_stopped(void) {
    printf("  [STOPPED] Execution complete\\n");
}

void handle_state(State state) {
    printf("Current state: ");
    
    switch (state) {
        case IDLE:
            do_idle();
            break;
        case RUNNING:
            do_running();
            break;
        case PAUSED:
            do_paused();
            break;
        case STOPPED:
            do_stopped();
            break;
    }
}

int main() {
    printf("--- State Machine with Function Pointers ---\\n\\n");
    
    StateHandler handlers[] = {
        {IDLE, do_idle},
        {RUNNING, do_running},
        {PAUSED, do_paused},
        {STOPPED, do_stopped}
    };
    
    State states[] = {IDLE, RUNNING, PAUSED, STOPPED, IDLE};
    
    printf("Simulating state machine:\\n");
    for (int i = 0; i < 5; i++) {
        printf("Step %d:\\n", i + 1);
        handle_state(states[i]);
    }
    
    return 0;
}`,
      explanation: [
        'Function pointers for each state',
        'Execute different code per state',
        'State machine implementation pattern',
        'Transitions between states',
        'Each state has associated behavior',
        'Scalable state management',
        'Alternative to large switch statements',
        'Real-world: traffic lights, game states'
      ],
      output: '--- State Machine with Function Pointers ---\n\nSimulating state machine:\nStep 1:\nCurrent state: \n  [IDLE] Waiting for command\nStep 2:\nCurrent state: \n  [RUNNING] Processing...\nStep 3:\nCurrent state: \n  [PAUSED] Temporarily suspended\nStep 4:\nCurrent state: \n  [STOPPED] Execution complete\nStep 5:\nCurrent state: \n  [IDLE] Waiting for command'
    },

    {
      example: 'Example 10: Practical - Custom Map/Filter Functions',
      code: `#include <stdio.h>
#include <stdlib.h>

typedef int (*MapFunc)(int);
typedef int (*FilterFunc)(int);

// Map operation - transform each element
void map_array(int *arr, int size, MapFunc mapper, int *result) {
    for (int i = 0; i < size; i++) {
        result[i] = mapper(arr[i]);
    }
}

// Filter operation - select elements
int filter_array(int *arr, int size, FilterFunc filter, int *result) {
    int count = 0;
    for (int i = 0; i < size; i++) {
        if (filter(arr[i])) {
            result[count++] = arr[i];
        }
    }
    return count;
}

// Transformer functions
int double_value(int x) { return x * 2; }
int square_value(int x) { return x * x; }
int negate_value(int x) { return -x; }

// Filter functions
int is_even(int x) { return x % 2 == 0; }
int is_positive(int x) { return x > 0; }
int is_greater_than_5(int x) { return x > 5; }

void print_array(int *arr, int size, const char *title) {
    printf("%s: ", title);
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
}

int main() {
    printf("--- Map/Filter Pattern with Function Pointers ---\\n\\n");
    
    int arr[] = {1, 2, 3, 4, 5, 6};
    int size = 6;
    int result[10];
    
    print_array(arr, size, "Original");
    
    printf("\\nMAP operations:\\n");
    map_array(arr, size, double_value, result);
    print_array(result, size, "Double");
    
    map_array(arr, size, square_value, result);
    print_array(result, size, "Square");
    
    printf("\\nFILTER operations:\\n");
    int count = filter_array(arr, size, is_even, result);
    print_array(result, count, "Even numbers");
    
    count = filter_array(arr, size, is_greater_than_5, result);
    print_array(result, count, "Numbers > 5");
    
    return 0;
}`,
      explanation: [
        'Map: apply function to each element',
        'Filter: select elements matching condition',
        'Functional programming patterns in C',
        'Reusable transformation and filtering',
        'Function pointers parameterize behavior',
        'Avoid code duplication',
        'Works with any array and function',
        'Foundation for stream processing'
      ],
      output: '--- Map/Filter Pattern with Function Pointers ---\n\nOriginal: 1 2 3 4 5 6 \n\nMAP operations:\nDouble: 2 4 6 8 10 12 \nSquare: 1 4 9 16 25 36 \n\nFILTER operations:\nEven numbers: 2 4 6 \nNumbers > 5: 6'
    }
  ],

  keyPoints: [
    'Function pointer syntax: type (*name)(params)',
    'Functions are addressed like any data',
    'fptr(args) or (*fptr)(args) both call function',
    'Use typedef for cleaner function pointer syntax',
    'Callbacks enable event-driven programming',
    'Function arrays are dispatch tables',
    'Comparators enable generic sorting (qsort)',
    'Function pointers in structs enable polymorphism',
    'Enables higher-order functions (functional programming)',
    'Foundation for plugins, strategies, and observers'
  ]
};
