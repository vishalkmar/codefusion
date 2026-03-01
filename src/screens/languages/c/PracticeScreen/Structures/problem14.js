// Problem 14: Library Book Record

export const structProblem14 = {
  id: 'struct_library_book',
  title: 'Problem 14: Library Book Record',
  description: 'Store and display library book information',
  
  cProgram: `#include <stdio.h>

struct Date {
    int day;
    int month;
    int year;
};

struct Book {
    int bookId;
    char title[50];
    char author[50];
    float price;
    struct Date publishDate;
};

int main() {
    struct Book book;
    
    printf("Enter Book Information:\\n");
    printf("Book ID: ");
    scanf("%d", &book.bookId);
    
    printf("Title: ");
    scanf("%s", book.title);
    
    printf("Author: ");
    scanf("%s", book.author);
    
    printf("Price: ");
    scanf("%f", &book.price);
    
    printf("\\nEnter Publish Date:\\n");
    printf("Day: ");
    scanf("%d", &book.publishDate.day);
    
    printf("Month: ");
    scanf("%d", &book.publishDate.month);
    
    printf("Year: ");
    scanf("%d", &book.publishDate.year);
    
    printf("\\n=== Book Record ===\\n");
    printf("ID: %d\\n", book.bookId);
    printf("Title: %s\\n", book.title);
    printf("Author: %s\\n", book.author);
    printf("Price: Rs. %.2f\\n", book.price);
    printf("Published: %02d/%02d/%04d\\n", 
           book.publishDate.day, 
           book.publishDate.month, 
           book.publishDate.year);
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h library',
    'Step 2: Define struct Date',
    'Step 3: Define struct Book containing:',
    '  - Simple members: bookId, title, author, price',
    '  - Nested struct: publishDate',
    'Step 4: Declare book variable',
    'Step 5: Input all book details',
    'Step 6: Input publish date details',
    'Step 7: Access nested struct: book.publishDate.day',
    'Step 8: Display all information',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'id=101, title=Programming, author=Ritchie, price=500, date=1/1/1985',
      execution: [
        'book.bookId = 101',
        'book.title = "Programming"',
        'book.publishDate.day = 1'
      ],
      output: 'Book record with nested date'
    }
  ],

  output: `Enter Book Information:
Book ID: 101
Title: The C Programming
Author: Ritchie
Price: 500

Enter Publish Date:
Day: 1
Month: 1
Year: 1985

=== Book Record ===
ID: 101
Title: The C Programming
Author: Ritchie
Price: Rs. 500.00
Published: 01/01/1985`
};
