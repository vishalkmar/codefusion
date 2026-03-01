// Chapter 2: Struct and Arrays - Collections and Data Organization

export const structureChapter2 = {
  id: 'struct_arrays',
  title: 'Chapter 2: Struct and Arrays - Managing Collections of Structured Data',
  info: `Arrays of structures are fundamental for managing collections of related data. Instead of parallel arrays (separate arrays for each field), use struct arrays where each element is a complete record.

Compare two approaches:
WRONG (Parallel Arrays):
  int ids[100];
  char names[100][50];
  float salaries[100];
  // Hard to keep synchronized, updates risky

CORRECT (Struct Arrays):
  struct Employee employees[100];
  // Each employees[i] has id, name, salary together

Key benefits:
1. Data integrity - all fields for one record together
2. Easy to pass around - pass one struct instead of multiple arrays
3. Natural organization - mirrors real-world entities
4. Easier algorithms - iterate once through array of structs

Memory layout: Array of structs is contiguous in memory. If struct Employee = 60 bytes, Employee[100] = 6000 bytes continuous block. Cache-friendly for iteration.

Common patterns:
- Initialize arrays from user input or files
- Search/filter through array for matching records
- Calculate statistics across all records
- Sort records by specific fields
- Store dynamic counts of records`,
  useCases: [
    { case: 'Student Database', example: 'struct Student students[500]; Store 500 student records, each with roll, name, gpa' },
    { case: 'Inventory Management', example: 'struct Product products[1000]; Track product details, quantities, prices' },
    { case: 'Contact List', example: 'struct Contact contacts[1000]; Store phone contacts with name, email, phone' },
    { case: 'Gaming Leaderboard', example: 'struct Player players[100]; Track scores, names, levels of top 100 players' },
    { case: 'Sensor Data Logging', example: 'struct Reading readings[10000]; Store timestamp, temperature, pressure readings' },
    { case: 'Employee Records', example: 'struct Employee employees[500]; Store payroll, department, salary info for all employees' }
  ],
  features: [
    { feature: 'Array of Structs Declaration', example: 'struct Student students[100]; Creates array of 100 complete struct instances' },
    { feature: 'Access Array Elements', example: 'students[0].roll, students[5].name - access individual fields' },
    { feature: 'Loop Through Arrays', example: 'for(int i=0; i<100; i++) { students[i]... } - process all records' },
    { feature: 'Search in Arrays', example: 'Loop to find record matching condition (id, name, etc)' },
    { feature: 'Sort Array of Structs', example: 'qsort() or bubble sort - order by specific field' },
    { feature: 'Calculate Aggregates', example: 'Sum all fields, find max/min, calculate averages across records' }
  ],
  tricks: [
    {
      trick: 'Know actual array size to avoid buffer overflow in loops',
      description: 'Array declaration struct Student s[100] creates EXACTLY 100 elements. Accessing s[100] or beyond causes crash',
      example: `#include <stdio.h>

struct Book {
    int id;
    char title[50];
    float price;
};

int main() {
    struct Book library[3];  // EXACTLY 3 books
    
    // Safe: loop within bounds
    for (int i = 0; i < 3; i++) {
        printf("Book %d\\n", i);
    }
    
    // WRONG! Accesses beyond array
    // for (int i = 0; i <= 3; i++) {  // CRASH at i=3!
    //    library[i].id = i;
    // }
    
    // BEST: Use variable for size
    int maxBooks = 3;
    for (int i = 0; i < maxBooks; i++) {
        library[i].id = i + 1;
    }
    
    return 0;
}`
    },
    {
      trick: 'Pass array + size to functions for flexibility',
      description: 'Don\'t hardcode array size in functions. Pass size as parameter so function works with any array size',
      example: `#include <stdio.h>

struct Record {
    int id;
    char name[30];
};

// WRONG - hardcoded size 100
// void printRecords(struct Record r[100]) { ... }

// CORRECT - flexible with size parameter
void printRecords(struct Record records[], int count) {
    for (int i = 0; i < count; i++) {
        printf("ID: %d, Name: %s\\n", records[i].id, records[i].name);
    }
}

int main() {
    struct Record data1[10];
    printRecords(data1, 10);  // Works with 10
    
    struct Record data2[50];
    printRecords(data2, 50);  // Same function, 50 records
    // Without size parameter, wouldn't know how many to print!
    
    return 0;
}`
    },
    {
      trick: 'Initialize array with compound literals or loops',
      description: 'Small arrays can use {}, larger arrays need loops. Know when each is practical',
      example: `#include <stdio.h>
#include <string.h>

struct Point {
    int x, y;
};

int main() {
    // Small array - compound literal OK
    struct Point points[] = { {0,0}, {10,20}, {30,40} };
    
    // Large array - loop more practical
    struct Point grid[1000];
    for (int i = 0; i < 1000; i++) {
        grid[i].x = i % 100;
        grid[i].y = i / 100;
    }
    
    // Or from input
    struct Point input[100];
    for (int i = 0; i < 100; i++) {
        scanf("%d %d", &input[i].x, &input[i].y);
    }
    
    return 0;
}`
    },
    {
      trick: 'When searching, store count of actual records separately',
      description: 'Array size (e.g., 100) ≠ actual records stored (e.g., 47). Need variable to track how many are filled',
      example: `#include <stdio.h>
#include <string.h>

struct Student {
    int roll;
    char name[30];
    float gpa;
};

int main() {
    struct Student students[100];  // Capacity: 100
    int studentCount = 0;  // Actual count: 0
    
    // Read students until user inputs 0
    int roll;
    while (scanf("%d", &roll) && roll != 0) {
        students[studentCount].roll = roll;
        scanf("%s", students[studentCount].name);
        scanf("%f", &students[studentCount].gpa);
        studentCount++;  // Increment actual count
        
        if (studentCount >= 100) break;  // Don't exceed capacity
    }
    
    // Print only actual records, not all 100!
    printf("Total students: %d\\n", studentCount);
    for (int i = 0; i < studentCount; i++) {  // Use studentCount!
        printf("%d. %s: %.2f\\n", i+1, students[i].name, students[i].gpa);
    }
    
    return 0;
}`
    },
    {
      trick: 'For sorting array of structs, compare on specific field',
      description: 'When sorting, decide which field to sort by. Use qsort() with comparator function',
      example: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Employee {
    int empid;
    char name[30];
    float salary;
};

// Comparator for qsort - sorts by salary ascending
int compareSalary(const void *a, const void *b) {
    struct Employee *e1 = (struct Employee *)a;
    struct Employee *e2 = (struct Employee *)b;
    
    if (e1->salary < e2->salary) return -1;
    if (e1->salary > e2->salary) return 1;
    return 0;
}

int main() {
    struct Employee emp[] = {
        {102, "Priya", 60000.0},
        {101, "Raj", 50000.0},
        {103, "Neha", 70000.0}
    };
    
    int count = 3;
    
    printf("Before sort (by salary):\\n");
    for (int i = 0; i < count; i++) {
        printf("%s: %.0f\\n", emp[i].name, emp[i].salary);
    }
    
    qsort(emp, count, sizeof(struct Employee), compareSalary);
    
    printf("\\nAfter sort:\\n");
    for (int i = 0; i < count; i++) {
        printf("%s: %.0f\\n", emp[i].name, emp[i].salary);
    }
    
    return 0;
}`
    }
  ],
  codeExamples: [
    {
      example: 'Example 1: Array of Structs - Student Records Collection',
      code: `#include <stdio.h>
#include <string.h>

struct Student {
    int rollNo;
    char name[40];
    float gpa;
    int year;
};

int main() {
    // Array of structures
    struct Student students[3];
    
    // Initialize first student
    students[0].rollNo = 101;
    strcpy(students[0].name, "Alice");
    students[0].gpa = 9.2;
    students[0].year = 2;
    
    // Initialize second student
    students[1].rollNo = 102;
    strcpy(students[1].name, "Bob");
    students[1].gpa = 8.5;
    students[1].year = 2;
    
    // Initialize third student
    students[2].rollNo = 103;
    strcpy(students[2].name, "Charlie");
    students[2].gpa = 8.9;
    students[2].year = 3;
    
    printf("=== Student Records ===\\n");
    printf("Roll | Name      | GPA  | Year\\n");
    printf("----|-----------|------|-----\\n");
    
    // Loop through array to display
    for (int i = 0; i < 3; i++) {
        printf("%4d | %-9s | %.2f | %4d\\n", 
               students[i].rollNo, 
               students[i].name, 
               students[i].gpa, 
               students[i].year);
    }
    
    // Calculate and display average GPA
    float totalGpa = 0;
    for (int i = 0; i < 3; i++) {
        totalGpa += students[i].gpa;
    }
    printf("\\nAverage GPA: %.2f\\n", totalGpa / 3);
    
    return 0;
}`,
      explanation: [
        'Lines 5-10: Define Student struct with roll, name, gpa, year',
        'Line 13: Declare array of 3 Student structs',
        'Lines 16-28: Initialize each array element by accessing with index and dot operator',
        'Lines 33-37: Display data - loop through array accessing each student',
        'Lines 40-44: Calculate aggregate - sum GPA across all students and average',
        'Key: Each students[i] is a complete struct with all 4 fields'
      ],
      output: `=== Student Records ===
Roll | Name      | GPA  | Year
----|-----------|------|-----
 101 | Alice     | 9.20 | 2
 102 | Bob       | 8.50 | 2
 103 | Charlie   | 8.90 | 3

Average GPA: 8.87`
    },
    {
      example: 'Example 2: Reading and Storing Collections of Structs',
      code: `#include <stdio.h>
#include <string.h>

struct Product {
    int productId;
    char name[40];
    int quantity;
    float price;
};

int main() {
    struct Product inventory[5];
    int count = 0;
    
    printf("=== Product Entry System ===\\n");
    printf("Enter up to 5 products (ID=0 to stop):\\n\\n");
    
    // Input loop - read until user enters 0
    while (count < 5) {
        printf("Product %d:\\n", count + 1);
        
        printf("Product ID (0 to quit): ");
        scanf("%d", &inventory[count].productId);
        
        // Break if user enters 0
        if (inventory[count].productId == 0) break;
        
        printf("Product Name: ");
        scanf("%s", inventory[count].name);
        
        printf("Quantity: ");
        scanf("%d", &inventory[count].quantity);
        
        printf("Price: $");
        scanf("%f", &inventory[count].price);
        
        count++;  // Increment count of actual products entered
        printf("\\n");
    }
    
    // Display all entered products
    if (count > 0) {
        printf("\\n=== Inventory Report ===\\n");
        printf("ID | Product      | Qty | Price   | Total\\n");
        printf("----|--------------|-----|---------|--------\\n");
        
        float grandTotal = 0;
        for (int i = 0; i < count; i++) {
            float total = inventory[i].quantity * inventory[i].price;
            grandTotal += total;
            
            printf("%3d | %-12s | %3d | $%7.2f | $%8.2f\\n",
                   inventory[i].productId,
                   inventory[i].name,
                   inventory[i].quantity,
                   inventory[i].price,
                   total);
        }
        
        printf("----|--------------|-----|---------|--------\\n");
        printf("Grand Total: $%.2f\\n", grandTotal);
    } else {
        printf("No products entered.\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Define Product struct',
        'Lines 12-13: Array and count variable - track how many products stored',
        'Lines 19-35: Input loop - read products until user enters 0 or array full',
        'Line 24: Check if user entered 0 to quit early',
        'Line 33: Increment count - tracks actual number of products',
        'Lines 39-50: Display loop uses count, not array size - only print entered products',
        'Key: Separate loop for input collection and display/processing'
      ],
      output: `=== Product Entry System ===
Enter up to 5 products (ID=0 to stop):

Product 1:
Product ID (0 to quit): 1001
Product Name: Laptop
Quantity: 3
Price: $50000.00

Product 2:
Product ID (0 to quit): 1002
Product Name: Mouse
Quantity: 10
Price: $500.00

Product 3:
Product ID (0 to quit): 0

=== Inventory Report ===
ID | Product      | Qty | Price   | Total
----|--------------|-----|---------|--------
1001 | Laptop       |   3 | $50000.00 | $150000.00
1002 | Mouse        |  10 | $   500.00 | $  5000.00
----|--------------|-----|---------|--------
Grand Total: $155000.00`
    },
    {
      example: 'Example 3: Searching and Filtering Array of Structs',
      code: `#include <stdio.h>
#include <string.h>

struct Employee {
    int empId;
    char name[40];
    char department[30];
    float salary;
};

int main() {
    struct Employee staff[] = {
        {1001, "John Wilson", "IT", 60000.0},
        {1002, "Sarah Jones", "HR", 50000.0},
        {1003, "Mike Brown", "IT", 65000.0},
        {1004, "Emma Davis", "Finance", 55000.0},
        {1005, "Alex Miller", "IT", 58000.0}
    };
    
    int totalEmployees = 5;
    
    printf("=== Employee Search System ===\\n\\n");
    
    // Search 1: Find by department
    printf("All IT Department Employees:\\n");
    printf("ID   | Name          | Salary\\n");
    printf("----|---------------|--------\\n");
    
    int itCount = 0;
    for (int i = 0; i < totalEmployees; i++) {
        if (strcmp(staff[i].department, "IT") == 0) {
            printf("%4d | %-13s | $%.0f\\n", 
                   staff[i].empId, staff[i].name, staff[i].salary);
            itCount++;
        }
    }
    printf("Found %d IT employees\\n\\n", itCount);
    
    // Search 2: Find employee by ID
    printf("Search by ID: 1003\\n");
    int searchId = 1003;
    int found = 0;
    
    for (int i = 0; i < totalEmployees; i++) {
        if (staff[i].empId == searchId) {
            printf("Found: %s - %s - $%.0f\\n", 
                   staff[i].name, staff[i].department, staff[i].salary);
            found = 1;
            break;  // Stop after finding first match
        }
    }
    
    if (!found) {
        printf("Employee ID %d not found\\n", searchId);
    }
    
    // Search 3: Find highest salary
    printf("\\nHighest Salary Employee:\\n");
    float maxSalary = staff[0].salary;
    int maxIndex = 0;
    
    for (int i = 1; i < totalEmployees; i++) {
        if (staff[i].salary > maxSalary) {
            maxSalary = staff[i].salary;
            maxIndex = i;
        }
    }
    
    printf("%s (%s) - $%.0f\\n", 
           staff[maxIndex].name, 
           staff[maxIndex].department, 
           staff[maxIndex].salary);
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Define Employee struct',
        'Lines 11-17: Initialize array of 5 employees',
        'Lines 27-36: Search 1 - loop through filtering by department equals "IT"',
        'Line 31: strcmp() compares strings - find matching department',
        'Lines 40-51: Search 2 - find by ID using loop and early exit with break',
        'Line 48: !found checks if ID was not found',
        'Lines 53-67: Search 3 - find record with maximum salary value',
        'Key: Different search patterns applied to struct arrays'
      ],
      output: `=== Employee Search System ===

All IT Department Employees:
ID   | Name          | Salary
----|---------------|--------
1001 | John Wilson   | $60000
1003 | Mike Brown    | $65000
1005 | Alex Miller   | $58000
Found 3 IT employees

Search by ID: 1003
Found: Mike Brown - IT - $65000

Highest Salary Employee:
Mike Brown (IT) - $65000`
    },
    {
      example: 'Example 4: Arrays of Structs in Nested Loops - Complex Processing',
      code: `#include <stdio.h>
#include <string.h>

struct Student {
    int rollNo;
    char name[30];
};

struct Assignment {
    int assignmentNo;
    float marks;
};

int main() {
    // Parallel arrays - each student has 3 assignments
    struct Student students[] = {
        {101, "Raj"},
        {102, "Priya"},
        {103, "Vikram"}
    };
    
    struct Assignment submissions[3][3] = {
        {{1, 85.0}, {2, 92.0}, {3, 88.0}},  // Raj's assignments
        {{1, 90.0}, {2, 87.0}, {3, 95.0}},  // Priya's assignments
        {{1, 78.0}, {2, 82.0}, {3, 80.0}}   // Vikram's assignments
    };
    
    int numStudents = 3;
    int numAssignments = 3;
    
    printf("=== Assignment Marks Report ===\\n\\n");
    
    // Nested loop - for each student, display all assignments
    for (int i = 0; i < numStudents; i++) {
        printf("Student: %s (Roll: %d)\\n", 
               students[i].name, students[i].rollNo);
        printf("  Assignments:\\n");
        
        float studentTotal = 0;
        for (int j = 0; j < numAssignments; j++) {
            printf("    A%d: %.0f\\n", 
                   submissions[i][j].assignmentNo, 
                   submissions[i][j].marks);
            studentTotal += submissions[i][j].marks;
        }
        
        float average = studentTotal / numAssignments;
        printf("  Average: %.1f\\n\\n", average);
    }
    
    // Calculate class statistics
    printf("=== Class Statistics ===\\n");
    float totalAllMarks = 0;
    int totalMarks = numStudents * numAssignments;
    
    for (int i = 0; i < numStudents; i++) {
        for (int j = 0; j < numAssignments; j++) {
            totalAllMarks += submissions[i][j].marks;
        }
    }
    
    float classAverage = totalAllMarks / totalMarks;
    printf("Class Average: %.2f\\n", classAverage);
    
    return 0;
}`,
      explanation: [
        'Lines 5-11: Define Student and Assignment structs',
        'Lines 15-27: 2D array of Assignment structs - each student has 3 assignments',
        'Lines 34-49: Nested loop - outer for each student, inner for each assignment',
        'Line 37-38: Access outer array element (student)',
        'Line 43: Access inner array element (assignment)',
        'Lines 52-60: Double nested loop to calculate class-wide statistics',
        'Key: 2D struct arrays useful for matrix-like data (students × assignments)'
      ],
      output: `=== Assignment Marks Report ===

Student: Raj (Roll: 101)
  Assignments:
    A1: 85
    A2: 92
    A3: 88
  Average: 88.3

Student: Priya (Roll: 102)
  Assignments:
    A1: 90
    A2: 87
    A3: 95
  Average: 90.7

Student: Vikram (Roll: 103)
  Assignments:
    A1: 78
    A2: 82
    A3: 80
  Average: 80.0

=== Class Statistics ===
Class Average: 86.44`
    },
    {
      example: 'Example 5: Modifying and Updating Records in Struct Arrays',
      code: `#include <stdio.h>
#include <string.h>

struct BookRecord {
    int bookId;
    char title[50];
    int copiesAvailable;
    float price;
};

int main() {
    struct BookRecord library[] = {
        {101, "C Fundamentals", 5, 350.0},
        {102, "Algorithms", 3, 450.0},
        {103, "Data Structures", 2, 500.0},
        {104, "Operating Systems", 1, 600.0}
    };
    
    int totalBooks = 4;
    
    printf("=== Library Management System ===\\n\\n");
    
    // Display initial inventory
    printf("Initial Inventory:\\n");
    printf("ID  | Title               | Available | Price\\n");
    printf("----|---------------------|-----------|-------\\n");
    
    for (int i = 0; i < totalBooks; i++) {
        printf("%3d | %-19s | %9d | %.0f\\n", 
               library[i].bookId, 
               library[i].title, 
               library[i].copiesAvailable, 
               library[i].price);
    }
    
    // Simulate book issue - search and update
    printf("\\n--- Borrowing 1 copy of Book 102 ---\\n");
    int borrowId = 102;
    for (int i = 0; i < totalBooks; i++) {
        if (library[i].bookId == borrowId) {
            if (library[i].copiesAvailable > 0) {
                library[i].copiesAvailable--;  // Decrement
                printf("Book issued. Copies left: %d\\n", 
                       library[i].copiesAvailable);
            } else {
                printf("Sorry, no copies available\\n");
            }
            break;
        }
    }
    
    // Update price for book 103
    printf("\\n--- Price Update for Book 103 ---\\n");
    int updateId = 103;
    for (int i = 0; i < totalBooks; i++) {
        if (library[i].bookId == updateId) {
            printf("Old price: %.0f\\n", library[i].price);
            library[i].price = 480.0;  // Update price
            printf("New price: %.0f\\n", library[i].price);
            break;
        }
    }
    
    // Display updated inventory
    printf("\\nUpdated Inventory:\\n");
    printf("ID  | Title               | Available | Price\\n");
    printf("----|---------------------|-----------|-------\\n");
    
    for (int i = 0; i < totalBooks; i++) {
        printf("%3d | %-19s | %9d | %.0f\\n", 
               library[i].bookId, 
               library[i].title, 
               library[i].copiesAvailable, 
               library[i].price);
    }
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Define BookRecord struct with available copies and price',
        'Lines 11-17: Initialize library array with 4 books',
        'Lines 21-32: Display initial state - loop shows all records',
        'Lines 35-48: Update operation - find book by ID, decrement copies (issue book)',
        'Line 43: library[i].copiesAvailable-- modifies struct member in array',
        'Lines 51-61: Another update - find by ID, modify price field',
        'Lines 65-72: Display updated state - changes are reflected',
        'Key: Search to find record, then modify struct member directly'
      ],
      output: `=== Library Management System ===

Initial Inventory:
ID  | Title               | Available | Price
----|---------------------|-----------|-------
101 | C Fundamentals      |         5 | 350
102 | Algorithms          |         3 | 450
103 | Data Structures     |         2 | 500
104 | Operating Systems   |         1 | 600

--- Borrowing 1 copy of Book 102 ---
Book issued. Copies left: 2

--- Price Update for Book 103 ---
Old price: 500
New price: 480

Updated Inventory:
ID  | Title               | Available | Price
----|---------------------|-----------|-------
101 | C Fundamentals      |         5 | 350
102 | Algorithms          |         2 | 450
103 | Data Structures     |         2 | 480
104 | Operating Systems   |         1 | 600`
    },
    {
      example: 'Example 6: Sorting Array of Structs by Field',
      code: `#include <stdio.h>
#include <string.h>
#include <stdlib.h>

struct Player {
    int playerId;
    char name[30];
    int score;
};

// Comparator function - sorts by score (descending)
int compareScore(const void *a, const void *b) {
    struct Player *p1 = (struct Player *)a;
    struct Player *p2 = (struct Player *)b;
    
    // Descending: higher scores first
    if (p1->score < p2->score) return 1;
    if (p1->score > p2->score) return -1;
    return 0;
}

int main() {
    struct Player players[] = {
        {1, "Alice", 450},
        {2, "Bob", 380},
        {3, "Charlie", 510},
        {4, "Diana", 490},
        {5, "Eve", 400}
    };
    
    int count = 5;
    
    printf("=== Gaming Leaderboard ===\\n\\n");
    
    printf("Before Sorting:\\n");
    printf("Rank | Name      | Score\\n");
    printf("----|-----------|-------\\n");
    for (int i = 0; i < count; i++) {
        printf("%4d | %-9s | %5d\\n", 
               i+1, players[i].name, players[i].score);
    }
    
    // Sort array of structs by score using qsort
    qsort(players, count, sizeof(struct Player), compareScore);
    
    printf("\\nAfter Sorting (by Score - Highest First):\\n");
    printf("Rank | Name      | Score\\n");
    printf("----|-----------|-------\\n");
    for (int i = 0; i < count; i++) {
        printf("%4d | %-9s | %5d\\n", 
               i+1, players[i].name, players[i].score);
    }
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Define Player struct with score',
        'Lines 11-18: Comparator function - returns value to determine sort order',
        'Line 16-17: Return 1 if p1<p2 (swap), -1 if p1>p2 (no swap), 0 if equal',
        'Lines 22-28: Initialize players array with different scores',
        'Line 43: qsort() - sorts array in place using comparator function',
        'Line 43 params: array, count, size of each element, comparator function',
        'Key: qsort() is standard library function for sorting any data type'
      ],
      output: `=== Gaming Leaderboard ===

Before Sorting:
Rank | Name      | Score
----|-----------|-------
   1 | Alice     |   450
   2 | Bob       |   380
   3 | Charlie   |   510
   4 | Diana     |   490
   5 | Eve       |   400

After Sorting (by Score - Highest First):
Rank | Name      | Score
----|-----------|-------
   1 | Charlie   |   510
   2 | Diana     |   490
   3 | Alice     |   450
   4 | Eve       |   400
   5 | Bob       |   380`
    },
    {
      example: 'Example 7: Dynamic Counting with Struct Arrays',
      code: `#include <stdio.h>
#include <string.h>

struct Order {
    int orderId;
    char customerName[30];
    float amount;
    char status[15];
};

int main() {
    struct Order orders[100];  // Max 100 orders
    int orderCount = 0;  // Track actual orders
    
    printf("=== Order Management System ===\\n\\n");
    
    // Simulate adding orders until user stops
    orders[0] = {1001, "Company A", 5000.0, "Completed"};
    orderCount++;
    
    orders[1] = {1002, "Company B", 3500.0, "Pending"};
    orderCount++;
    
    orders[2] = {1003, "Company C", 7200.0, "Completed"};
    orderCount++;
    
    orders[3] = {1004, "Company D", 2100.0, "Pending"};
    orderCount++;
    
    printf("Total Orders: %d\\n\\n", orderCount);
    
    // Display all orders
    printf("All Orders:\\n");
    printf("ID   | Customer      | Amount    | Status\\n");
    printf("----|---------------|-----------|----------\\n");
    
    for (int i = 0; i < orderCount; i++) {
        printf("%4d | %-13s | $%8.2f | %-8s\\n", 
               orders[i].orderId, 
               orders[i].customerName, 
               orders[i].amount, 
               orders[i].status);
    }
    
    // Count by status
    int completedCount = 0;
    int pendingCount = 0;
    float totalAmount = 0;
    
    for (int i = 0; i < orderCount; i++) {
        if (strcmp(orders[i].status, "Completed") == 0) {
            completedCount++;
        } else if (strcmp(orders[i].status, "Pending") == 0) {
            pendingCount++;
        }
        totalAmount += orders[i].amount;
    }
    
    printf("\\n=== Summary ===\\n");
    printf("Total Orders: %d\\n", orderCount);
    printf("Completed: %d\\n", completedCount);
    printf("Pending: %d\\n", pendingCount);
    printf("Total Amount: $%.2f\\n", totalAmount);
    printf("Average Order: $%.2f\\n", totalAmount / orderCount);
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Define Order struct',
        'Lines 11-12: Array with max capacity (100) and actual count (0)',
        'Lines 18-26: Add orders and increment orderCount for each',
        'Lines 36-41: Display loop uses orderCount, not 100',
        'Lines 45-54: Count orders by status using string comparison in loop',
        'Line 47: strcmp() finds completed orders',
        'Lines 58-61: Display summary statistics calculated from actual orders',
        'Key: Always track actual count separately from array capacity'
      ],
      output: `=== Order Management System ===

Total Orders: 4

All Orders:
ID   | Customer      | Amount    | Status
----|---------------|-----------|----------
1001 | Company A     | $5000.00 | Completed
1002 | Company B     | $3500.00 | Pending
1003 | Company C     | $7200.00 | Completed
1004 | Company D     | $2100.00 | Pending

=== Summary ===
Total Orders: 4
Completed: 2
Pending: 2
Total Amount: $17800.00
Average Order: $4450.00`
    },
    {
      example: 'Example 8: Aggregation - Statistics from Struct Arrays',
      code: `#include <stdio.h>
#include <string.h>

struct Sales {
    char month[15];
    char product[20];
    float revenue;
};

int main() {
    struct Sales data[] = {
        {"January", "Laptop", 150000.0},
        {"January", "Mouse", 15000.0},
        {"February", "Laptop", 180000.0},
        {"February", "Mouse", 18000.0},
        {"March", "Laptop", 165000.0},
        {"March", "Mouse", 20000.0}
    };
    
    int dataCount = 6;
    
    printf("=== Sales Report Analysis ===\\n\\n");
    
    // Total revenue
    float totalRevenue = 0;
    for (int i = 0; i < dataCount; i++) {
        totalRevenue += data[i].revenue;
    }
    
    // Revenue by product
    printf("Revenue by Product:\\n");
    float laptopRevenue = 0, mouseRevenue = 0;
    for (int i = 0; i < dataCount; i++) {
        if (strcmp(data[i].product, "Laptop") == 0) {
            laptopRevenue += data[i].revenue;
        } else if (strcmp(data[i].product, "Mouse") == 0) {
            mouseRevenue += data[i].revenue;
        }
    }
    printf("  Laptop: $%.0f\\n", laptopRevenue);
    printf("  Mouse: $%.0f\\n", mouseRevenue);
    
    // Revenue by month
    printf("\\nRevenue by Month:\\n");
    float janRevenue = 0, febRevenue = 0, marRevenue = 0;
    for (int i = 0; i < dataCount; i++) {
        if (strcmp(data[i].month, "January") == 0) {
            janRevenue += data[i].revenue;
        } else if (strcmp(data[i].month, "February") == 0) {
            febRevenue += data[i].revenue;
        } else if (strcmp(data[i].month, "March") == 0) {
            marRevenue += data[i].revenue;
        }
    }
    printf("  January: $%.0f\\n", janRevenue);
    printf("  February: $%.0f\\n", febRevenue);
    printf("  March: $%.0f\\n", marRevenue);
    
    // Average per transaction
    float avgTransaction = totalRevenue / dataCount;
    printf("\\nAverage Transaction: $%.0f\\n", avgTransaction);
    printf("Total Revenue: $%.0f\\n", totalRevenue);
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: Define Sales struct with month, product, revenue',
        'Lines 10-17: Initialize sales data for different months and products',
        'Lines 24-27: Calculate total revenue - sum all revenue fields',
        'Lines 30-38: Calculate by product - filter records and sum matching product',
        'Line 32: strcmp() finds matching product strings',
        'Lines 42-54: Calculate by month - filter records and sum matching month',
        'Line 58-59: Calculate average per transaction',
        'Key: Multiple filtering passes on struct array for different metrics'
      ],
      output: `=== Sales Report Analysis ===

Revenue by Product:
  Laptop: $495000
  Mouse: $53000

Revenue by Month:
  January: $165000
  February: $198000
  March: $185000

Average Transaction: $110500
Total Revenue: $548000`
    },
    {
      example: 'Example 9: Copying and Comparing Records',
      code: `#include <stdio.h>
#include <string.h>

struct Course {
    int courseId;
    char courseName[40];
    int credits;
};

int main() {
    struct Course course1;
    course1.courseId = 201;
    strcpy(course1.courseName, "Advanced C");
    course1.credits = 4;
    
    printf("=== Course Management ===\\n\\n");
    
    printf("Original Course:\\n");
    printf("ID: %d, Name: %s, Credits: %d\\n", 
           course1.courseId, course1.courseName, course1.credits);
    
    // Copy entire struct
    struct Course course2 = course1;  // Struct assignment copies all fields
    
    printf("\\nCopied Course (identical):\\n");
    printf("ID: %d, Name: %s, Credits: %d\\n", 
           course2.courseId, course2.courseName, course2.credits);
    
    // Modify copy
    course2.credits = 3;
    strcpy(course2.courseName, "Basic C");
    
    printf("\\nAfter modifying copy:\\n");
    printf("Original: %d credits, %s\\n", course1.credits, course1.courseName);
    printf("Copy: %d credits, %s\\n", course2.credits, course2.courseName);
    
    // Array of courses
    struct Course curriculum[3];
    curriculum[0] = course1;
    curriculum[1] = course2;
    curriculum[2] = {301, "Database Design", 4};
    
    printf("\\n=== Course Curriculum ===\\n");
    for (int i = 0; i < 3; i++) {
        printf("%d. %s (%d credits)\\n", 
               i+1, curriculum[i].courseName, curriculum[i].credits);
    }
    
    return 0;
}`,
      explanation: [
        'Lines 10-14: Create and initialize course1',
        'Lines 19-20: Display course1 data',
        'Line 23: struct Course course2 = course1; copies ALL fields',
        'Line 27: course2 is identical to course1 after assignment',
        'Lines 30-31: Modify course2 - doesn\'t affect course1 (independent copy)',
        'Lines 34-36: Verify both are independent after modification',
        'Lines 40-42: Use structs in array - each element can be assigned',
        'Key: Struct assignment creates complete independent copy'
      ],
      output: `=== Course Management ===

Original Course:
ID: 201, Name: Advanced C, Credits: 4

Copied Course (identical):
ID: 201, Name: Advanced C, Credits: 4

After modifying copy:
Original: 4 credits, Advanced C
Copy: 3 credits, Basic C

=== Course Curriculum ===
1. Advanced C (4 credits)
2. Basic C (3 credits)
3. Database Design (4 credits)`
    },
    {
      example: 'Example 10: Practical Mini System - Library Checkout',
      code: `#include <stdio.h>
#include <string.h>

#define MAX_BOOKS 50
#define MAX_CHECKOUTS 200

struct Book {
    int bookId;
    char title[40];
    int availableCopies;
};

struct Checkout {
    int checkoutId;
    int bookId;
    char memberName[30];
    char checkoutDate[20];
};

int main() {
    struct Book books[MAX_BOOKS];
    struct Checkout checkouts[MAX_CHECKOUTS];
    
    int bookCount = 0;
    int checkoutCount = 0;
    
    // Initialize books
    books[0] = {101, "The C Book", 3};
    books[1] = {102, "Algorithms", 2};
    books[2] = {103, "Data Structures", 5};
    bookCount = 3;
    
    printf("=== Library Management System ===\\n\\n");
    
    printf("Available Books:\\n");
    printf("ID  | Title              | Copies\\n");
    printf("----|-------------------|-------\\n");
    for (int i = 0; i < bookCount; i++) {
        printf("%3d | %-17s | %6d\\n", 
               books[i].bookId, books[i].title, books[i].availableCopies);
    }
    
    // Register checkouts
    checkouts[0] = {1, 101, "Raj", "2024-01-15"};
    checkouts[1] = {2, 102, "Priya", "2024-01-16"};
    checkouts[2] = {3, 101, "John", "2024-01-17"};
    checkoutCount = 3;
    
    // Update available copies based on checkouts
    for (int i = 0; i < checkoutCount; i++) {
        for (int j = 0; j < bookCount; j++) {
            if (books[j].bookId == checkouts[i].bookId) {
                books[j].availableCopies--;
                break;
            }
        }
    }
    
    printf("\\nCheckout Records:\\n");
    printf("ID | Member        | Book ID | Date\\n");
    printf("----|--------------|---------|----------\\n");
    for (int i = 0; i < checkoutCount; i++) {
        printf("%3d | %-12s | %7d | %s\\n", 
               checkouts[i].checkoutId, 
               checkouts[i].memberName, 
               checkouts[i].bookId, 
               checkouts[i].checkoutDate);
    }
    
    printf("\\nUpdated Book Availability:\\n");
    printf("ID  | Title              | Copies\\n");
    printf("----|-------------------|-------\\n");
    for (int i = 0; i < bookCount; i++) {
        printf("%3d | %-17s | %6d\\n", 
               books[i].bookId, books[i].title, books[i].availableCopies);
    }
    
    return 0;
}`,
      explanation: [
        'Lines 5-18: Define Book and Checkout structs',
        'Lines 20-21: Declare arrays for books and checkouts',
        'Lines 23-24: Track count of actual records in each array',
        'Lines 27-30: Initialize 3 books with copies available',
        'Lines 40-45: Initialize 3 checkout records',
        'Lines 48-56: Update available copies - nested loop matches bookId and decrements',
        'Lines 59-65: Display checkout records using checkout count',
        'Lines 68-73: Show updated book availability after checkouts',
        'Key: Practical system combining multiple struct arrays and cross-referencing'
      ],
      output: `=== Library Management System ===

Available Books:
ID  | Title              | Copies
----|-------------------|-------
101 | The C Book         |      3
102 | Algorithms         |      2
103 | Data Structures    |      5

Checkout Records:
ID | Member        | Book ID | Date
----|--------------|---------|----------
  1 | Raj           |     101 | 2024-01-15
  2 | Priya         |     102 | 2024-01-16
  3 | John          |     101 | 2024-01-17

Updated Book Availability:
ID  | Title              | Copies
----|-------------------|-------
101 | The C Book         |      1
102 | Algorithms         |      1
103 | Data Structures    |      5`
    }
  ],
  realWorldApplications: `Arrays of structs are the backbone of database systems, inventory management, and data analysis. E-commerce systems use struct arrays to store product catalogs and customer orders. Banking systems use struct arrays for transaction records and account details. Social media platforms use struct arrays to store posts, comments, user profiles. Scientific research uses struct arrays for experimental data collection. Game development uses struct arrays for sprite data, collision objects, particle systems. File systems use struct arrays to manage directory entries and file metadata. Any system managing collections of related records uses struct arrays extensively.`
};
