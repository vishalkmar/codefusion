// Chapter 1: Struct Basics - Declaration, Creation, and Access

export const structureChapter1 = {
  id: 'struct_basics',
  title: 'Chapter 1: Struct Basics - Declaration, Creation, and Member Access',
  info: `A structure is a user-defined data type in C that bundles multiple variables of different types together into a single unit. Unlike arrays (all same type), structs group related data with mixed types.

Think of a struct as a blueprint for real-world objects:
- Student: rollno (int), name (char array), gpa (float), age (int)
- Book: title (char array), author (char array), pages (int), price (float)
- Car: brand (char array), year (int), speed (float), color (char array)

Structs solve the problem of organizing related data. Without structs, you'd need parallel arrays:
- int rollnos[100], ages[100];
- char names[100][50];
- float gpas[100];
This is messy! With structs, all info about one student is together:
- struct Student students[100]; - one array holds EVERYTHING

Memory layout: Structs store data sequentially in memory. The size = sum of all member sizes (may have padding for alignment).

Key concept: Struct members are accessed using dot operator (.) on variables, or arrow operator (->) on pointers.`,
  useCases: [
    { case: 'Student Information System', example: 'Store rollno, name, gpa, department in single struct. Easy to pass around, serialize to files' },
    { case: 'Employee Database', example: 'struct Employee { int id; char name[50]; float salary; char dept[30]; }; One struct holds complete employee data' },
    { case: 'Game Development', example: 'struct Player { int x, y; int health; int score; char name[30]; }; Track player state' },
    { case: 'Real Estate', example: 'struct Property { char address[100]; int price; int area; char owner[50]; }; Manage property listings' },
    { case: 'Point Coordinates', example: 'struct Point { int x; int y; }; Simplifies geometry calculations' },
    { case: 'Linked List Nodes', example: 'struct Node { int data; struct Node *next; }; Foundation of complex data structures' }
  ],
  features: [
    { feature: 'Struct Declaration', example: 'struct Student { int roll; char name[50]; float gpa; };' },
    { feature: 'Struct Variable Creation', example: 'struct Student s1; Creates actual variable in memory' },
    { feature: 'Member Access via dot (.)', example: 's1.roll = 101; Modify members' },
    { feature: 'Nested Structs', example: 'struct has struct inside (Date inside Student)' },
    { feature: 'Struct Assignment', example: 'struct Student s1, s2; s2 = s1; Copies all members' },
    { feature: 'Struct padding', example: 'Compiler adds gaps for memory alignment efficiency' }
  ],
  tricks: [
    {
      trick: 'Always add semicolon after struct definition',
      description: 'struct Student { int roll; char name[50]; }; - The semicolon ends the struct definition statement',
      example: `#include <stdio.h>

// WRONG - no semicolon
// struct Student {
//     int roll;
// }   // ERROR!

// CORRECT - semicolon required
struct Student {
    int roll;
    char name[50];
};  // Required!

int main() {
    struct Student s1;
    s1.roll = 101;
    return 0;
}`
    },
    {
      trick: 'Use meaningful field names that suggest their purpose',
      description: 'Bad: struct Student { int a, b, c; }; Good: int roll, gpa, age; Code becomes self-documenting',
      example: `#include <stdio.h>

struct Student {
    int rollNumber;      // Clear: this is the roll number
    char fullName[50];   // Clear: name up to 50 chars
    float cgpa;          // Clear: cumulative GPA
    int admissionYear;   // Clear: when admitted
};

int main() {
    struct Student s1;
    s1.rollNumber = 101;
    s1.cgpa = 8.5;
    // Self-explanatory code!
    return 0;
}`
    },
    {
      trick: 'Struct name doesn\'t create variable - only define type',
      description: 'struct Student { int roll; }; defines TYPE but creates NO variable. Need: struct Student s1;',
      example: `#include <stdio.h>

struct Book {
    char title[50];
    char author[50];
    int pages;
};  // This DEFINES the type but creates NO variable

int main() {
    // struct Book alone doesn't exist yet
    struct Book b1;  // NOW we create an actual variable b1
    
    b1.pages = 300;  // NOW we can use it
    
    struct Book b2;  // Create another book
    b2.pages = 250;
    
    printf("Book1: %d pages, Book2: %d pages\\n", b1.pages, b2.pages);
    return 0;
}`
    },
    {
      trick: 'sizeof(struct) shows padding overhead',
      description: 'sizeof might be larger than sum of members due to alignment. int(4) + char(1) might = 8 bytes with 3-byte padding',
      example: `#include <stdio.h>

struct Efficient {
    int age;      // 4 bytes
    char grade;   // 1 byte (+ 3 padding = 4 bytes for alignment)
};  // Total: 8 bytes, not 5!

struct Wasteful {
    char c1;      // 1 byte (+ 3 padding)
    int x;        // 4 bytes
    char c2;      // 1 byte (+ 3 padding)
};  // Total: 16 bytes! Wasted padding

int main() {
    printf("Efficient size: %zu bytes\\n", sizeof(struct Efficient));
    printf("Wasteful size: %zu bytes\\n", sizeof(struct Wasteful));
    
    // Reordering reduces memory: put ints first, chars last
    return 0;
}`
    },
    {
      trick: 'Initialize struct members in declaration order',
      description: 'struct Student { int roll; char name[50]; }; init with { 101, "John" }; order matches declaration',
      example: `#include <stdio.h>
#include <string.h>

struct Employee {
    int empid;
    char name[50];
    float salary;
    int years;
};

int main() {
    // Initialize all fields at once
    struct Employee e1 = { 1001, "John", 50000.0, 5 };
    
    // Or partial init: remaining set to 0
    struct Employee e2 = { 1002, "Jane" };
    
    printf("Employee 1: ID=%d, Name=%s, Salary=%.2f\\n", 
           e1.empid, e1.name, e1.salary);
    
    return 0;
}`
    }
  ],
  codeExamples: [
    {
      example: 'Example 1: Basic Struct - Student Information',
      code: `#include <stdio.h>
#include <string.h>

// Define struct type
struct Student {
    int rollNumber;
    char name[50];
    char grade;
    float gpa;
};

int main() {
    // Create struct variable
    struct Student student1;
    
    // Access and modify members using dot (.)
    student1.rollNumber = 101;
    strcpy(student1.name, "Alice");
    student1.grade = 'A';
    student1.gpa = 9.2;
    
    // Display struct data
    printf("=== Student Information ===\\n");
    printf("Roll Number: %d\\n", student1.rollNumber);
    printf("Name: %s\\n", student1.name);
    printf("Grade: %c\\n", student1.grade);
    printf("GPA: %.2f\\n", student1.gpa);
    
    // Create another student
    struct Student student2 = { 102, "Bob", 'B', 8.5 };
    printf("\\n=== Student 2 ===\\n");
    printf("Name: %s, GPA: %.2f\\n", student2.name, student2.gpa);
    
    return 0;
}`,
      explanation: [
        'Lines 5-11: Define struct Student type with 4 members (rollNumber, name, grade, gpa)',
        'Line 15: Create struct variable student1 - allocates memory for all members',
        'Lines 18-21: Use dot operator (.) to access and modify each member',
        'Line 24-25: strcpy to copy string into char array member',
        'Lines 28-31: Print all members - struct holds complete information together',
        'Line 33: Create another Student with direct initialization - values in order',
        'Key: One struct variable holds all related data - beats 4 separate variables'
      ],
      output: `=== Student Information ===
Roll Number: 101
Name: Alice
Grade: A
GPA: 9.2

=== Student 2 ===
Name: Bob, GPA: 8.5`
    },
    {
      example: 'Example 2: Creating and Modifying Multiple Struct Members',
      code: `#include <stdio.h>
#include <string.h>

struct Book {
    char title[60];
    char author[40];
    int publishYear;
    float price;
    int pages;
};

int main() {
    // Create book variable
    struct Book book1;
    
    // Method 1: Assign each member individually
    strcpy(book1.title, "The C Programming Language");
    strcpy(book1.author, "Kernighan & Ritchie");
    book1.publishYear = 1988;
    book1.price = 99.99;
    book1.pages = 274;
    
    // Modify specific fields
    book1.price = 89.99;  // Reduce price
    book1.pages = 280;    // Page count updated
    
    printf("=== Book Details ===\\n");
    printf("Title: %s\\n", book1.title);
    printf("Author: %s\\n", book1.author);
    printf("Published: %d\\n", book1.publishYear);
    printf("Pages: %d\\n", book1.pages);
    printf("Price: $%.2f\\n", book1.price);
    
    // Create another complete book
    struct Book book2;
    strcpy(book2.title, "Effective C");
    strcpy(book2.author, "Robert Seacord");
    book2.publishYear = 2020;
    book2.price = 49.99;
    book2.pages = 400;
    
    printf("\\n=== Book 2 ===\\n");
    printf("Title: %s (%.2f)\\n", book2.title, book2.price);
    
    // Calculate total inventory value
    float totalValue = book1.price + book2.price;
    printf("\\nTotal inventory value: $%.2f\\n", totalValue);
    
    return 0;
}`,
      explanation: [
        'Lines 5-11: Define Book struct with 5 members - title, author, year, price, pages',
        'Line 14: Create book1 variable',
        'Lines 17-21: Assign each member individually using dot operator',
        'Lines 24-25: Modify existing members - update price and page count',
        'Lines 27-31: Display all book information',
        'Lines 33-39: Create second book with similar initialization',
        'Line 42: Calculate total value by accessing price members from both structs',
        'Shows: structs can hold mixed types, easy to modify individual fields'
      ],
      output: `=== Book Details ===
Title: The C Programming Language
Author: Kernighan & Ritchie
Published: 1988
Pages: 280
Price: $89.99

=== Book 2 ===
Title: Effective C (49.99)

Total inventory value: $139.98`
    },
    {
      example: 'Example 3: Struct in Loops - Processing Multiple Structs',
      code: `#include <stdio.h>
#include <string.h>

struct Product {
    int productId;
    char name[40];
    float price;
    int quantity;
};

int main() {
    // Array of structures
    struct Product inventory[3];
    
    // Initialize products in a loop
    printf("=== Initializing Inventory ===\\n");
    
    strcpy(inventory[0].name, "Laptop");
    inventory[0].productId = 1001;
    inventory[0].price = 75000.0;
    inventory[0].quantity = 5;
    
    strcpy(inventory[1].name, "Mouse");
    inventory[1].productId = 1002;
    inventory[1].price = 500.0;
    inventory[1].quantity = 50;
    
    strcpy(inventory[2].name, "Keyboard");
    inventory[2].productId = 1003;
    inventory[2].price = 2000.0;
    inventory[2].quantity = 25;
    
    // Calculate total stock value
    float totalValue = 0;
    printf("\\n=== Product Inventory ===\\n");
    printf("%-15s | Price | Qty | Total\\n", "Product");
    printf("%-15s | %-5s | %-3s | %-8s\\n", "-------", "-----", "---", "-----");
    
    for (int i = 0; i < 3; i++) {
        float productTotal = inventory[i].price * inventory[i].quantity;
        totalValue += productTotal;
        
        printf("%-15s | %.0f | %-3d | %.0f\\n", 
               inventory[i].name, 
               inventory[i].price, 
               inventory[i].quantity, 
               productTotal);
    }
    
    printf("\\nTotal Inventory Value: $%.2f\\n", totalValue);
    
    // Find product by ID
    int searchId = 1002;
    printf("\\n=== Searching for Product ID %d ===\\n", searchId);
    for (int i = 0; i < 3; i++) {
        if (inventory[i].productId == searchId) {
            printf("Found: %s - $%.2f (Qty: %d)\\n", 
                   inventory[i].name, 
                   inventory[i].price, 
                   inventory[i].quantity);
        }
    }
    
    return 0;
}`,
      explanation: [
        'Lines 5-9: Define Product struct with id, name, price, quantity',
        'Line 12: Create array of 3 Product structs - each element is a complete struct',
        'Lines 15-30: Initialize each product by accessing array elements and struct members',
        'Lines 37-47: Loop through all products, calculate totals, display formatted table',
        'Line 40: Access struct members using array index [i] and dot operator (.)',
        'Lines 53-59: Search loop - find product by ID, demonstrate field access in conditionals',
        'Key lesson: Structs in loops make processing related data simple and organized'
      ],
      output: `=== Initializing Inventory ===

=== Product Inventory ===
Product      | Price | Qty | Total
------- | ----- | --- | -----
Laptop          | 75000 | 5   | 375000
Mouse           | 500 | 50  | 25000
Keyboard        | 2000 | 25  | 50000

Total Inventory Value: $450000.00

=== Searching for Product ID 1002 ===
Found: Mouse - $500.00 (Qty: 50)`
    },
    {
      example: 'Example 4: Nested Structs - Complex Data Organization',
      code: `#include <stdio.h>
#include <string.h>

// Inner struct for dates
struct Date {
    int day;
    int month;
    int year;
};

// Outer struct containing nested Date
struct Employee {
    int empId;
    char name[50];
    struct Date dateOfBirth;  // Nested struct
    struct Date hireDate;     // Another nested struct
    float salary;
};

int main() {
    struct Employee emp1;
    
    // Access nested struct members
    emp1.empId = 1001;
    strcpy(emp1.name, "John Wilson");
    emp1.salary = 60000.0;
    
    // Access nested struct using dot twice
    emp1.dateOfBirth.day = 15;
    emp1.dateOfBirth.month = 3;
    emp1.dateOfBirth.year = 1990;
    
    emp1.hireDate.day = 10;
    emp1.hireDate.month = 1;
    emp1.hireDate.year = 2020;
    
    printf("=== Employee Record ===\\n");
    printf("ID: %d\\n", emp1.empId);
    printf("Name: %s\\n", emp1.name);
    printf("Salary: $%.2f\\n", emp1.salary);
    printf("DOB: %02d/%02d/%d\\n", 
           emp1.dateOfBirth.day, 
           emp1.dateOfBirth.month, 
           emp1.dateOfBirth.year);
    printf("Hire Date: %02d/%02d/%d\\n", 
           emp1.hireDate.day, 
           emp1.hireDate.month, 
           emp1.hireDate.year);
    
    // Calculate years of service
    int yearsOfService = 2026 - emp1.hireDate.year;
    printf("\\nYears of Service: %d years\\n", yearsOfService);
    
    return 0;
}`,
      explanation: [
        'Lines 5-9: Define Date struct - reusable for any date fields',
        'Lines 11-18: Define Employee struct - contains TWO nested Date structs',
        'Line 14: struct Date dateOfBirth; - nested struct member',
        'Line 15: struct Date hireDate; - another nested struct member',
        'Line 26-30: Access nested struct members with two dots: emp1.dateOfBirth.day',
        'Lines 41-47: Use nested struct data in printf formatting',
        'Line 50: Calculate years using nested hireDate.year field',
        'Key: Nesting organizes complex hierarchical data (employee HAS dates)'
      ],
      output: `=== Employee Record ===
ID: 1001
Name: John Wilson
Salary: $60000.00
DOB: 15/03/1990
Hire Date: 10/01/2020

Years of Service: 6 years`
    },
    {
      example: 'Example 5: Struct Assignment - Copying Data',
      code: `#include <stdio.h>
#include <string.h>

struct Contact {
    char name[50];
    char email[50];
    int phone;
};

int main() {
    // Create first contact
    struct Contact contact1;
    strcpy(contact1.name, "Alice Johnson");
    strcpy(contact1.email, "alice@example.com");
    contact1.phone = 9876543210;
    
    printf("=== Original Contact ===\\n");
    printf("Name: %s\\n", contact1.name);
    printf("Email: %s\\n", contact1.email);
    printf("Phone: %d\\n", contact1.phone);
    
    // Struct assignment - copies ALL members!
    struct Contact contact2;
    contact2 = contact1;  // Deep copy of all fields
    
    printf("\\n=== Copied Contact ===\\n");
    printf("Name: %s\\n", contact2.name);
    printf("Email: %s\\n", contact2.email);
    printf("Phone: %d\\n", contact2.phone);
    
    // Modify copy - original unchanged
    strcpy(contact2.name, "Alice Johnson (Work)");
    strcpy(contact2.email, "alice.johnson@company.com");
    
    printf("\\n=== After Modification ===\\n");
    printf("Contact 1 Name: %s\\n", contact1.name);
    printf("Contact 2 Name: %s\\n", contact2.name);
    printf("Contact 1 Email: %s\\n", contact1.email);
    printf("Contact 2 Email: %s\\n", contact2.email);
    
    printf("\\nVerification: contact1 unchanged, contact2 is independent copy\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Define Contact struct with name, email, phone',
        'Lines 11-15: Create contact1 and initialize all fields',
        'Line 23: contact2 = contact1; - Struct assignment copies ALL members',
        'Lines 24-28: contact2 now has identical data to contact1',
        'Lines 31-32: Modify contact2 - this doesn\'t affect contact1',
        'Lines 34-39: Print both to show contact1 is unchanged while contact2 is modified',
        'Key: Struct assignment is different from pointer copy - creates independent copy'
      ],
      output: `=== Original Contact ===
Name: Alice Johnson
Email: alice@example.com
Phone: 9876543210

=== Copied Contact ===
Name: Alice Johnson
Email: alice@example.com
Phone: 9876543210

=== After Modification ===
Contact 1 Name: Alice Johnson
Contact 2 Name: Alice Johnson (Work)
Contact 1 Email: alice@example.com
Contact 2 Email: alice.johnson@company.com

Verification: contact1 unchanged, contact2 is independent copy`
    },
    {
      example: 'Example 6: Memory Size and Alignment Investigation',
      code: `#include <stdio.h>

struct NoAlignment {
    char c;       // 1 byte
    int i;        // 4 bytes
    char c2;      // 1 byte
};  // Expected: 6 bytes. Actual: 12 bytes due to padding!

struct Optimized {
    int i;        // 4 bytes
    char c;       // 1 byte
    char c2;      // 1 byte
};  // Expected: 6 bytes. Actual: 8 bytes (less wasted)

int main() {
    printf("=== Struct Size and Padding ===\\n\\n");
    
    printf("NoAlignment struct:\\n");
    printf("  char c:   1 byte\\n");
    printf("  int i:    4 bytes\\n");
    printf("  char c2:  1 byte\\n");
    printf("  Expected total: 6 bytes\\n");
    printf("  Actual total: %zu bytes\\n", sizeof(struct NoAlignment));
    printf("  Wasted (padding): %zu bytes\\n\\n", sizeof(struct NoAlignment) - 6);
    
    printf("Optimized struct:\\n");
    printf("  int i:    4 bytes\\n");
    printf("  char c:   1 byte\\n");
    printf("  char c2:  1 byte\\n");
    printf("  Expected total: 6 bytes\\n");
    printf("  Actual total: %zu bytes\\n", sizeof(struct Optimized));
    printf("  Wasted (padding): %zu bytes\\n\\n", sizeof(struct Optimized) - 6);
    
    printf("Lesson: Order fields by size (largest first) to minimize padding\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: NoAlignment struct - char, int, char order causes gaps for alignment',
        'Lines 10-13: Optimized struct - int, char, char order reduces padding',
        'Compiler aligns data on 4-byte boundaries for efficiency - causes gaps',
        'sizeof() operator returns total memory including padding',
        'Shows practical memory optimization through field ordering',
        'Key: When memory matters (embedded systems), order structs carefully'
      ],
      output: `=== Struct Size and Padding ===

NoAlignment struct:
  char c:   1 byte
  int i:    4 bytes
  char c2:  1 byte
  Expected total: 6 bytes
  Actual total: 12 bytes
  Wasted (padding): 6 bytes

Optimized struct:
  int i:    4 bytes
  char c:   1 byte
  char c2:  1 byte
  Expected total: 6 bytes
  Actual total: 8 bytes
  Wasted (padding): 2 bytes

Lesson: Order fields by size (largest first) to minimize padding`
    },
    {
      example: 'Example 7: Input and Modification Loop',
      code: `#include <stdio.h>
#include <string.h>

struct Item {
    int itemId;
    char itemName[40];
    int quantity;
    float unitPrice;
};

int main() {
    struct Item items[2];
    
    printf("=== Inventory Management System ===\\n\\n");
    
    // Input data for each item
    for (int i = 0; i < 2; i++) {
        printf("Enter Item %d Details:\\n", i + 1);
        
        printf("Item ID: ");
        scanf("%d", &items[i].itemId);
        
        printf("Item Name: ");
        scanf("%s", items[i].itemName);
        
        printf("Quantity: ");
        scanf("%d", &items[i].quantity);
        
        printf("Unit Price: ");
        scanf("%f", &items[i].unitPrice);
        
        printf("\\n");
    }
    
    printf("=== Inventory Report ===\\n");
    printf("ID  | Name          | Qty | Price  | Total\\n");
    printf("----|---------------|-----|--------|--------\\n");
    
    float grandTotal = 0;
    for (int i = 0; i < 2; i++) {
        float itemTotal = items[i].quantity * items[i].unitPrice;
        grandTotal += itemTotal;
        
        printf("%d | %-13s | %3d | %.2f | %.2f\\n",
               items[i].itemId,
               items[i].itemName,
               items[i].quantity,
               items[i].unitPrice,
               itemTotal);
    }
    
    printf("----|---------------|-----|--------|--------\\n");
    printf("Grand Total: $%.2f\\n", grandTotal);
    
    return 0;
}`,
      explanation: [
        'Lines 5-9: Define Item struct for inventory',
        'Line 12: Create array of 2 Item structs',
        'Lines 17-31: Loop to input each item\'s data - scanf fills struct members',
        'Lines 37-46: Loop to display and calculate totals - access struct members in calculations',
        'Shows practical application: inventory management with struct arrays',
        'Key: Structs + loops = powerful data processing'
      ],
      output: `=== Inventory Management System ===

Enter Item 1 Details:
Item ID: 101
Item Name: Laptop
Quantity: 5
Unit Price: 50000.00

Enter Item 2 Details:
Item ID: 102
Item Name: Mouse
Quantity: 20
Unit Price: 500.00

=== Inventory Report ===
ID  | Name          | Qty | Price  | Total
----|---------------|-----|--------|--------
101 | Laptop        |   5 | 50000.00 | 250000.00
102 | Mouse         |  20 | 500.00 | 10000.00
----|---------------|-----|--------|--------
Grand Total: $260000.00`
    },
    {
      example: 'Example 8: Struct Comparison and Statistics',
      code: `#include <stdio.h>
#include <string.h>

struct Result {
    char studentName[40];
    int rollNo;
    int marks;
};

int main() {
    struct Result results[4];
    
    // Initialize results
    strcpy(results[0].studentName, "Raj");
    results[0].rollNo = 101;
    results[0].marks = 85;
    
    strcpy(results[1].studentName, "Priya");
    results[1].rollNo = 102;
    results[1].marks = 92;
    
    strcpy(results[2].studentName, "Vikram");
    results[2].rollNo = 103;
    results[2].marks = 78;
    
    strcpy(results[3].studentName, "Neha");
    results[3].rollNo = 104;
    results[3].marks = 88;
    
    printf("=== Exam Results Analysis ===\\n\\n");
    
    int maxMarks = results[0].marks;
    int minMarks = results[0].marks;
    int totalMarks = 0;
    struct Result topper = results[0];
    
    // Find max, min, calculate average
    for (int i = 0; i < 4; i++) {
        totalMarks += results[i].marks;
        
        if (results[i].marks > maxMarks) {
            maxMarks = results[i].marks;
            topper = results[i];
        }
        if (results[i].marks < minMarks) {
            minMarks = results[i].marks;
        }
    }
    
    float average = (float)totalMarks / 4;
    
    printf("Results Table:\\n");
    printf("Name      | Roll | Marks\\n");
    printf("----------|------|-------\\n");
    for (int i = 0; i < 4; i++) {
        printf("%-9s | %4d | %3d\\n", 
               results[i].studentName, 
               results[i].rollNo, 
               results[i].marks);
    }
    
    printf("\\nStatistics:\\n");
    printf("Highest Score: %d\\n", maxMarks);
    printf("Lowest Score: %d\\n", minMarks);
    printf("Average Score: %.2f\\n", average);
    printf("Topper: %s (Roll: %d, Marks: %d)\\n", 
           topper.studentName, topper.rollNo, topper.marks);
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Define Result struct with student info',
        'Lines 10-28: Initialize results array with 4 students',
        'Lines 33-46: Loop through all results to find max, min, and calculate average',
        'Line 38-42: Compare struct members, store entire struct of topper',
        'Line 47: Calculate average using struct member data',
        'Lines 50-60: Display formatted report with struct data',
        'Key: Struct arrays enable complex data analysis and statistics'
      ],
      output: `=== Exam Results Analysis ===

Results Table:
Name      | Roll | Marks
----------|------|-------
Raj       |  101 |  85
Priya     |  102 |  92
Vikram    |  103 |  78
Neha      |  104 |  88

Statistics:
Highest Score: 92
Lowest Score: 78
Average Score: 86.25
Topper: Priya (Roll: 102, Marks: 92)`
    },
    {
      example: 'Example 9: Safe Struct Initialization Patterns',
      code: `#include <stdio.h>
#include <string.h>

struct Config {
    char appName[50];
    int maxConnections;
    float timeout;
    char debugMode;
};

int main() {
    printf("=== Safe Struct Initialization Patterns ===\\n\\n");
    
    // Pattern 1: Zero initialization - safe, all fields zero
    struct Config config1 = {0};
    printf("After {0} initialization:\\n");
    printf("  appName: empty(%zu chars)\\n", strlen(config1.appName));
    printf("  maxConnections: %d\\n", config1.maxConnections);
    printf("  timeout: %.2f\\n", config1.timeout);
    printf("  debugMode: %d\\n\\n", config1.debugMode);
    
    // Pattern 2: Partial initialization - rest become zero
    struct Config config2 = { "MyApp" };
    printf("After partial init { \\"MyApp\\" }:\\n");
    printf("  appName: %s\\n", config2.appName);
    printf("  maxConnections: %d (zero)\\n", config2.maxConnections);
    printf("  timeout: %.2f (zero)\\n\\n", config2.timeout);
    
    // Pattern 3: Full initialization - all fields specified
    struct Config config3 = { "WebServer", 1000, 30.5, 1 };
    printf("After full init:\\n");
    printf("  appName: %s\\n", config3.appName);
    printf("  maxConnections: %d\\n", config3.maxConnections);
    printf("  timeout: %.2f\\n", config3.timeout);
    printf("  debugMode: %d\\n\\n", config3.debugMode);
    
    // Pattern 4: Manual initialization - verbose but clear
    struct Config config4;
    strcpy(config4.appName, "Database");
    config4.maxConnections = 500;
    config4.timeout = 60.0;
    config4.debugMode = 0;
    printf("After manual init:\\n");
    printf("  appName: %s\\n", config4.appName);
    printf("  maxConnections: %d\\n", config4.maxConnections);
    printf("  Timeout: %.2f seconds\\n", config4.timeout);
    
    return 0;
}`,
      explanation: [
        'Pattern 1 (line 15): {0} initializes all fields to zero/empty - SAFEST for uninitialized data',
        'Pattern 2 (line 25): Partial init - specify first field, rest become 0',
        'Pattern 3 (line 31): Full init - specify all in order matching declaration',
        'Pattern 4 (lines 37-41): Manual init - most explicit, useful for complex logic',
        'Using {0} prevents undefined behavior from uninitialized fields',
        'Key: Always initialize structs - uninitialized structs have garbage data!'
      ],
      output: `=== Safe Struct Initialization Patterns ===

After {0} initialization:
  appName: empty(0 chars)
  maxConnections: 0
  timeout: 0.00
  debugMode: 0

After partial init { "MyApp" }:
  appName: MyApp
  maxConnections: 0 (zero)
  timeout: 0.00 (zero)

After full init:
  appName: WebServer
  maxConnections: 1000
  timeout: 30.50
  debugMode: 1

After manual init:
  appName: Database
  maxConnections: 500
  Timeout: 60.00 seconds`
    },
    {
      example: 'Example 10: Validating and Protecting Struct Fields',
      code: `#include <stdio.h>
#include <string.h>

struct Account {
    int accountNumber;
    char holderName[50];
    float balance;
};

// Function to safely validate and set balance
void setBalance(struct Account *acc, float newBalance) {
    if (newBalance < 0) {
        printf("Error: Balance cannot be negative!\\n");
        return;
    }
    acc->balance = newBalance;
    printf("Balance updated to: $%.2f\\n", acc->balance);
}

// Function to safely get account info
void displayAccount(struct Account *acc) {
    if (acc == NULL) {
        printf("Error: Account pointer is NULL!\\n");
        return;
    }
    printf("Account: %d | Name: %s | Balance: $%.2f\\n", 
           acc->accountNumber, acc->holderName, acc->balance);
}

int main() {
    struct Account account;
    account.accountNumber = 12345;
    strcpy(account.holderName, "John Doe");
    account.balance = 5000.0;
    
    printf("=== Secure Account Management ===\\n\\n");
    
    displayAccount(&account);
    
    printf("\\nAttempting valid transaction:\\n");
    setBalance(&account, 7500.0);
    
    printf("\\nAttempting invalid transaction:\\n");
    setBalance(&account, -1000.0);  // Should reject
    
    printf("\\nFinal account status:\\n");
    displayAccount(&account);
    
    return 0;
}`,
      explanation: [
        'Lines 10-17: Function uses pointer to modify struct with validation',
        'Line 13: Check newBalance is not negative - prevent invalid data',
        'Line 15: Only update if valid - protects struct integrity',
        'Lines 20-27: Function validates pointer is not NULL before access',
        'Lines 34-35: Create account and initialize all fields safely',
        'Lines 40-47: Call functions with validation - prevents corrupt data',
        'Key: Validation functions protect struct data from invalid states'
      ],
      output: `=== Secure Account Management ===

Account: 12345 | Name: John Doe | Balance: $5000.00

Attempting valid transaction:
Balance updated to: $7500.00

Attempting invalid transaction:
Error: Balance cannot be negative!

Final account status:
Account: 12345 | Name: John Doe | Balance: $7500.00`
    }
  ],
  realWorldApplications: `Structs are used everywhere in professional C code. Database libraries use structs to represent records - each row is a struct. Graphics APIs use structs for vertices (x,y,z coordinates + color). Game engines use structs for entities (position, health, name). Operating systems use structs to manage processes, file descriptors, and network connections. Embedded systems use structs to organize hardware registers and sensor data. Networking code uses structs to represent packet headers and network addresses. Event-driven systems use structs to represent events with multiple pieces of information. Any real-world application managing related data uses structs intensively. Understanding structs is essential for systems programming, game development, and production software.`
};
