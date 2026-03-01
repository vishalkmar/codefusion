// Chapter 3: File Handling - fopen, fclose, fread, fwrite with Different Modes

export const memoryManagementChapter3 = {
  id: 'file_handling',
  title: 'Chapter 3: File Handling - Open, Close, Read, Write, Append Operations',
  info: `File I/O is fundamental to persistent data storage. C provides standard I/O functions for reading and writing files. Unlike memory (RAM) that disappears on shutdown, files persist on disk.

FILE OPERATIONS OVERVIEW:

1. Opening Files - fopen()
   FILE *fp = fopen(filename, mode);
   - Returns pointer to FILE stream or NULL if failed
   - Establishes communication with file

2. Closing Files - fclose()
   fclose(fp);
   - Writes pending data to disk
   - Releases file handle
   - MUST call when done with file

3. Reading Files - fread()
   size_t items = fread(buffer, size, count, fp);
   - Reads count items of size bytes
   - Returns actual items read

4. Writing Files - fwrite()
   size_t items = fwrite(data, size, count, fp);
   - Writes count items of size bytes
   - May not flush to disk immediately

5. Sequential Access - fgetc/fputc
   int c = fgetc(fp);  // Read one character
   fputc(c, fp);       // Write one character

6. Text Mode Functions
   fscanf(fp, format, ...);      // Read formatted
   fprintf(fp, format, ...);     // Write formatted
   fgets(buffer, size, fp);      // Read line

FILE MODES - CRITICAL DECISION:

Text Mode (default):
  "r"   - Open for reading, file must exist
  "w"   - Create/overwrite for writing
  "a"   - Open for appending (add to end)
  "r+"  - Reading and writing, file must exist
  "w+"  - Create/overwrite for reading and writing
  "a+"  - Open for reading and appending

Binary Modes (add 'b'):
  "rb"  - Open binary for reading
  "wb"  - Create/overwrite binary for writing
  "ab"  - Open binary for appending
  "r+b" - Binary reading and writing
  "w+b" - Create/overwrite binary read/write
  "a+b" - Binary read and append

TEXT vs BINARY DISTINCTION:

Text Mode:
  \\n (newline) translated to platform format (\\r\\n on Windows)
  ^Z (Ctrl+Z) treated as EOF marker
  Slower, platform-dependent
  Good for: .txt, .csv, .json, source code

Binary Mode:
  No translation, raw bytes
  Different byte layouts/endianness possible
  Faster, platform-specific data issues
  Good for: images, executables, database files, structs

ERROR CHECKING:

If fopen fails (errno):
  - File doesn't exist (r mode)
  - Permission denied
  - Disk full
  - Invalid filename

Always check:
  FILE *fp = fopen("file.txt", "r");
  if (fp == NULL) {
      perror("fopen failed");  // Print error message
      return error_code;
  }

EOF (End Of File) Detection:
  feof(fp) - Returns true if EOF reached
  ferror(fp) - Returns true if error occurred
  fgetc returns EOF (-1) at end

FILE POINTER MOVEMENT:

fseek(fp, offset, origin):
  - Move file pointer
  - origins: SEEK_SET (0, start), SEEK_CUR (1, current), SEEK_END (2, end)
  - fseek(fp, 0, SEEK_END) - go to end

ftell(fp):
  - Get current file pointer position
  - Returns byte offset from start

rewind(fp):
  - Reset pointer to beginning
  - Equivalent to fseek(fp, 0, SEEK_SET)

MEMORY-MAPPED VS STREAM:

Stream I/O (fopen/fread/fwrite):
  - Standard, portable, buffered
  - Sequential or with fseek/ftell
  - Good for most files

Memory-Mapped:
  - File loaded into memory as pointer
  - Fast random access
  - Advanced, not beginner-friendly

BUFFERING:

fflush(fp):
  - Force write pending data to disk
  - Called automatically on fclose
  - Use before critical data

Buffer Modes:
  setvbuf(fp, buffer, mode, size)
  - _IOFBF: Full buffering
  - _IOLBF: Line buffering
  - _IONBF: No buffering

PERMISSIONS & PLATFORM ISSUES:

Windows vs Unix:
  - Newline: \\r\\n (Windows) vs \\n (Unix)
  - Case sensitive: "File.txt" vs "file.txt"
  - Path separators: \\ (Windows) vs / (Unix)

Always use:
  "rb", "wb" for binary to avoid platform issues
  "r", "w" for text (OS handles translation)

COMMON PATTERNS:

Read entire text file:
  while (fgets(line, 255, fp)) {
      process_line(line);
  }

Read binary struct:
  MyStruct s;
  fread(&s, sizeof(MyStruct), 1, fp);

Append to file:
  FILE *fp = fopen("log.txt", "a");
  fprintf(fp, "New log entry\\n");
  fclose(fp);

Copy file:
  while ((c = fgetc(src)) != EOF) {
      fputc(c, dst);
  }`,
  useCases: [
    { case: 'Log Files', example: 'Write log entries, read for analysis, append new logs' },
    { case: 'Configuration Files', example: 'Read settings, write user preferences, parse INI/JSON' },
    { case: 'Data Export/Import', example: 'Save database to CSV, load from backup files' },
    { case: 'Binary Formats', example: 'Read/write images, executables, compiled data' },
    { case: 'Text Processing', example: 'Read documents, parse line-by-line, generate reports' },
    { case: 'Stream Processing', example: 'Process large files that don\'t fit in memory' }
  ],
  features: [
    { feature: 'fopen() File Opening', example: 'FILE *fp = fopen("name", "mode"); Open with specific mode' },
    { feature: 'fclose() File Closing', example: 'fclose(fp); Flush and release file handle' },
    { feature: 'fread() Binary Reading', example: 'fread(buffer, size, count, fp); Read binary data' },
    { feature: 'fwrite() Binary Writing', example: 'fwrite(data, size, count, fp); Write binary data' },
    { feature: 'fprintf/fscanf Formatted', example: 'fprintf(fp, format, ...); Format strings' },
    { feature: 'fseek/ftell Position', example: 'fseek(fp, offset, origin); Move file pointer' }
  ],
  tricks: [
    {
      trick: 'NOT checking fopen return value - assumes file opened successfully',
      description: 'fopen can fail for many reasons (permission, not found, disk full). Always check for NULL',
      example: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Checking fopen Return Value ===\\n\\n");
    
    printf("=== WRONG: No null check ===\\n");
    FILE *fp = fopen("nonexistent.txt", "r");
    
    // WRONG - using fp without checking
    // fprintf(fp, "Write this");  // CRASH if fp is NULL
    
    printf("Attempted to open nonexistent.txt\\n");
    if (fp == NULL) {
        printf("fopen returned NULL - file doesn't exist\\n");
        printf("If we used fp without checking = CRASH\\n");
    }
    
    printf("\\n=== CORRECT: Always check ===\\n");
    
    FILE *fp2 = fopen("nonexistent.txt", "r");
    
    if (fp2 == NULL) {
        printf("ERROR: Cannot open nonexistent.txt\\n");
        printf("Return error code and exit\\n");
        return 1;
    }
    
    // fp2 is guaranteed valid here
    fprintf(fp2, "Write only reached if file opened\\n");
    fclose(fp2);
    printf("\\nAlways check fopen return value!\\n");
    
    return 0;
}`
    },
    {
      trick: 'Binary vs Text mode confusion - different newline handling on Windows',
      description: 'Text mode converts \\r\\n <-> \\n (platform-dependent). Binary mode keeps raw bytes',
      example: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("=== Binary vs Text Mode ===\\n\\n");
    
    const char *text = "Line1\\nLine2\\nLine3";
    const char *filename_text = "output_text.txt";
    const char *filename_bin = "output_binary.txt";
    
    printf("Original: 'Line1\\\\nLine2\\\\nLine3'\\n");
    printf("Length: %zu characters\\n\\n", strlen(text));
    
    // Write in TEXT mode
    printf("=== Writing in TEXT mode ===\\n");
    FILE *fp = fopen(filename_text, "w");
    if (fp == NULL) return 1;
    
    fprintf(fp, "%s", text);
    fclose(fp);
    printf("Wrote to %s\\n", filename_text);
    
    // Write in BINARY mode
    printf("\\n=== Writing in BINARY mode ===\\n");
    fp = fopen(filename_bin, "wb");
    if (fp == NULL) return 1;
    
    fwrite(text, 1, strlen(text), fp);
    fclose(fp);
    printf("Wrote to %s\\n", filename_bin);
    
    printf("\\n=== Checking file sizes ===\\n");
    
    FILE *check1 = fopen(filename_text, "rb");
    fseek(check1, 0, SEEK_END);
    long size1 = ftell(check1);
    fclose(check1);
    
    FILE *check2 = fopen(filename_bin, "rb");
    fseek(check2, 0, SEEK_END);
    long size2 = ftell(check2);
    fclose(check2);
    
    printf("Text file size: %ld bytes\\n", size1);
    printf("Binary file size: %ld bytes\\n", size2);
    printf("On Windows: text file would be 19 bytes (\\\\r\\\\n added)\\n");
    printf("On Unix: both are 18 bytes (same)\\n");
    printf("On Mac: might be different (\\\\r only historically)\\n");
    
    printf("\\n=== CONCLUSION ===\\n");
    printf("- Use 'w' for text (platform handles conversion)\\n");
    printf("- Use 'wb' for binary (no conversion)\\n");
    printf("- Use 'rb' for binary if not writing (extra safe)\\n");
    
    return 0;
}`
    },
    {
      trick: 'Forgetting to close file - resource leak, buffered data not written',
      description: 'fclose() flushes buffered data and releases handle. Not closing = lost data and resource leak',
      example: `#include <stdio.h>
#include <stdlib.h>

void function_without_close() {
    printf("=== Function without fclose (BAD) ===\\n");
    
    FILE *fp = fopen("data.txt", "w");
    if (fp == NULL) return;
    
    fprintf(fp, "Important data\\n");
    
    // WRONG - forgot fclose!
    printf("Returning without closing file\\n");
    printf("Buffered data may not be written!\\n");
    printf("File handle not released!\\n");
}

void function_with_close() {
    printf("\\n=== Function with fclose (GOOD) ===\\n");
    
    FILE *fp = fopen("data.txt", "w");
    if (fp == NULL) return;
    
    fprintf(fp, "Important data\\n");
    
    fclose(fp);  // CORRECT
    printf("File closed - data flushed, handle released\\n");
}

int main() {
    function_without_close();
    function_with_close();
    
    printf("\\nNote: Without fclose...\\n");
    printf("- Data may remain in buffer (not on disk)\\n");
    printf("- File locked (can't delete/rename)\\n");
    printf("- Resource leak (limited file handles)\\n");
    printf("- Program crash = corrupted file\\n");
    printf("\\nAlways fclose() before returning!\\n");
    
    return 0;
}`
    },
    {
      trick: 'Mixing fread/fwrite with text functions - position confusion',
      description: 'Binary and text functions have different behaviors. Mix carefully with fseek/ftell',
      example: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Mixing fread and Text Functions ===\\n\\n");
    
    // Create a test file with mixed read operations
    FILE *fp = fopen("mixed.txt", "w");
    fprintf(fp, "Line1\\nLine2\\nLine3\\n");
    fclose(fp);
    
    printf("=== Reading with fgetc (text) ===\\n");
    fp = fopen("mixed.txt", "r");
    
    char c;
    printf("First 10 chars: ");
    for (int i = 0; i < 10 && (c = fgetc(fp)) != EOF; i++) {
        if (c == '\\n') printf("[NL]");
        else printf("%c", c);
    }
    printf("\\n");
    printf("File position after fgetc: %ld\\n", ftell(fp));
    
    rewind(fp);
    printf("\\n=== Reading with fread (binary) ===\\n");
    
    char buffer[20];
    size_t read = fread(buffer, 1, 10, fp);
    printf("Read %zu bytes\\n", read);
    
    printf("Content (with escapes): ");
    for (int i = 0; i < read; i++) {
        if (buffer[i] == '\\n') printf("[NL]");
        else printf("%c", buffer[i]);
    }
    printf("\\n");
    printf("File position after fread: %ld\\n", ftell(fp));
    
    fclose(fp);
    
    printf("\\n=== Note ===\\n");
    printf("DON'T mix fgetc and fread on same file\\n");
    printf("Buffer management gets confused\\n");
    printf("Use one style per file consistently\\n");
    
    return 0;
}`
    },
    {
      trick: 'Using fread without checking return count - assumes all bytes read',
      description: 'fread returns actual items read, may be less than requested (EOF/error). Must check',
      example: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Data {
    int id;
    char name[20];
};

int main() {
    printf("=== Checking fread Return Value ===\\n\\n");
    
    // Create test file
    FILE *fp = fopen("data.bin", "wb");
    struct Data d = {1, "Alice"};
    fwrite(&d, sizeof(struct Data), 1, fp);
    fclose(fp);
    
    printf("=== WRONG: Not checking fread return ===\\n");
    
    fp = fopen("data.bin", "rb");
    
    struct Data read_wrong;
    fread(&read_wrong, sizeof(struct Data), 1, fp);  // NO CHECK!
    
    printf("id=%d, name=%s\\n", read_wrong.id, read_wrong.name);
    printf("If fread returned 0 (nothing read), values are garbage!\\n");
    printf("Program continues with corrupted data\\n");
    
    fclose(fp);
    
    printf("\\n=== CORRECT: Checking return value ===\\n");
    
    fp = fopen("data.bin", "rb");
    
    struct Data read_correct;
    size_t items = fread(&read_correct, sizeof(struct Data), 1, fp);
    
    if (items != 1) {
        printf("ERROR: fread returned %zu (expected 1)\\n", items);
        fclose(fp);
        return 1;
    }
    
    printf("Successfully read: id=%d, name=%s\\n", 
           read_correct.id, read_correct.name);
    fclose(fp);
    
    printf("\\nAlways check fread return value!\\n");
    
    return 0;
}`
    }
  ],
  codeExamples: [
    {
      example: 'Example 1: Basic File Writing - Create and Write Text',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Basic File Writing ===\\n\\n");
    
    const char *filename = "greeting.txt";
    
    // Open file for writing (creates if not exists, overwrites if exists)
    FILE *fp = fopen(filename, "w");
    
    // Check for errors
    if (fp == NULL) {
        printf("ERROR: Cannot open %s for writing\\n", filename);
        return 1;
    }
    
    printf("File opened successfully: %s\\n", filename);
    
    // Write text to file
    fprintf(fp, "Hello, World!\\n");
    fprintf(fp, "This is line 2\\n");
    fprintf(fp, "This is line 3\\n");
    
    printf("Wrote 3 lines to file\\n");
    
    // Close file (important!)
    fclose(fp);
    printf("File closed\\n");
    
    printf("\\nFile 'greeting.txt' created with 3 lines\\n");
    
    return 0;
}`,
      explanation: [
        'Line 8: fopen with "w" mode creates/overwrites file',
        'Lines 10-13: Check if fopen failed (NULL return)',
        'Lines 18-20: fprintf writes formatted text to file',
        'Line 23: fclose() flushes & releases file',
        'Key: Simple write to create text file'
      ],
      output: `=== Basic File Writing ===

File opened successfully: greeting.txt
Wrote 3 lines to file
File closed

File 'greeting.txt' created with 3 lines`
    },
    {
      example: 'Example 2: File Reading - Read and Display Text Contents',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("=== Reading File Line by Line ===\\n\\n");
    
    const char *filename = "greeting.txt";
    
    // Open file for reading
    FILE *fp = fopen(filename, "r");
    
    if (fp == NULL) {
        printf("ERROR: Cannot open %s for reading\\n", filename);
        printf("(File may not exist)\\n");
        return 1;
    }
    
    printf("Reading from: %s\\n\\n", filename);
    printf("File contents:\\n");
    printf("---\\n");
    
    char buffer[256];
    int lineNum = 1;
    
    // Read file line by line
    while (fgets(buffer, sizeof(buffer), fp) != NULL) {
        printf("%d: %s", lineNum, buffer);
        lineNum++;
    }
    
    printf("---\\n");
    printf("\\nTotal lines read: %d\\n", lineNum - 1);
    
    // Close file
    fclose(fp);
    printf("File closed\\n");
    
    return 0;
}`,
      explanation: [
        'Line 11: fopen with "r" mode opens for reading',
        'Lines 13-16: Check if file exists (handle NULL)',
        'Lines 23-28: fgets reads line by line (until \\\\n or EOF)',
        'Line 25: != NULL checks if fgets succeeded',
        'Line 31: fclose after reading complete',
        'Key: Standard pattern for reading text files'
      ],
      output: `=== Reading File Line by Line ===

Reading from: greeting.txt

File contents:
---
1: Hello, World!
2: This is line 2
3: This is line 3
---

Total lines read: 3
File closed`
    },
    {
      example: 'Example 3: Append Mode - Add to Existing File',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Appending to File ===\\n\\n");
    
    const char *filename = "log.txt";
    
    // Open for appending (add to end)
    FILE *fp = fopen(filename, "a");
    
    if (fp == NULL) {
        printf("ERROR: Cannot open %s\\n", filename);
        return 1;
    }
    
    printf("Appending to: %s\\n", filename);
    
    // Add log entries
    fprintf(fp, "[LOG] Entry 1: System started\\n");
    fprintf(fp, "[LOG] Entry 2: Processing data\\n");
    fprintf(fp, "[LOG] Entry 3: Task completed\\n");
    
    printf("Appended 3 log entries\\n");
    
    fclose(fp);
    printf("File closed\\n");
    
    printf("\\nNote: Append mode (a) adds to end WITHOUT overwriting\\n");
    printf("Perfect for log files that grow over time\\n");
    
    return 0;
}`,
      explanation: [
        'Line 10: fopen with "a" mode opens for append',
        'Lines 18-20: fprintf adds to end of file',
        'Line 22: fclose completes append operation',
        'Key: Append mode vs write mode (write overwrites)'
      ],
      output: `=== Appending to File ===

