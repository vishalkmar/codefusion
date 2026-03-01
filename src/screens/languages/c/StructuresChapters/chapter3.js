// Chapter 3: Struct Pointers - Advanced Memory Management and Dynamic Allocation

export const structureChapter3 = {
  id: 'struct_pointers',
  title: 'Chapter 3: Struct Pointers - From Stack to Heap, Dynamic Allocation and Function Passing',
  info: `Struct pointers enable advanced memory management patterns. A pointer to struct holds the memory address of a struct, not the struct data itself. This allows:

1. Dynamic Allocation - Create structs at runtime with malloc()
2. Function Passing - Pass struct by reference (memory address) instead of copying entire struct
3. Linked Data Structures - Create chains: linked lists, trees, graphs where each node points to next
4. Memory Efficiency - Pass pointer (8 bytes on 64-bit) instead of copying large struct
5. Object Life Extension - Dynamically allocated structs live until freed with free()

Pointer vs Direct:
Stack (Direct Struct):
  struct Employee emp;  // Created on stack, auto-destroyed when scope ends
  Size: Fixed, limited by stack
  
Heap (Dynamic Struct):
  struct Employee *emp = malloc(sizeof(struct Employee));  // Allocated on heap
  Size: Large heap available, manual lifetime control with free()

Arrow Operator vs Dot:
  emp.salary = 50000;      // Direct struct: use dot operator
  emp->salary = 50000;     // Pointer to struct: use arrow operator (same as (*emp).salary)

Memory Layout:
  struct Employee *ptr;    // 8 bytes on 64-bit (stores address)
  struct Employee emp;     // e.g., 100 bytes (actual data)
  ptr = &emp;              // ptr holds address of emp
  (*ptr).name and ptr->name are identical

Key Principle:
Arrow operator (->) is syntactic sugar for dereference:
  ptr->field   equals   (*ptr).field   equals   (&ptr[0])->field`,
  useCases: [
    { case: 'Dynamic Node Creation', example: 'struct Node *node = malloc(sizeof(struct Node)); Create linked list nodes at runtime' },
    { case: 'Linked Lists', example: 'struct Node { data, *next }; Build chains where each node points to next' },
    { case: 'Tree Structures', example: 'struct TreeNode { data, *left, *right }; Binary search trees, expression trees' },
    { case: 'Function Parameters', example: 'void updateEmployee(struct Employee *emp) { emp->salary = ...; } Modify struct in caller' },
    { case: 'Database Records', example: 'struct Record *records = malloc(n * sizeof(struct Record)); Dynamic arrays' },
    { case: 'Graph Algorithms', example: 'struct Vertex { data, *neighbors[]; }; Store adjacency relationships' }
  ],
  features: [
    { feature: 'Pointer Declaration', example: 'struct Employee *ptr; Declare pointer to Employee struct' },
    { feature: 'Arrow Operator', example: 'ptr->salary = 50000; Access struct member through pointer' },
    { feature: 'Dynamic Allocation', example: 'malloc(sizeof(struct Employee)); Allocate memory on heap at runtime' },
    { feature: 'Free Memory', example: 'free(ptr); Deallocate heap memory, prevent memory leak' },
    { feature: 'Function by Reference', example: 'void modify(struct Node *node); Pass pointer, changes affect caller' },
    { feature: 'Pointer Arithmetic', example: 'ptr++, ptr[i]; Move pointer through array of structs' }
  ],
  tricks: [
    {
      trick: 'Always check malloc() return - could be NULL if memory exhausted',
      description: 'malloc() returns NULL if allocation fails. Using NULL pointer causes crash. ALWAYS check before using.',
      example: `#include <stdio.h>
#include <stdlib.h>

struct Employee {
    int id;
    char name[30];
    float salary;
};

int main() {
    // WRONG - doesn't check for NULL
    // struct Employee *emp = malloc(sizeof(struct Employee));
    // emp->id = 1;  // CRASH if malloc() failed!
    
    // CORRECT - check for NULL
    struct Employee *emp = malloc(sizeof(struct Employee));
    
    if (emp == NULL) {
        printf("Memory allocation failed!\\n");
        return 1;  // Exit with error
    }
    
    // Now safe to use
    emp->id = 101;
    emp->salary = 50000;
    
    printf("Employee ID: %d, Salary: %.0f\\n", emp->id, emp->salary);
    
    free(emp);  // Don't forget to free!
    emp = NULL;  // Optional but good practice
    
    return 0;
}`
    },
    {
      trick: 'Important: After free(), set pointer to NULL to avoid use-after-free bugs',
      description: 'free() deallocates memory but pointer still holds old address. Setting to NULL prevents accidental use',
      example: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
};

int main() {
    struct Node *node = malloc(sizeof(struct Node));
    node->data = 42;
    
    free(node);
    // node now points to freed memory - DON'T USE!
    
    // WRONG - crash!
    // printf("%d\\n", node->data);  // Undefined behavior!
    
    // CORRECT - set to NULL after free
    node = NULL;
    
    // Now safe to check
    if (node == NULL) {
        printf("Node is NULL\\n");
    }
    
    // Safe to free NULL (does nothing)
    free(node);  // No error, just returns
    
    return 0;
}`
    },
    {
      trick: 'Difference between & and * - confuse them and code breaks',
      description: '& returns address (pointer), * dereferences pointer to access value. Also *ptr and (*ptr) with parentheses matter',
      example: `#include <stdio.h>

struct Point {
    int x, y;
};

int main() {
    struct Point p = {10, 20};
    
    // & operator: get address
    struct Point *ptr = &p;  // ptr points to p
    printf("Address of p: %p\\n", (void *)&p);
    printf("Value of ptr: %p\\n", (void *)ptr);  // Same as above
    
    // * operator: dereference (access value through pointer)
    printf("p.x = %d\\n", p.x);
    printf("(*ptr).x = %d\\n", (*ptr).x);  // Dereference: access through pointer
    printf("ptr->x = %d\\n", ptr->x);  // Arrow: syntactic sugar for (*ptr).x
    
    // Address vs value confusion
    struct Point *ptr2 = ptr;      // ptr2 points to same location
    struct Point p2 = *ptr;        // p2 is COPY of dereferenced struct
    
    printf("\\nptr == ptr2: %d (same address)\\n", ptr == ptr2 ? 1 : 0);
    printf("p == p2: %d (same values)\\n", p.x == p2.x && p.y == p2.y ? 1 : 0);
    
    return 0;
}`
    },
    {
      trick: 'When passing struct to function: use pointer to avoid copying large struct',
      description: 'Passing struct by value copies entire struct (slow, memory waste). Passing pointer by reference (fast, safe)',
      example: `#include <stdio.h>

struct BigData {
    int id;
    char name[100];
    float data[100];
};  // Large struct - 500+ bytes

// WRONG - inefficient! Copies entire struct
void processBad(struct BigData b) {
    b.id = 999;  // Changes local copy only
}

// CORRECT - efficient! Passes pointer (8 bytes)
void processGood(struct BigData *b) {
    b->id = 999;  // Changes original struct
}

int main() {
    struct BigData data = {1, "Test", {}};
    
    processBad(data);      // Copies 500+ bytes
    printf("After processBad: %d\\n", data.id);  // Still 1!
    
    processGood(&data);    // Passes 8-byte pointer
    printf("After processGood: %d\\n", data.id);  // Changed to 999!
    
    return 0;
}`
    },
    {
      trick: 'Array of pointers to structs vs array of structs - very different!',
      description: 'struct Node nodes[10] = array of 10 nodes. struct Node *nodes[10] = array of 10 pointers (need malloc each)',
      example: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
};

int main() {
    printf("Array of Structs vs Array of Pointers\\n\\n");
    
    // Array of structs - automatic, fixed size
    struct Node nodes[3];  // 3 nodes created, ready to use
    nodes[0].data = 10;
    nodes[1].data = 20;
    nodes[2].data = 30;
    printf("Direct array: %d, %d, %d\\n", nodes[0].data, nodes[1].data, nodes[2].data);
    
    // Array of pointers - need to allocate each
    struct Node *pnodes[3];  // 3 pointers, NOT nodes
    for (int i = 0; i < 3; i++) {
        pnodes[i] = malloc(sizeof(struct Node));  // MUST allocate each
        pnodes[i]->data = (i+1) * 10;
    }
    printf("Pointer array: %d, %d, %d\\n", pnodes[0]->data, pnodes[1]->data, pnodes[2]->data);
    
    // Must free each allocated node
    for (int i = 0; i < 3; i++) {
        free(pnodes[i]);
    }
    
    return 0;
}`
    }
  ],
  codeExamples: [
    {
      example: 'Example 1: Basic Pointer to Struct - Declaration and Access',
      code: `#include <stdio.h>
#include <string.h>

struct Student {
    int roll;
    char name[40];
    float gpa;
};

int main() {
    // Create struct on stack
    struct Student s1;
    s1.roll = 101;
    strcpy(s1.name, "Alice");
    s1.gpa = 9.2;
    
    printf("=== Pointer to Struct ===\\n\\n");
    printf("Direct access (dot operator):\\n");
    printf("Roll: %d, Name: %s, GPA: %.1f\\n", s1.roll, s1.name, s1.gpa);
    
    // Create pointer to struct
    struct Student *ptr = &s1;  // ptr points to s1
    
    printf("\\nThrough pointer (arrow operator):\\n");
    printf("Roll: %d, Name: %s, GPA: %.1f\\n", ptr->roll, ptr->name, ptr->gpa);
    
    printf("\\nUsing dereference ((*ptr).field):\\n");
    printf("Roll: %d, Name: %s, GPA: %.1f\\n", 
           (*ptr).roll, (*ptr).name, (*ptr).gpa);
    
    // Pointer info
    printf("\\n=== Pointer Information ===\\n");
    printf("Address of s1: %p\\n", (void *)&s1);
    printf("Value of ptr: %p\\n", (void *)ptr);
    printf("Size of struct: %zu bytes\\n", sizeof(struct Student));
    printf("Size of pointer: %zu bytes\\n", sizeof(ptr));
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Define Student struct',
        'Lines 11-15: Create struct s1 on stack using direct initialization',
        'Line 22: Create pointer ptr pointing to address of s1 using & operator',
        'Line 29: Access through pointer using arrow operator (->)',
        'Line 33: Dereference pointer (*ptr) then access field - equivalent to arrow',
        'Lines 39-41: Show address and size information',
        'Key: ptr->field and (*ptr).field are identical operations'
      ],
      output: `=== Pointer to Struct ===

Direct access (dot operator):
Roll: 101, Name: Alice, GPA: 9.2

Through pointer (arrow operator):
Roll: 101, Name: Alice, GPA: 9.2

Using dereference ((*ptr).field):
Roll: 101, Name: Alice, GPA: 9.2

=== Pointer Information ===
Address of s1: 0x7ffee4a5d3e0
Value of ptr: 0x7ffee4a5d3e0
Size of struct: 52 bytes
Size of pointer: 8 bytes`
    },
    {
      example: 'Example 2: Dynamic Memory Allocation with malloc() - Heap-Based Creation',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Employee {
    int empId;
    char name[40];
    float salary;
};

int main() {
    printf("=== Dynamic Memory Allocation ===\\n\\n");
    
    // Allocate memory on heap
    struct Employee *emp = malloc(sizeof(struct Employee));
    
    // Always check if malloc succeeded
    if (emp == NULL) {
        printf("Memory allocation failed!\\n");
        return 1;
    }
    
    printf("Allocation successful\\n");
    printf("Allocated size: %zu bytes\\n", sizeof(struct Employee));
    printf("Pointer address: %p\\n\\n", (void *)emp);
    
    // Initialize through pointer
    emp->empId = 1001;
    strcpy(emp->name, "John Wilson");
    emp->salary = 60000.0;
    
    // Display data
    printf("=== Employee Information ===\\n");
    printf("ID: %d\\n", emp->empId);
    printf("Name: %s\\n", emp->name);
    printf("Salary: $%.2f\\n", emp->salary);
    
    // Modify through pointer
    emp->salary = 65000.0;
    printf("\\nAfter raise - New Salary: $%.2f\\n", emp->salary);
    
    // Critical: Free the allocated memory
    free(emp);
    printf("\\nMemory freed successfully\\n");
    
    // Optional but recommended: Set to NULL
    emp = NULL;
    printf("Pointer set to NULL\\n");
    
    // Safe to check if NULL
    if (emp == NULL) {
        printf("Pointer is NULL - safe to avoid use-after-free\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Line 13: malloc() allocates memory on heap, returns pointer',
        'Lines 16-20: Check if malloc failed (returns NULL if exhausted)',
        'Line 22: Display size allocated and memory address',
        'Lines 26-28: Initialize struct through pointer using arrow operator',
        'Lines 33-36: Display initialized data',
        'Line 40: Modify struct through pointer',
        'Line 44: free() deallocates the heap memory',
        'Line 47: Set to NULL after freeing (prevents use-after-free)',
        'Key: Always check malloc, always free, set to NULL after free'
      ],
      output: `=== Dynamic Memory Allocation ===

Allocation successful
Allocated size: 52 bytes
Pointer address: 0x15a6a60

=== Employee Information ===
ID: 1001
Name: John Wilson
Salary: $60000.00

After raise - New Salary: $65000.00

Memory freed successfully
Pointer set to NULL
Pointer is NULL - safe to avoid use-after-free`
    },
    {
      example: 'Example 3: Passing Struct Pointer to Functions - Modifying Original',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Account {
    int accountNo;
    char holderName[40];
    float balance;
};

// Function that modifies struct through pointer
void deposit(struct Account *acc, float amount) {
    if (amount <= 0) {
        printf("Invalid amount!\\n");
        return;
    }
    acc->balance += amount;  // Modify through pointer
    printf("Deposited: $%.2f, New Balance: $%.2f\\n", amount, acc->balance);
}

void withdraw(struct Account *acc, float amount) {
    if (amount > acc->balance) {
        printf("Insufficient funds! Balance: $%.2f\\n", acc->balance);
        return;
    }
    acc->balance -= amount;
    printf("Withdrawn: $%.2f, New Balance: $%.2f\\n", amount, acc->balance);
}

void displayAccount(struct Account *acc) {
    printf("\\nAccount #%d - %s\\n", acc->accountNo, acc->holderName);
    printf("Current Balance: $%.2f\\n", acc->balance);
}

int main() {
    // Create account dynamically
    struct Account *myAccount = malloc(sizeof(struct Account));
    
    if (myAccount == NULL) {
        printf("Allocation failed\\n");
        return 1;
    }
    
    // Initialize
    myAccount->accountNo = 5001;
    strcpy(myAccount->holderName, "Raj Kumar");
    myAccount->balance = 10000.0;
    
    printf("=== Bank Account Management ===\\n");
    displayAccount(myAccount);
    
    // Perform operations through functions
    printf("\\nOperations:\\n");
    deposit(myAccount, 5000.0);
    withdraw(myAccount, 2000.0);
    withdraw(myAccount, 20000.0);  // Try invalid withdraw
    
    displayAccount(myAccount);
    
    // Free allocated memory
    free(myAccount);
    
    return 0;
}`,
      explanation: [
        'Lines 10-18: deposit() function takes pointer to Account',
        'Line 15: acc->balance modifies original struct in caller',
        'Lines 20-26: withdraw() function - modifies original struct through pointer',
        'Lines 28-31: displayAccount() - read-only function using pointer',
        'Line 38: Allocate account dynamically',
        'Lines 40-43: Check malloc return value',
        'Lines 46-48: Initialize account members through pointer',
        'Lines 52-57: Call functions passing pointer - changes affect original',
        'Key: Functions receive pointer, can read AND modify original struct'
      ],
      output: `=== Bank Account Management ===

Account #5001 - Raj Kumar
Current Balance: $10000.00

Operations:
Deposited: $5000.00, New Balance: $15000.00
Withdrawn: $2000.00, New Balance: $13000.00
Insufficient funds! Balance: $13000.00

Account #5001 - Raj Kumar
Current Balance: $13000.00`
    },
    {
      example: 'Example 4: Array of Pointers - Dynamic Allocation of Multiple Records',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Student {
    int roll;
    char name[30];
    float gpa;
};

int main() {
    int n = 3;
    printf("=== Array of Pointers to Structs ===\\n");
    printf("Creating %d student records dynamically\\n\\n", n);
    
    // Array of pointers - need to allocate each
    struct Student *students[n];
    
    // Allocate each student record
    for (int i = 0; i < n; i++) {
        students[i] = malloc(sizeof(struct Student));
        
        if (students[i] == NULL) {
            printf("Allocation failed for student %d\\n", i+1);
            return 1;
        }
    }
    
    // Initialize students
    struct Student data[] = {
        {101, "Alice", 9.2},
        {102, "Bob", 8.5},
        {103, "Charlie", 9.1}
    };
    
    for (int i = 0; i < n; i++) {
        students[i]->roll = data[i].roll;
        strcpy(students[i]->name, data[i].name);
        students[i]->gpa = data[i].gpa;
    }
    
    // Display all students
    printf("Student Records:\\n");
    printf("Roll | Name      | GPA\\n");
    printf("----|-----------|-----\\n");
    
    for (int i = 0; i < n; i++) {
        printf("%4d | %-9s | %.1f\\n", 
               students[i]->roll, 
               students[i]->name, 
               students[i]->gpa);
    }
    
    // Find highest GPA
    printf("\\nFinding highest GPA...\\n");
    int maxIndex = 0;
    for (int i = 1; i < n; i++) {
        if (students[i]->gpa > students[maxIndex]->gpa) {
            maxIndex = i;
        }
    }
    printf("Top student: %s (%.1f)\\n", 
           students[maxIndex]->name, students[maxIndex]->gpa);
    
    // Free all allocated memory
    printf("\\nFreeing memory...\\n");
    for (int i = 0; i < n; i++) {
        free(students[i]);
        students[i] = NULL;
    }
    printf("All memory freed\\n");
    
    return 0;
}`,
      explanation: [
        'Line 15: Declare array of 3 pointers to Student',
        'Lines 18-27: Allocate memory for each student in array',
        'Line 20: students[i] = malloc() - each element gets its own allocation',
        'Line 22: Check each malloc return value',
        'Lines 30-39: Initialize each allocated student through pointer',
        'Line 34: strcpy() to pointer element - must dereference first',
        'Lines 43-47: Display all students using pointer array',
        'Lines 50-56: Search through pointer array for max GPA',
        'Lines 62-65: Free each allocated element individually',
        'Key: Array of pointers requires allocating each element separately'
      ],
      output: `=== Array of Pointers to Structs ===
Creating 3 student records dynamically

Student Records:
Roll | Name      | GPA
----|-----------|-----
 101 | Alice     | 9.2
 102 | Bob       | 8.5
 103 | Charlie   | 9.1

Finding highest GPA...
Top student: Charlie (9.1)

Freeing memory...
All memory freed`
    },
    {
      example: 'Example 5: Linked List - Fundamental Dynamic Structure',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Node {
    int data;
    struct Node *next;  // Pointer to next node
};

// Create new node
struct Node* createNode(int value) {
    struct Node *newNode = malloc(sizeof(struct Node));
    if (newNode == NULL) {
        printf("Allocation failed\\n");
        return NULL;
    }
    newNode->data = value;
    newNode->next = NULL;  // Initially points to nothing
    return newNode;
}

// Display linked list
void displayList(struct Node *head) {
    struct Node *current = head;
    printf("List: ");
    while (current != NULL) {
        printf("%d -> ", current->data);
        current = current->next;  // Move to next node
    }
    printf("NULL\\n");
}

// Insert at beginning
void insertFront(struct Node **head, int value) {
    struct Node *newNode = createNode(value);
    if (newNode == NULL) return;
    
    newNode->next = *head;  // New node points to current head
    *head = newNode;        // Update head to new node
}

int main() {
    printf("=== Linked List with Struct Pointers ===\\n\\n");
    
    struct Node *head = NULL;  // Empty list
    
    printf("Creating linked list...\\n");
    insertFront(&head, 30);
    insertFront(&head, 20);
    insertFront(&head, 10);
    
    displayList(head);
    
    // Traverse and calculate statistics
    struct Node *current = head;
    int sum = 0;
    int count = 0;
    
    while (current != NULL) {
        sum += current->data;
        count++;
        current = current->next;
    }
    
    printf("Total nodes: %d\\n", count);
    printf("Sum: %d\\n", sum);
    printf("Average: %.1f\\n", (float)sum / count);
    
    // Free entire list
    printf("\\nFreeing list...\\n");
    current = head;
    while (current != NULL) {
        struct Node *temp = current;
        current = current->next;  // Move forward
        free(temp);               // Free current node
    }
    
    printf("List freed successfully\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Define Node struct with data and pointer to next',
        'Lines 10-19: createNode() - allocates and initializes one node',
        'Line 17: next initialized to NULL (no successor yet)',
        'Lines 21-30: displayList() - traverse list following next pointers',
        'Lines 32-40: insertFront() - add node at beginning',
        'Line 38: newNode->next = *head - new node points to current head',
        'Line 39: *head = newNode - update head to new node',
        'Lines 47-65: Create linked list by inserting multiple nodes',
        'Lines 68-74: Traverse list again to calculate statistics',
        'Lines 78-84: Free entire list - traverse and free each node',
        'Key: Linked list demonstrates powerful pointer-based data structure'
      ],
      output: `=== Linked List with Struct Pointers ===

Creating linked list...
List: 10 -> 20 -> 30 -> NULL
Total nodes: 3
Sum: 60
Average: 20.0

Freeing list...
List freed successfully`
    },
    {
      example: 'Example 6: Pointer Arithmetic - Moving Through Array of Structs',
      code: `#include <stdio.h>
#include <string.h>

struct Book {
    int bookId;
    char title[30];
    float price;
};

int main() {
    printf("=== Pointer Arithmetic on Struct Array ===\\n\\n");
    
    struct Book library[] = {
        {101, "C Basics", 350.0},
        {102, "Advanced C", 450.0},
        {103, "Design Patterns", 550.0},
        {104, "Algorithms", 600.0}
    };
    
    int count = 4;
    
    // Pointer to first element
    struct Book *ptr = library;  // Points to library[0]
    
    printf("Using pointer arithmetic to traverse array:\\n\\n");
    
    // Method 1: Using ptr++ and dereference
    printf("Method 1: ptr++ and dereference\\n");
    struct Book *current = ptr;
    for (int i = 0; i < count; i++) {
        printf("%d. %s - $%.0f\\n", 
               current->bookId, current->title, current->price);
        current++;  // Move pointer to next struct
    }
    
    // Method 2: Using array notation (ptr[i])
    printf("\\nMethod 2: Array notation with pointer\\n");
    for (int i = 0; i < count; i++) {
        printf("%d. %s - $%.0f\\n", 
               ptr[i].bookId, ptr[i].title, ptr[i].price);
    }
    
    // Method 3: Offset calculation
    printf("\\nMethod 3: Offset with pointer arithmetic\\n");
    for (int i = 0; i < count; i++) {
        struct Book *book = ptr + i;  // Address arithmetic
        printf("%d. %s - $%.0f\\n", 
               book->bookId, book->title, book->price);
    }
    
    // Find book by ID using pointer traversal
    printf("\\nSearching for Book ID 103...\\n");
    struct Book *found = NULL;
    for (struct Book *p = ptr; p < ptr + count; p++) {
        if (p->bookId == 103) {
            found = p;
            break;
        }
    }
    
    if (found != NULL) {
        printf("Found: %s - $%.0f\\n", found->title, found->price);
    }
    
    return 0;
}`,
      explanation: [
        'Line 13: Initialize array of Book structs',
        'Line 21: ptr = library - points to first element',
        'Lines 27-33: Method 1 - current++ moves pointer by one struct size',
        'Line 31: current->bookId accesses struct through pointer',
        'Lines 37-41: Method 2 - ptr[i] array notation works with pointers',
        'Lines 45-50: Method 3 - ptr + i calculates address offset',
        'Lines 53-60: Search using pointer traversal with loop condition',
        'Line 55: p < ptr + count compares pointers for loop control',
        'Key: Pointer arithmetic automatically accounts for struct size'
      ],
      output: `=== Pointer Arithmetic on Struct Array ===

Using pointer arithmetic to traverse array:

Method 1: ptr++ and dereference
1. C Basics - $350
2. Advanced C - $450
3. Design Patterns - $550
4. Algorithms - $600

Method 2: Array notation with pointer
1. C Basics - $350
2. Advanced C - $450
3. Design Patterns - $550
4. Algorithms - $600

Method 3: Offset with pointer arithmetic
1. C Basics - $350
2. Advanced C - $450
3. Design Patterns - $550
4. Algorithms - $600

Searching for Book ID 103...
Found: Design Patterns - $550`
    },
    {
      example: 'Example 7: Double Pointer - Pointer to Pointer Pattern',
      code: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

// Function modifies head itself using pointer-to-pointer
void insertAtHead(struct Node **head, int value) {
    struct Node *newNode = malloc(sizeof(struct Node));
    if (!newNode) return;
    
    newNode->data = value;
    newNode->next = *head;  // New node points to current head
    *head = newNode;        // Update actual head (not copy)
}

// Single pointer - can't modify head
void insertBad(struct Node *head, int value) {
    // head is a copy - modifying it doesn't affect caller's head
    struct Node *newNode = malloc(sizeof(struct Node));
    if (!newNode) return;
    newNode->data = value;
    newNode->next = head;
    head = newNode;  // Only modifies local copy!
}

void displayList(struct Node *head) {
    struct Node *current = head;
    printf("List: ");
    while (current != NULL) {
        printf("%d -> ", current->data);
        current = current->next;
    }
    printf("NULL\\n");
}

int main() {
    printf("=== Double Pointer Pattern ===\\n\\n");
    
    struct Node *head = NULL;
    
    printf("Using insertBad (single pointer):\\n");
    insertBad(head, 10);      // Doesn't work!
    insertBad(head, 20);
    printf("After insertBad: ");
    displayList(head);        // Still NULL!
    
    printf("\\nUsing insertAtHead (double pointer):\\n");
    insertAtHead(&head, 30);  // Works!
    insertAtHead(&head, 20);
    insertAtHead(&head, 10);
    printf("After insertAtHead: ");
    displayList(head);        // Works correctly
    
    // Free list
    struct Node *current = head;
    while (current != NULL) {
        struct Node *temp = current;
        current = current->next;
        free(temp);
    }
    
    return 0;
}`,
      explanation: [
        'Lines 9-16: insertAtHead() takes pointer-to-pointer (**head)',
        'Line 14: *head = newNode updates the ACTUAL head in caller',
        'Lines 18-25: insertBad() takes single pointer (head)',
        'Line 24: head = newNode only modifies local parameter, not caller\'s head',
        'Lines 27-34: displayList() for verification',
        'Lines 42-44: Create empty list',
        'Lines 46-50: Call insertBad - doesn\'t work, list stays NULL',
        'Lines 52-56: Call insertAtHead with &head (address of head) - works!',
        'Key: Use ** when function must modify the pointer itself'
      ],
      output: `=== Double Pointer Pattern ===

Using insertBad (single pointer):
After insertBad: List: NULL

Using insertAtHead (double pointer):
After insertAtHead: List: 10 -> 20 -> 30 -> NULL`
    },
    {
      example: 'Example 8: Struct Pointer in Function Return - Creating New Objects',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Person {
    int age;
    char name[30];
};

// Factory function - creates and returns new struct
struct Person* createPerson(const char *name, int age) {
    struct Person *person = malloc(sizeof(struct Person));
    
    if (person == NULL) {
        printf("Allocation failed\\n");
        return NULL;
    }
    
    strcpy(person->name, name);
    person->age = age;
    
    return person;  // Return pointer to created object
}

// Update person details
void updatePerson(struct Person *person, int newAge) {
    if (person == NULL) return;
    person->age = newAge;
}

// Display person
void displayPerson(struct Person *person) {
    if (person == NULL) {
        printf("Person is NULL\\n");
        return;
    }
    printf("Name: %s, Age: %d\\n", person->name, person->age);
}

int main() {
    printf("=== Returning Struct Pointers ===\\n\\n");
    
    struct Person *p1 = createPerson("Alice", 25);
    struct Person *p2 = createPerson("Bob", 30);
    struct Person *p3 = createPerson("Charlie", 28);
    
    if (p1 && p2 && p3) {
        printf("Created persons:\\n");
        displayPerson(p1);
        displayPerson(p2);
        displayPerson(p3);
        
        printf("\\nUpdating ages...\\n");
        updatePerson(p1, 26);
        updatePerson(p2, 31);
        
        printf("After update:\\n");
        displayPerson(p1);
        displayPerson(p2);
        displayPerson(p3);
        
        // Free created objects
        printf("\\nFreeing...\\n");
        free(p1);
        free(p2);
        free(p3);
        printf("All persons freed\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Lines 10-21: createPerson() factory function',
        'Line 11: Allocate Person struct on heap',
        'Lines 13-16: Check allocation success',
        'Line 21: Return pointer to created struct',
        'Lines 24-27: updatePerson() modifies through pointer',
        'Lines 29-35: displayPerson() displays and checks for NULL',
        'Lines 42-44: Create 3 person objects using factory function',
        'Line 46: Check all allocations succeeded',
        'Lines 48-51: Display all person objects',
        'Lines 54-57: Update some objects through returned pointers',
        'Lines 64-67: Free all allocated objects',
        'Key: Functions can create and return pointers to newly allocated structs'
      ],
      output: `=== Returning Struct Pointers ===

Created persons:
Name: Alice, Age: 25
Name: Bob, Age: 30
Name: Charlie, Age: 28

Updating ages...
After update:
Name: Alice, Age: 26
Name: Bob, Age: 31
Name: Charlie, Age: 28

Freeing...
All persons freed`
    },
    {
      example: 'Example 9: Complex Nested Pointers - Trees and Graphs',
      code: `#include <stdio.h>
#include <stdlib.h>

struct TreeNode {
    int value;
    struct TreeNode *left;
    struct TreeNode *right;
};

struct TreeNode* createNode(int value) {
    struct TreeNode *node = malloc(sizeof(struct TreeNode));
    if (!node) return NULL;
    node->value = value;
    node->left = NULL;
    node->right = NULL;
    return node;
}

void inorder(struct TreeNode *node) {
    if (node == NULL) return;
    inorder(node->left);
    printf("%d ", node->value);
    inorder(node->right);
}

void freeTree(struct TreeNode *node) {
    if (node == NULL) return;
    freeTree(node->left);
    freeTree(node->right);
    free(node);
}

int main() {
    printf("=== Binary Tree with Struct Pointers ===\\n\\n");
    
    // Create tree
    struct TreeNode *root = createNode(10);
    root->left = createNode(5);
    root->right = createNode(15);
    root->left->left = createNode(3);
    root->left->right = createNode(7);
    root->right->left = createNode(12);
    root->right->right = createNode(20);
    
    printf("Tree structure:\\n");
    printf("        10\\n");
    printf("       /  \\\\\\n");
    printf("      5    15\\n");
    printf("     / \\\\  / \\\\\\n");
    printf("    3  7 12  20\\n\\n");
    
    printf("Inorder traversal: ");
    inorder(root);
    printf("\\n");
    
    // Free entire tree
    freeTree(root);
    printf("\\nTree freed successfully\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 4-7: TreeNode struct with value and pointers to left/right children',
        'Lines 9-16: createNode() allocates single node with NULL children',
        'Lines 18-23: inorder() recursive traversal - left, node, right',
        'Lines 25-30: freeTree() recursive deallocation - free children first',
        'Lines 36-46: Build binary tree by assigning node pointers',
        'Line 36: root = createNode(10) - create root',
        'Line 37: root->left = createNode(5) - attach left child',
        'Lines 52-53: Inorder traversal displays sorted order',
        'Line 56: freeTree(root) - recursively frees entire tree',
        'Key: Nested pointers enable hierarchical tree structures'
      ],
      output: `=== Binary Tree with Struct Pointers ===

Tree structure:
        10
       /  \\
      5    15
     / \\  / \\
    3  7 12  20

Inorder traversal: 3 5 7 10 12 15 20

Tree freed successfully`
    },
    {
      example: 'Example 10: Practical System - Dynamic Queue using Pointers',
      code: `#include <stdio.h>
#include <stdlib.h>

struct QueueNode {
    int data;
    struct QueueNode *next;
};

struct Queue {
    struct QueueNode *front;
    struct QueueNode *rear;
    int size;
};

struct Queue* createQueue() {
    struct Queue *q = malloc(sizeof(struct Queue));
    if (!q) return NULL;
    q->front = NULL;
    q->rear = NULL;
    q->size = 0;
    return q;
}

void enqueue(struct Queue *q, int value) {
    struct QueueNode *newNode = malloc(sizeof(struct QueueNode));
    if (!newNode) {
        printf("Allocation failed\\n");
        return;
    }
    
    newNode->data = value;
    newNode->next = NULL;
    
    if (q->rear == NULL) {
        q->front = q->rear = newNode;
    } else {
        q->rear->next = newNode;
        q->rear = newNode;
    }
    q->size++;
}

int dequeue(struct Queue *q) {
    if (q->front == NULL) {
        printf("Queue is empty\\n");
        return -1;
    }
    
    struct QueueNode *temp = q->front;
    int value = temp->data;
    q->front = q->front->next;
    
    if (q->front == NULL) {
        q->rear = NULL;
    }
    free(temp);
    q->size--;
    return value;
}

void displayQueue(struct Queue *q) {
    printf("Queue (Size: %d): ", q->size);
    struct QueueNode *current = q->front;
    while (current != NULL) {
        printf("%d ", current->data);
        current = current->next;
    }
    printf("\\n");
}

void freeQueue(struct Queue *q) {
    while (q->front != NULL) {
        dequeue(q);
    }
    free(q);
}

int main() {
    printf("=== Dynamic Queue Implementation ===\\n\\n");
    
    struct Queue *q = createQueue();
    if (!q) return 1;
    
    printf("Enqueueing: 10, 20, 30, 40\\n");
    enqueue(q, 10);
    enqueue(q, 20);
    enqueue(q, 30);
    enqueue(q, 40);
    displayQueue(q);
    
    printf("\\nDequeueing 2 elements...\\n");
    printf("Dequeued: %d\\n", dequeue(q));
    printf("Dequeued: %d\\n", dequeue(q));
    displayQueue(q);
    
    printf("\\nEnqueueing: 50, 60\\n");
    enqueue(q, 50);
    enqueue(q, 60);
    displayQueue(q);
    
    printf("\\nFreeing queue...\\n");
    freeQueue(q);
    printf("Queue freed successfully\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 4-12: QueueNode and Queue structures',
        'Lines 14-21: createQueue() initializes empty queue with front/rear pointers',
        'Lines 23-40: enqueue() adds element at rear',
        'Line 35-36: If queue empty, new node becomes front and rear',
        'Line 39: q->size++ tracks number of elements',
        'Lines 42-54: dequeue() removes from front',
        'Lines 59-65: displayQueue() traverses and displays all elements',
        'Lines 67-69: freeQueue() dequeues all then frees queue',
        'Lines 75-94: Create queue, perform operations, free',
        'Key: Complete queue implementation using pointers (FIFO data structure)'
      ],
      output: `=== Dynamic Queue Implementation ===

Enqueueing: 10, 20, 30, 40
Queue (Size: 4): 10 20 30 40

Dequeueing 2 elements...
Dequeued: 10
Dequeued: 20
Queue (Size: 2): 30 40

Enqueueing: 50, 60
Queue (Size: 4): 30 40 50 60

Freeing queue...
Queue freed successfully`
    }
  ],
  realWorldApplications: `Struct pointers are essential for building dynamic data structures that are fundamental to computer systems. Operating systems use struct pointers for process control blocks, memory management, and file descriptors. Databases use pointers for B-tree indices and query processing. Compilers use struct pointers to build abstract syntax trees. Graphics engines use pointers for scene graphs and mesh hierarchies. Networking protocols use struct pointers for packet handling and connection management. AI systems use pointers for neural networks, knowledge graphs, and search trees. Game engines extensively use struct pointers for entity management, physics, and rendering. Memory management itself (malloc/free) uses internal pointer structures to track allocations.`
};
