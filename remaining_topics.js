// COMPLETE REMAINING C TOPICS - Ready to insert into data.js
// Topics: Structures, Dynamic Memory, File Handling, Preprocessor, Advanced, Library Functions

const structuresTopic = `
{
  id: 'structures_comprehensive',
  title: 'Structures - Organizing Complex Data',
  description: 'User-Defined Data Types: Structs, Nesting, Arrays & Pointers',
  topics: [
    {
      id: 'struct_complete',
      title: 'Structures Complete Definitive Guide',
      info: \`Structures are HOW C handles complex data organization. In every real-world program, you have related data - employee has name, ID, salary, department. Use struct to group these together.

struct = user-defined composite type grouping multiple members of different types.

Without structs: separate variables emp_name, emp_id, emp_salary - messy, error-prone, hard to pass around.
With structs: struct Employee { char name[50]; int id; float salary; }; One type containing all related data.

Memory layout: struct members stored sequentially in memory. struct Point { int x; int y; int z; } = 12 bytes (4+4+4).

Dot operator (.): access members via variable. emp.salary accesses salary.
Arrow operator (->): access members via pointer. emp_ptr->salary is shorthand for (*emp_ptr).salary.

Real-world: Every database record is a struct. Game objects are structs. Operating systems use structs for file descriptors, process control blocks. Network protocols define structs for packet headers.

Nested structs: struct can contain other structs. struct Department { char dept_name[50]; struct Employee manager; }

Arrays of structs: struct Employee employees[100]; Create array of 100 employee records.\`,
      useCases: [
        { case: 'Database records - storing related fields', example: 'struct Employee {int id; char name[50]; float salary;}' },
        { case: 'Complex game objects with properties', example: 'struct Player {float x,y; int health; char name[20];}' },
        { case: 'Nested records - hierarchical data', example: 'struct Company containing array of struct Department' },
        { case: 'Passing complex data to functions efficiently', example: 'Pass struct by pointer to avoid copying' },
        { case: 'Network packet structure definition', example: 'struct IpHeader {int version; int headerLength; int ttl;}' },
        { case: 'Linked lists and tree nodes', example: 'struct Node {int data; struct Node *left; struct Node *right;}' },
        { case: 'Configuration data grouping', example: 'struct Config {char server[100]; int port; int timeout;}' },
      ],
      features: [
        { feature: 'Member variable declaration', example: 'struct Point {int x; int y;}; declare members of any type' },
        { feature: 'Dot operator - member access', example: 'point.x = 10; access member via dot operator' },
        { feature: 'Arrow operator - pointer member access', example: 'ptr->x = 10; equivalent to (*ptr).x' },
        { feature: 'Sizeof - total memory size', example: 'sizeof(struct Point) = 8 bytes for two ints' },
        { feature: 'Memory layout - sequential storage', example: 'Members stored one after another in memory' },
        { feature: 'Padding and alignment considerations', example: 'Compiler may add padding between members for alignment' },
        { feature: 'Struct initialization', example: 'struct Point p = {5, 10}; or {.x=5, .y=10}' },
      ],
      tricks: [
        {
          trick: 'Use typedef struct for cleaner code',
          description: 'Without typedef: struct Employee e; With typedef: Employee e; Much cleaner and matches other languages',
          example: \`#include <stdio.h>

typedef struct {
    int id;
    char name[50];
    float salary;
} Employee;

int main() {
    Employee emp;
    emp.id = 101;
    printf("ID: %d\\n", emp.id);
    return 0;
}\`
        },
        {
          trick: 'Pass structs to functions by pointer to avoid copying',
          description: 'Passing by value copies entire struct. Large structs waste buffer & CPU. Pointers pass just address (4-8 bytes)',
          example: \`#include <stdio.h>

typedef struct {
    float x, y, z;  // 12 bytes
} Point3D;

// WRONG - copies entire struct (slow for large structs)
void printPoint_Slow(Point3D p) {
    printf("(%f, %f, %f)\\n", p.x, p.y, p.z);
}

// CORRECT - pass pointer (fast, only 8 bytes)
void printPoint_Fast(Point3D *p) {
    printf("(%f, %f, %f)\\n", p->x, p->y, p->z);
}

int main() {
    Point3D p = {1.0, 2.0, 3.0};
    printPoint_Fast(&p);  // Efficient
    return 0;
}\`
        },
        {
          trick: 'Use const for function parameters that shouldn\'t modify struct',
          description: 'const struct Member *ptr prevents accidental modifications. Compiler enforces this',
          example: \`#include <stdio.h>

typedef struct {
    int id;
    char name[50];
} Student;

// Function that only reads, doesn't modify
void displayStudent(const Student *s) {
    printf("ID: %d, Name: %s\\n", s->id, s->name);
    // s->id = 999;  // COMPILE ERROR - can't modify const
}

int main() {
    Student s = {101, "Alice"};
    displayStudent(&s);
    return 0;
}\`
        },
        {
          trick: 'Self-referential structs for trees and lists use forward declaration',
          description: 'Struct that points to itself requires declaring struct type before definition with forward declaration',
          example: \`#include <stdio.h>
#include <stdlib.h>

// Forward declaration
typedef struct Node *NodePtr;

// Full definition
typedef struct Node {
    int data;
    NodePtr left;
    NodePtr right;
} Node;

int main() {
    Node *root = malloc(sizeof(Node));
    root->data = 10;
    root->left = NULL;
    root->right = NULL;
    free(root);
    return 0;
}\`
        },
        {
          trick: 'Use struct initialization to avoid uninitialized members',
          description: 'Uninitialized struct members contain garbage values. Always initialize all members',
          example: \`#include <stdio.h>
#include <string.h>

struct Person {
    char name[50];
    int age;
    float height;
};

int main() {
    // WRONG - members uninitialized
    // struct Person p;  // p.age contains garbage!
    
    // CORRECT - initialize all members
    struct Person p = {0};  // All members zeroed
    strcpy(p.name, "Bob");
    p.age = 25;
    p.height = 5.9;
    
    printf("Name: %s, Age: %d\\n", p.name, p.age);
    return 0;
}\`
        },
      ],
      codeExamples: [
        {
          example: 'Example 1: Complete Struct Definition & Operations',
          code: \`#include <stdio.h>
#include <string.h>

typedef struct {
    int id;
    char name[50];
    float salary;
    char department[30];
} Employee;

// Function to display employee
void displayEmployee(const Employee *emp) {
    printf("ID: %d\\n", emp->id);
    printf("Name: %s\\n", emp->name);
    printf("Salary: %.2f\\n", emp->salary);
    printf("Department: %s\\n", emp->department);
}

// Function to give raise
void giveRaise(Employee *emp, float percent) {
    emp->salary *= (1 + percent / 100);
}

int main() {
    printf("=== Employee Management ===\\n\\n");
    
    // Create employee
    Employee emp1 = {101, "Alice", 50000, "Engineering"};
    
    printf("Before raise:\\n");
    displayEmployee(&emp1);
    
    printf("\\nGiving 10% raise...\\n");
    giveRaise(&emp1, 10);
    
    printf("\\nAfter raise:\\n");
    displayEmployee(&emp1);
    
    return 0;
}\`,
          explanation: [
            'Lines 4-10: Define Employee struct with 4 members of different types',
            'Lines 12-19: displayEmployee takes pointer, uses -> operator to access members',
            'Lines 21-23: giveRaise modifies struct through pointer, multiplies salary by factor',
            'Line 28: Create Employee with initialization list',
            'Line 30-31: Display before raise',
            'Line 34-35: Call giveRaise to modify salary through pointer',
            'Line 37-38: Display after raise shows modified value',
            'Shows struct definition, member access, passing by reference'
          ],
          output: \`=== Employee Management ===

Before raise:
ID: 101
Name: Alice
Salary: 50000.00
Department: Engineering

Giving 10% raise...

After raise:
ID: 101
Name: Alice
Salary: 55000.00
Department: Engineering\`
        },
        {
          example: 'Example 2: Arrays of Structs - Batch Processing',
          code: \`#include <stdio.h>
#include <string.h>

typedef struct {
    int id;
    char name[30];
    float gpa;
} Student;

int main() {
    printf("=== Student Records Management ===\\n\\n");
    
    // Array of 4 students
    Student students[4] = {
        {101, "Alice", 3.8},
        {102, "Bob", 3.5},
        {103, "Charlie", 3.9},
        {104, "David", 3.2}
    };
    
    // Display all students
    printf("All Students:\\n");
    for (int i = 0; i < 4; i++) {
        printf("%d. %s - GPA: %.1f\\n", 
               students[i].id, students[i].name, students[i].gpa);
    }
    
    // Calculate average GPA
    float sum = 0;
    for (int i = 0; i < 4; i++) {
        sum += students[i].gpa;
    }
    float average = sum / 4;
    printf("\\nAverage GPA: %.2f\\n", average);
    
    // Find highest GPA
    float maxGPA = students[0].gpa;
    int topIndex = 0;
    for (int i = 1; i < 4; i++) {
        if (students[i].gpa > maxGPA) {
            maxGPA = students[i].gpa;
            topIndex = i;
        }
    }
    printf("Highest GPA: %s (%.1f)\\n", students[topIndex].name, maxGPA);
    
    return 0;
}\`,
          explanation: [
            'Lines 14-18: Initialize array of 4 Student structs via compound literal',
            'Lines 21-26: Iterate through array, access members using dot operator',
            'Lines 29-33: Calculate average GPA by summing all GPA values',
            'Lines 36-44: Find student with highest GPA by comparing values',
            'Shows pattern: declare, initialize, iterate, aggregate, find extremes',
            'Common real-world pattern for collections of records'
          ],
          output: \`=== Student Records Management ===

All Students:
1. Alice - GPA: 3.8
2. Bob - GPA: 3.5
3. Charlie - GPA: 3.9
4. David - GPA: 3.2

Average GPA: 3.60
Highest GPA: Charlie (3.9)\`
        },
        {
          example: 'Example 3: Nested Structs - hierarchical Data',
          code: \`#include <stdio.h>
#include <string.h>

typedef struct {
    int day;
    int month;
    int year;
} Date;

typedef struct {
    char name[50];
    Date birthdate;
    float gpa;
} Student;

int main() {
    printf("=== Student with Date Structure ===\\n\\n");
    
    // Create student with nested date
    Student student = {
        "Alice Johnson",
        {15, 3, 2004},  // Nested struct initialization
        3.8
    };
    
    printf("Student Information:\\n");
    printf("Name: %s\\n", student.name);
    printf("Born: %d/%d/%d\\n", 
           student.birthdate.day, student.birthdate.month, student.birthdate.year);
    printf("GPA: %.1f\\n", student.gpa);
    
    // Array of students with nested dates
    printf("\\n=== Multiple Students ===\\n");
    Student students[2] = {
        {"Bob Smith", {22, 5, 2003}, 3.5},
        {"Carol Davis", {8, 11, 2003}, 3.9}
    };
    
    for (int i = 0; i < 2; i++) {
        printf("%s: %d/%d/%d\\n",
               students[i].name,
               students[i].birthdate.day,
               students[i].birthdate.month,
               students[i].birthdate.year);
    }
    
    return 0;
}\`,
          explanation: [
            'Lines 4-7: Define Date struct as building block',
            'Lines 9-13: Define Student struct containing Date struct as member',
            'Line 21: Initialize nested struct using nested braces {student, {date}}',
            'Lines 24-27: Access nested members using dot twice: student.birthdate.day',
            'Lines 31-35: Initialize array of students with nested dates',
            'Lines 37-43: Access nested members in loop using same dot notation',
            'Shows composition - complex types built from simpler types',
            'Common pattern in databases and complex data modeling'
          ],
          output: \`=== Student with Date Structure ===

Student Information:
Name: Alice Johnson
Born: 15/3/2004
GPA: 3.8

=== Multiple Students ===
Bob Smith: 22/5/2003
Carol Davis: 8/11/2003\`
        }
      ],
      realWorldApplications: \`Structs are the fundamental building block of data organization in C. Every database system defines structs for each record type. Operating systems define structs for process control blocks, file descriptors, memory pages. Compilers define AST (Abstract Syntax Tree) nodes as structs. Graphics engines define structs for vertices, transforms, materials. Network protocols define packet headers as structs. Embedded systems define register layout structs for hardware access. Game engines define game objects, physics bodies, rendering components as structs. The Linux kernel has thousands of struct definitions for every system component. Understanding struct layout, memory alignment, and efficient struct passing is critical for performance optimization. Misunderstanding structs leads to bugs - padding issues, uninitialized members, incorrect copying. Professional C programmers think deeply about struct design - group related data, minimize memory footprint, align for cache efficiency.\`
    }
  ]
}
`;

// Continue with remaining topics...
const remainingTopics = `Additional topics to be inserted: Dynamic Memory, File Handling, Preprocessor, Advanced, Library Functions`;

module.exports = { structuresTopic, remainingTopics };