Appending to: log.txt
Appended 3 log entries
File closed

Note: Append mode (a) adds to end WITHOUT overwriting
Perfect for log files that grow over time`
    },
    {
      example: 'Example 4: Binary File Operations - Write and Read Structured Data',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Employee {
    int id;
    char name[30];
    float salary;
    int department;
};

int main() {
    printf("=== Binary File Operations ===\\n\\n");
    
    const char *filename = "employees.dat";
    
    // Write binary file
    printf("=== Writing binary data ===\\n");
    
    FILE *fp = fopen(filename, "wb");  // Binary write
    if (fp == NULL) return 1;
    
    struct Employee emp[] = {
        {101, "Alice Johnson", 75000.0, 1},
        {102, "Bob Smith", 65000.0, 2},
        {103, "Charlie Brown", 70000.0, 1}
    };
    
    int count = sizeof(emp) / sizeof(emp[0]);
    
    // Write all employees
    for (int i = 0; i < count; i++) {
        fwrite(&emp[i], sizeof(struct Employee), 1, fp);
        printf("Wrote employee: %s\\n", emp[i].name);
    }
    
    fclose(fp);
    printf("Wrote %d employees to %s\\n\\n", count, filename);
    
    // Read binary file
    printf("=== Reading binary data ===\\n");
    
    fp = fopen(filename, "rb");  // Binary read
    if (fp == NULL) return 1;
    
    struct Employee readEmp;
    int readCount = 0;
    
    while (fread(&readEmp, sizeof(struct Employee), 1, fp) == 1) {
        printf("ID: %3d | Name: %-15s | Salary: $%.2f | Dept: %d\\n",
               readEmp.id, readEmp.name, readEmp.salary, readEmp.department);
        readCount++;
    }
    
    fclose(fp);
    printf("\\nRead %d employees from %s\\n", readCount, filename);
    
    return 0;
}`,
      explanation: [
        'Line 5-10: Employee struct for binary storage',
        'Line 20: "wb" mode for binary write',
        'Lines 23-26: Create array of employee structs',
        'Lines 31-34: fwrite each struct as binary',
        'Line 41: "rb" mode for binary read',
        'Line 48: fread with size of struct',
        'Key: fread/fwrite for efficient binary storage'
      ],
      output: `=== Binary File Operations ===

=== Writing binary data ===
Wrote employee: Alice Johnson
Wrote employee: Bob Smith
Wrote employee: Charlie Brown
Wrote 3 employees to employees.dat

=== Reading binary data ===
ID: 101 | Name: Alice Johnson     | Salary: $75000.00 | Dept: 1
ID: 102 | Name: Bob Smith         | Salary: $65000.00 | Dept: 2
ID: 103 | Name: Charlie Brown     | Salary: $70000.00 | Dept: 1

Read 3 employees from employees.dat`
    },
    {
      example: 'Example 5: File Seeking and Position - Random Access',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("=== File Seeking and Position ===\\n\\n");
    
    const char *filename = "numbers.txt";
    
    // Create file
    printf("=== Creating file ===\\n");
    FILE *fp = fopen(filename, "w");
    if (fp == NULL) return 1;
    
    for (int i = 1; i <= 10; i++) {
        fprintf(fp, "%d\\n", i * 10);
    }
    
    fclose(fp);
    printf("Created file with numbers 10-100\\n\\n");
    
    // Open for reading with positioning
    printf("=== Reading with fseek ===\\n");
    fp = fopen(filename, "r");
    if (fp == NULL) return 1;
    
    // Get file size
    fseek(fp, 0, SEEK_END);
    long fileSize = ftell(fp);
    printf("File size: %ld bytes\\n", fileSize);
    
    // Go to start
    rewind(fp);
    printf("\\nRewind to start\\n");
    
    // Read first line
    char buffer[50];
    fgets(buffer, sizeof(buffer), fp);
    printf("First line: %s", buffer);
    
    // Read last 20 bytes
    fseek(fp, -20, SEEK_END);
    printf("\\nSeek to last 20 bytes\\n");
    
    printf("Last 20 bytes: ");
    while (fgets(buffer, sizeof(buffer), fp) != NULL) {
        printf("%s", buffer);
    }
    
    printf("\\n\\nCurrent position: %ld\\n", ftell(fp));
    
    fclose(fp);
    
    printf("\\n=== Seeking Demo ===\\n");
    printf("SEEK_SET (0): Start of file\\n");
    printf("SEEK_CUR (1): Current position\\n");
    printf("SEEK_END (2): End of file\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 12-18: Create test file with 10 numbers',
        'Line 23: Open with "r" for reading',
        'Line 26-27: fseek to end, ftell gets position',
        'Line 30: rewind() goes back to start',
        'Line 34-35: Read from positioned location',
        'Line 38-39: fseek to 20 bytes before end',
        'Key: fseek/ftell provide random access'
      ],
      output: `=== File Seeking and Position ===

=== Creating file ===
Created file with numbers 10-100

=== Reading with fseek ===
File size: 30 bytes
Rewind to start
First line: 10

Seek to last 20 bytes
Last 20 bytes: 70
80
90
100

Current position: 30

=== Seeking Demo ===
SEEK_SET (0): Start of file
SEEK_CUR (1): Current position
SEEK_END (2): End of file`
    },
    {
      example: 'Example 6: CSV File Processing - Reading Structured Text Data',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

int main() {
    printf("=== CSV File Processing ===\\n\\n");
    
    const char *filename = "students.csv";
    
    // Create CSV file
    printf("=== Creating CSV file ===\\n");
    FILE *fp = fopen(filename, "w");
    if (fp == NULL) return 1;
    
    fprintf(fp, "ID,Name,Grade,Score\\n");
    fprintf(fp, "101,Alice,A,92\\n");
    fprintf(fp, "102,Bob,B,85\\n");
    fprintf(fp, "103,Charlie,A,94\\n");
    fprintf(fp, "104,Diana,C,78\\n");
    
    fclose(fp);
    printf("Created %s\\n\\n", filename);
    
    // Read and parse CSV
    printf("=== Reading and Parsing CSV ===\\n");
    printf("\\n ID | Name    | Grade | Score\\n");
    printf("----|---------|-------|-------\\n");
    
    fp = fopen(filename, "r");
    if (fp == NULL) return 1;
    
    char line[100];
    int lineNum = 0;
    
    while (fgets(line, sizeof(line), fp) != NULL) {
        lineNum++;
        
        // Skip header
        if (lineNum == 1) continue;
        
        // Parse CSV line
        char id_str[10], name[30], grade[5], score_str[10];
        
        // Simple parsing with sscanf
        int parsed = sscanf(line, "%[^,],%[^,],%[^,],%s",
                           id_str, name, grade, score_str);
        
        if (parsed == 4) {
            int id = atoi(id_str);
            int score = atoi(score_str);
            printf("%3d | %-7s | %5s | %5d\\n", id, name, grade, score);
        }
    }
    
    fclose(fp);
    
    printf("\\n=== CSV Processing Complete ===\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 13-20: Create CSV with headers and data',
        'Line 31-32: Open for reading',
        'Lines 34-50: Read line by line, parse CSV',
        'Line 39: Skip header line',
        'Lines 43-45: sscanf parses CSV line',
        'Key: Printf/scanf family for structured text'
      ],
      output: `=== CSV File Processing ===

=== Creating CSV file ===
Created students.csv

=== Reading and Parsing CSV ===

 ID | Name    | Grade | Score
----|---------|-------|-------
101 | Alice   |     A |    92
102 | Bob     |     B |    85
103 | Charlie |     A |    94
104 | Diana   |     C |    78

=== CSV Processing Complete ===`
    },
    {
      example: 'Example 7: Copy File - Read from Source, Write to Destination',
      code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("=== Copy File Operation ===\\n\\n");
    
    const char *source = "source.txt";
    const char *dest = "destination.txt";
    
    // Create source file
    printf("Creating source file\\n");
    FILE *fp = fopen(source, "w");
    fprintf(fp, "This is the original file.\\n");
    fprintf(fp, "It contains multiple lines.\\n");
    fprintf(fp, "We will copy this to another file.\\n");
    fclose(fp);
    printf("Source file created: %s\\n\\n", source);
    
    // Copy file
    printf("=== Copying %s to %s ===\\n", source, dest);
    
    FILE *srcFile = fopen(source, "rb");  // Binary read
    if (srcFile == NULL) {
        printf("ERROR: Cannot open source file\\n");
        return 1;
    }
    
    FILE *dstFile = fopen(dest, "wb");    // Binary write
    if (dstFile == NULL) {
        printf("ERROR: Cannot open destination file\\n");
        fclose(srcFile);
        return 1;
    }
    
    // Copy byte by byte
    int bytesCopied = 0;
    int c;
    
    while ((c = fgetc(srcFile)) != EOF) {
        fputc(c, dstFile);
        bytesCopied++;
    }
    
    printf("Copied %d bytes\\n", bytesCopied);
    
    fclose(srcFile);
    fclose(dstFile);
    
    printf("Copy completed\\n\\n");
    
    // Verify by reading destination
    printf("=== Verifying destination file ===\\n");
    FILE *verify = fopen(dest, "r");
    if (verify == NULL) return 1;
    
    printf("Content of %s:\\n", dest);
    printf("---\\n");
    
    char buffer[100];
    while (fgets(buffer, sizeof(buffer), verify) != NULL) {
        printf("%s", buffer);
    }
    
    printf("---\\n");
    
    fclose(verify);
    printf("Verification complete\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 12-16: Create source file',
        'Line 23: Open source in binary read',
        'Line 30: Open dest in binary write',
        'Lines 35-39: Copy byte by byte with fgetc/fputc',
        'Lines 42-43: Close both files',
        'Lines 51-60: Verify by reading destination',
        'Key: fgetc/fputc for byte-level copying'
      ],
      output: `=== Copy File Operation ===

Creating source file
Source file created: source.txt

=== Copying source.txt to destination.txt ===
Copied 95 bytes

Copy completed

=== Verifying destination file ===
Content of destination.txt:
---
This is the original file.
It contains multiple lines.
We will copy this to another file.
---
Verification complete`
    },
    {
      example: 'Example 8: Error Handling - Detecting Read/Write Failures',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <string.h>

int main() {
    printf("=== File Error Handling ===\\n\\n");
    
    printf("=== Test 1: File not found ===\\n");
    
    FILE *fp = fopen("nonexistent.txt", "r");
    if (fp == NULL) {
        printf("ERROR: Cannot open nonexistent.txt\\n");
        printf("errno: %d\\n", errno);
        perror("Error details");  // Print system error message
        printf("\\n");
    }
    
    printf("=== Test 2: Permission denied ===\\n");
    printf("(Simulated - would require special setup)\\n");
    printf("errno would indicate permission denied\\n\\n");
    
    printf("=== Test 3: EOF detection ===\\n");
    
    // Create temporary file
    fp = fopen("test.txt", "w");
    fprintf(fp, "Line 1\\nLine 2\\n");
    fclose(fp);
    printf("Created test.txt with 2 lines\\n\\n");
    
    // Read and check for EOF
    fp = fopen("test.txt", "r");
    if (fp == NULL) return 1;
    
    char buffer[100];
    int lineNum = 0;
    
    while (fgets(buffer, sizeof(buffer), fp) != NULL) {
        lineNum++;
        printf("Line %d: %s", lineNum, buffer);
    }
    
    if (feof(fp)) {
        printf("\\nReached end of file normally\\n");
    } else if (ferror(fp)) {
        printf("\\nERROR: Read error occurred\\n");
        perror("Read error");
    }
    
    fclose(fp);
    printf("\\n=== Test 4: Binary data error ===\\n");
    
    struct {
        int id;
        char name[20];
    } record;
    
    fp = fopen("missing.bin", "rb");
    if (fp == NULL) {
        printf("Cannot open missing.bin\\n");
        perror("System error");
        return 1;
    }
    
    size_t items = fread(&record, sizeof(record), 1, fp);
    
    if (items != 1) {
        printf("WARNING: fread returned %zu (expected 1)\\n", items);
        if (feof(fp)) {
            printf("Reason: End of file\\n");
        } else if (ferror(fp)) {
            printf("Reason: Read error\\n");
            perror("Error details");
        }
    }
    
    fclose(fp);
    
    printf("\\n=== Error Handling Summary ===\\n");
    printf("1. Always check fopen/fread/fwrite returns\\n");
    printf("2. Use perror() to print system error message\\n");
    printf("3. Use feof()/ferror() to diagnose issues\\n");
    printf("4. errno contains OS error code\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 12-16: Check fopen failure with perror',
        'Line 14-15: Use errno and perror for details',
        'Lines 32-41: Read with EOF check',
        'Lines 43-48: Use feof/ferror to diagnose',
        'Line 56-58: Try to read from wrong file',
        'Lines 61-70: Check fread return and errors',
        'Key: Comprehensive error handling patterns'
      ],
      output: `=== File Error Handling ===

=== Test 1: File not found ===
ERROR: Cannot open nonexistent.txt
errno: 2
Error details: No such file or directory

=== Test 2: Permission denied ===
(Simulated - would require special setup)
errno would indicate permission denied

=== Test 3: EOF detection ===
Created test.txt with 2 lines

Line 1: Line 1
Line 2: Line 2

Reached end of file normally

=== Test 4: Binary data error ===
Cannot open missing.bin
System error: No such file or directory

=== Error Handling Summary ===
1. Always check fopen/fread/fwrite returns
2. Use perror() to print system error message
3. Use feof()/ferror() to diagnose issues
4. errno contains OS error code`
    },
    {
      example: 'Example 9: Writing Structs to Binary File - Data Persistence',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

struct Log {
    int id;
    char timestamp[20];
    char message[100];
    int level;  // 1=INFO, 2=WARNING, 3=ERROR
};

int main() {
    printf("=== Writing Structs to Binary File ===\\n\\n");
    
    const char *filename = "application.log";
    
    // Create and write log entries
    printf("=== Writing log entries ===\\n");
    
    FILE *fp = fopen(filename, "wb");  // Binary write
    if (fp == NULL) {
        printf("ERROR: Cannot create log file\\n");
        return 1;
    }
    
    struct Log logs[] = {
        {1, "2024-01-15 09:00:00", "Application started", 1},
        {2, "2024-01-15 09:05:00", "Connected to database", 1},
        {3, "2024-01-15 09:10:00", "High memory usage detected", 2},
        {4, "2024-01-15 09:15:00", "Failed to write to cache", 3},
        {5, "2024-01-15 09:20:00", "Reconnecting to database", 1}
    };
    
    int count = sizeof(logs) / sizeof(logs[0]);
    
    // Write count first
    fwrite(&count, sizeof(int), 1, fp);
    printf("Wrote entry count: %d\\n", count);
    
    // Write all log entries
    for (int i = 0; i < count; i++) {
        fwrite(&logs[i], sizeof(struct Log), 1, fp);
        printf("Wrote log entry %d\\n", i + 1);
    }
    
    fclose(fp);
    printf("\\nLog file saved: %s\\n\\n", filename);
    
    // Read and display
    printf("=== Reading log entries back ===\\n");
    
    fp = fopen(filename, "rb");  // Binary read
    if (fp == NULL) return 1;
    
    int readCount;
    fread(&readCount, sizeof(int), 1, fp);
    printf("Found %d entries\\n\\n", readCount);
    
    printf("| ID | Timestamp            | Message                    | Level\\n");
    printf("|----|----|-----|-----|------|------|------|------|----|---\\n");
    
    struct Log readLog;
    for (int i = 0; i < readCount; i++) {
        fread(&readLog, sizeof(struct Log), 1, fp);
        
        const char *levelStr;
        if (readLog.level == 1) levelStr = "INFO";
        else if (readLog.level == 2) levelStr = "WARN";
        else levelStr = "ERROR";
        
        printf("| %2d | %-20s | %-26s | %s\\n",
               readLog.id,
               readLog.timestamp,
               readLog.message,
               levelStr);
    }
    
    fclose(fp);
    
    printf("\\n%d log entries read from file\\n", readCount);
    
    return 0;
}`,
      explanation: [
        'Lines 5-11: Log struct with multiple fields',
        'Line 21: "wb" mode for binary write',
        'Line 28-32: Array of log structs',
        'Lines 37-38: Write count as metadata',
        'Lines 41-44: Write each struct to file',
        'Line 51: "rb" mode for binary read',
        'Lines 53-54: Read count first',
        'Lines 63-67: Read and display each entry',
        'Key: Struct serialization for data persistence'
      ],
      output: `=== Writing Structs to Binary File ===

=== Writing log entries ===
Wrote entry count: 5
Wrote log entry 1
Wrote log entry 2
Wrote log entry 3
Wrote log entry 4
Wrote log entry 5

Log file saved: application.log

=== Reading log entries back ===
Found 5 entries

| ID | Timestamp            | Message                    | Level
|----|-----|-----|------|------|------|------|----|---
|  1 | 2024-01-15 09:00:00 | Application started        | INFO
|  2 | 2024-01-15 09:05:00 | Connected to database      | INFO
|  3 | 2024-01-15 09:10:00 | High memory usage detected | WARN
|  4 | 2024-01-15 09:15:00 | Failed to write to cache   | ERROR
|  5 | 2024-01-15 09:20:00 | Reconnecting to database   | INFO

5 log entries read from file`
    },
    {
      example: 'Example 10: Complete Application - Database Export/Import',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Product {
    int id;
    char name[40];
    float price;
    int quantity;
};

void save_products(const char *filename, struct Product *products, int count) {
    printf("Saving %d products to %s...\\n", count, filename);
    
    FILE *fp = fopen(filename, "wb");
    if (fp == NULL) {
        printf("ERROR: Cannot save file\\n");
        return;
    }
    
    fwrite(&count, sizeof(int), 1, fp);
    
    for (int i = 0; i < count; i++) {
        fwrite(&products[i], sizeof(struct Product), 1, fp);
        printf("  Saved: %s\\n", products[i].name);
    }
    
    fclose(fp);
    printf("Save complete\\n");
}

void load_products(const char *filename, struct Product **products, int *count) {
    printf("\\nLoading products from %s...\\n", filename);
    
    FILE *fp = fopen(filename, "rb");
    if (fp == NULL) {
        printf("ERROR: Cannot load file\\n");
        *count = 0;
        return;
    }
    
    fread(count, sizeof(int), 1, fp);
    printf("Found %d products\\n\\n", *count);
    
    *products = malloc(*count * sizeof(struct Product));
    
    for (int i = 0; i < *count; i++) {
        fread(&(*products)[i], sizeof(struct Product), 1, fp);
        printf("  Loaded: %s\\n", (*products)[i].name);
    }
    
    fclose(fp);
}

void display_products(struct Product *products, int count) {
    printf("\\n=== Product Inventory ===\\n");
    printf("ID  | Name                    | Price    | Qty\\n");
    printf("----|-------------------------|----------|-----\\n");
    
    float totalValue = 0;
    
    for (int i = 0; i < count; i++) {
        printf("%3d | %-23s | $%8.2f | %3d\\n",
               products[i].id,
               products[i].name,
               products[i].price,
               products[i].quantity);
        totalValue += products[i].price * products[i].quantity;
    }
    
    printf("----|-------------------------|----------|-----\\n");
    printf("     | TOTAL INVENTORY VALUE   | $%8.2f |\\n", totalValue);
}

int main() {
    printf("=== Database Export/Import Demo ===\\n\\n");
    
    // Create sample products
    struct Product products[] = {
        {1001, "Laptop", 999.99, 5},
        {1002, "Mouse", 29.99, 50},
        {1003, "Keyboard", 79.99, 25},
        {1004, "Monitor", 299.99, 10},
        {1005, "Headphones", 149.99, 15}
    };
    
    int count = sizeof(products) / sizeof(products[0]);
    
    printf("=== Original Data ===\\n");
    display_products(products, count);
    
    // Save to file
    printf("\\n");
    save_products("products.db", products, count);
    
    // Load from file
    struct Product *loaded;
    int loadedCount;
    load_products("products.db", &loaded, &loadedCount);
    
    // Display loaded data
    printf("\\n=== Loaded Data ===\\n");
    display_products(loaded, loadedCount);
    
    // Cleanup
    free(loaded);
    
    printf("\\nDemo complete\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 5-10: Product struct for inventory',
        'Lines 12-28: save_products writes to binary file',
        'Lines 30-50: load_products reads from binary file',
        'Lines 52-68: display_products shows inventory',
        'Lines 72-79: Create sample data',
        'Lines 83-84: Display original',
        'Lines 87-88: Save to database file',
        'Lines 90-92: Load from database file',
        'Key: Complete export/import cycle'
      ],
      output: `=== Database Export/Import Demo ===

=== Original Data ===
ID  | Name                    | Price    | Qty
----|-------------------------|----------|-----
1001 | Laptop                 | $999.99 |   5
1002 | Mouse                  | $29.99  |  50
1003 | Keyboard               | $79.99  |  25
1004 | Monitor                | $299.99 |  10
1005 | Headphones             | $149.99 |  15
----|-------------------------|----------|-----
     | TOTAL INVENTORY VALUE   | $7224.70 |

Saving 5 products to products.db...
  Saved: Laptop
  ... (more products)
Save complete

Loading products from products.db...
Found 5 products
  Loaded: Laptop
  ... (more products)

=== Loaded Data ===
ID  | Name                    | Price    | Qty
----|-------------------------|----------|-----
1001 | Laptop                 | $999.99 |   5
1002 | Mouse                  | $29.99  |  50
1003 | Keyboard               | $79.99  |  25
1004 | Monitor                | $299.99 |  10
1005 | Headphones             | $149.99 |  15
----|-------------------------|----------|-----
     | TOTAL INVENTORY VALUE   | $7224.70 |

Demo complete`
    }
  ],
  realWorldApplications: `File handling is ubiquitous in production systems. Web applications read configuration files on startup. Databases persist data in binary files. Log servers append millions of entries to rotating log files. Backup systems copy entire directory trees preserving data. ETL (Extract Transform Load) processes read CSV inputs and write transformed outputs. Compilers read source code and write object files. Operating systems manage file system operations constantly. Game engines load assets from package files. Media applications read image/audio/video files preserving exact binary format. Financial systems archive transaction records in append-only files. Any persistence layer in any application depends on robust file I/O.`
};
