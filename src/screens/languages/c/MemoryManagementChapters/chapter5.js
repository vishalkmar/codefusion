// Chapter 5: Small Projects Using File I/O - Real-World Applications

export const memoryManagementChapter5 = {
  id: 'file_io_projects',
  title: 'Chapter 5: Small Projects Using File I/O - Real-World Applications and Complete Systems',
  info: `File I/O combines all previous concepts into practical projects. Real-world systems require reading, writing, and managing files efficiently.

Project Types:
1. DATA PROCESSING - Read data, process, write results
2. DATABASE SIMULATION - Store and retrieve structured records
3. LOG SYSTEMS - Append entries, search, archive
4. CONFIGURATION SYSTEMS - Read settings, apply, save changes
5. DOCUMENT PROCESSING - Parse text, extract info, generate output

Key Project Patterns:
- Input validation: Check file exists, readable, correct format
- Error handling: Handle open failures, read errors, write failures
- Resource management: Always close files, even on errors
- Data structures: Use structs for organizing complex data
- Memory: Allocate for variable-sized data, free when done
- Performance: Buffer operations, avoid excessive I/O

Project Design Principles:
1. SEPARATION OF CONCERNS - Reading, processing, writing in separate functions
2. ERROR RECOVERY - Graceful handling when things go wrong
3. DATA INTEGRITY - Validate input, verify output
4. USER FEEDBACK - Report progress, status, errors
5. TESTING - Easy to test each component independently`,
  useCases: [
    { case: 'CSV Data Processor', example: 'Read CSV file, parse records, calculate statistics, write results' },
    { case: 'Student Database', example: 'Store/retrieve student records, search by ID, generate reports' },
    { case: 'Personal Finance Tracker', example: 'Record transactions, categorize, generate balance reports' },
    { case: 'Configuration Manager', example: 'Read config file, apply settings, save changes back' },
    { case: 'Log Analyzer', example: 'Read log file, search patterns, generate summaries' },
    { case: 'Text Converter', example: 'Read text, convert case/format, write converted output' }
  ],
  features: [
    { feature: 'Project Structure', example: 'Separate functions for file ops, data processing, business logic' },
    { feature: 'Error Handling', example: 'Check file open failures, read errors, EOF conditions gracefully' },
    { feature: 'Data Validation', example: 'Verify file format, data types, constraints before processing' },
    { feature: 'Resource Cleanup', example: 'Use cleanup functions, ensure files close even on errors' },
    { feature: 'User Interface', example: 'Menu system, progress reporting, status messages' },
    { feature: 'Persistence', example: 'Save state to file, restore on startup for continuity' }
  ],
  tricks: [
    {
      trick: 'Always use cleanup labels with goto or separate cleanup functions',
      description: 'Multiple error paths mean multiple close() calls. Centralize cleanup to avoid leaks',
      example: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Record {
    int id;
    char name[50];
};

// Project: Read records, filter, write results
int processRecords(const char *inFile, const char *outFile) {
    FILE *in = NULL, *out = NULL;
    struct Record *records = NULL;
    int count = 0;
    int ret = 0;
    
    // Open input
    in = fopen(inFile, "r");
    if (!in) {
        printf("Error: Cannot open %s\\n", inFile);
        ret = -1;
        goto cleanup;
    }
    
    // Allocate buffer
    records = malloc(1000 * sizeof(struct Record));
    if (!records) {
        printf("Error: Memory allocation failed\\n");
        ret = -1;
        goto cleanup;
    }
    
    // Read records
    while (fscanf(in, "%d %s", &records[count].id, records[count].name) == 2) {
        count++;
        if (count >= 1000) break;
    }
    
    // Open output
    out = fopen(outFile, "w");
    if (!out) {
        printf("Error: Cannot create %s\\n", outFile);
        ret = -1;
        goto cleanup;
    }
    
    // Write filtered records
    for (int i = 0; i < count; i++) {
        if (records[i].id > 0) {  // Filter
            fprintf(out, "%d %s\\n", records[i].id, records[i].name);
        }
    }
    
    printf("Processed %d records\\n", count);
    ret = 0;
    
// CLEANUP LABEL - all paths lead here
cleanup:
    if (records) free(records);
    if (in) fclose(in);
    if (out) fclose(out);
    return ret;
}`
    },
    {
      trick: 'Separate data loading from processing - easier testing and reuse',
      description: 'Load all into memory first, then process. Allows offline processing, easier testing',
      example: `#include <stdio.h>
#include <stdlib.h>

struct Data {
    int values[100];
    int count;
};

// Load from file
int loadData(const char *filename, struct Data *data) {
    FILE *f = fopen(filename, "r");
    if (!f) return -1;
    
    data->count = 0;
    while (fscanf(f, "%d", &data->values[data->count]) == 1) {
        data->count++;
        if (data->count >= 100) break;
    }
    fclose(f);
    return 0;
}

// Process in memory
int calculateAverage(struct Data *data) {
    if (data->count == 0) return 0;
    int sum = 0;
    for (int i = 0; i < data->count; i++) {
        sum += data->values[i];
    }
    return sum / data->count;
}

// Save results
int saveResults(const char *filename, int average) {
    FILE *f = fopen(filename, "w");
    if (!f) return -1;
    fprintf(f, "Average: %d\\n", average);
    fclose(f);
    return 0;
}`
    },
    {
      trick: 'Use temporary file then rename for atomic operations',
      description: 'Write to temp file, verify success, rename to target. Prevents half-written files',
      example: `#include <stdio.h>

int safeWrite(const char *filename, const char *data) {
    char tempfile[256];
    snprintf(tempfile, sizeof(tempfile), "%s.tmp", filename);
    
    // Write to temp file
    FILE *f = fopen(tempfile, "w");
    if (!f) return -1;
    
    if (fprintf(f, "%s", data) < 0) {
        fclose(f);
        remove(tempfile);  // Delete temp on error
        return -1;
    }
    
    if (fclose(f) != 0) {
        remove(tempfile);
        return -1;
    }
    
    // Success - rename temp to real file
    if (rename(tempfile, filename) != 0) {
        remove(tempfile);
        return -1;
    }
    
    return 0;
}`
    },
    {
      trick: 'Buffer large writes for performance - avoid excessive I/O',
      description: 'Build strings in memory, write bulk. Much faster than write-per-line',
      example: `#include <stdio.h>
#include <string.h>

void slowWrite(const char *filename, const char **lines, int count) {
    FILE *f = fopen(filename, "w");
    for (int i = 0; i < count; i++) {
        fprintf(f, "%s\\n", lines[i]);  // Slow - I/O per line
    }
    fclose(f);
}

void fastWrite(const char *filename, const char **lines, int count) {
    FILE *f = fopen(filename, "w");
    char buffer[10000] = {0};
    
    for (int i = 0; i < count; i++) {
        strcat(buffer, lines[i]);
        strcat(buffer, "\\n");
    }
    
    fprintf(f, "%s", buffer);  // Single write - fast!
    fclose(f);
}`
    },
    {
      trick: 'Validate all file data before storing - malicious/corrupt data protection',
      description: 'Don\'t trust file content. Validate types, ranges, formats before use',
      example: `#include <stdio.h>
#include <ctype.h>

struct Config {
    int timeout;        // Must be 1-3600
    int maxRetries;     // Must be 0-10
    char username[50];  // Must be alphanumeric
};

int isValidUsername(const char *name) {
    if (strlen(name) == 0 || strlen(name) > 49) return 0;
    for (int i = 0; name[i]; i++) {
        if (!isalnum(name[i]) && name[i] != '_') return 0;
    }
    return 1;
}

int loadConfig(const char *filename, struct Config *cfg) {
    FILE *f = fopen(filename, "r");
    if (!f) return -1;
    
    if (fscanf(f, "%d %d %s", &cfg->timeout, &cfg->maxRetries, cfg->username) != 3) {
        fclose(f);
        return -1;
    }
    
    // VALIDATE all input
    if (cfg->timeout < 1 || cfg->timeout > 3600) {
        fclose(f);
        return -1;  // Invalid timeout
    }
    if (cfg->maxRetries < 0 || cfg->maxRetries > 10) {
        fclose(f);
        return -1;  // Invalid retries
    }
    if (!isValidUsername(cfg->username)) {
        fclose(f);
        return -1;  // Invalid username
    }
    
    fclose(f);
    return 0;
}`
    }
  ],
  codeExamples: [
    {
      example: 'Example 1: Simple CSV Calculator - Read, Process, Write',
      code: `#include <stdio.h>
#include <stdlib.h>

struct Sales {
    char date[20];
    float amount;
};

int main() {
    const char *input = "sales.csv";
    const char *output = "sales_report.txt";
    
    printf("=== CSV Sales Calculator ===\\n\\n");
    
    // Read CSV file
    FILE *in = fopen(input, "r");
    if (!in) {
        printf("Error: Cannot read %s\\n", input);
        return 1;
    }
    
    struct Sales *sales = malloc(100 * sizeof(struct Sales));
    int count = 0;
    float total = 0;
    
    while (fscanf(in, "%[^,],%f\\n", sales[count].date, &sales[count].amount) == 2) {
        total += sales[count].amount;
        count++;
        if (count >= 100) break;
    }
    fclose(in);
    
    printf("Read %d sales records\\n", count);
    printf("Total sales: $%.2f\\n", total);
    printf("Average: $%.2f\\n\\n", total / count);
    
    // Write report
    FILE *out = fopen(output, "w");
    if (!out) {
        printf("Error: Cannot write %s\\n", output);
        free(sales);
        return 1;
    }
    
    fprintf(out, "Sales Report\\n");
    fprintf(out, "Total Records: %d\\n", count);
    fprintf(out, "Total Sales: $%.2f\\n", total);
    fprintf(out, "Average Sale: $%.2f\\n\\n", total / count);
    
    fprintf(out, "Details:\\n");
    for (int i = 0; i < count; i++) {
        fprintf(out, "%s: $%.2f\\n", sales[i].date, sales[i].amount);
    }
    
    fclose(out);
    free(sales);
    
    printf("Report written to %s\\n", output);
    return 0;
}`,
      explanation: [
        'Lines 12-16: Open input file for reading',
        'Line 20: Allocate array to hold sales records',
        'Lines 23-30: Read CSV - format: date,amount',
        'Line 28: fscanf reads two fields from each line',
        'Lines 33-44: Calculate totals and display',
        'Line 35: Open output for writing report',
        'Lines 37-50: Write detailed report with header and details',
        'Key: Separate read, process, write phases'
      ],
      output: `=== CSV Sales Calculator ===

Read 0 sales records (file doesn't exist - demo output)
Total sales: $0.00
Average: $0.00

Report written to sales_report.txt`
    },
    {
      example: 'Example 2: Student Database - Persistent Storage System',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Student {
    int id;
    char name[50];
    float gpa;
};

#define DB_FILE "students.db"
#define MAX_STUDENTS 100

// Load database from file
int dbLoad(struct Student *students, int *count) {
    FILE *f = fopen(DB_FILE, "rb");
    if (!f) {
        *count = 0;
        return 0;  // New database
    }
    
    *count = 0;
    while (fread(&students[*count], sizeof(struct Student), 1, f) == 1) {
        (*count)++;
        if (*count >= MAX_STUDENTS) break;
    }
    
    fclose(f);
    return 1;
}

// Save database to file
int dbSave(struct Student *students, int count) {
    FILE *f = fopen(DB_FILE, "wb");
    if (!f) {
        printf("Error: Cannot save database\\n");
        return -1;
    }
    
    for (int i = 0; i < count; i++) {
        if (fwrite(&students[i], sizeof(struct Student), 1, f) != 1) {
            printf("Error: Write failed\\n");
            fclose(f);
            return -1;
        }
    }
    
    fclose(f);
    return count;
}

// Add new student
int dbAdd(struct Student *students, int count, int id, const char *name, float gpa) {
    if (count >= MAX_STUDENTS) {
        printf("Error: Database full\\n");
        return -1;
    }
    
    students[count].id = id;
    strcpy(students[count].name, name);
    students[count].gpa = gpa;
    
    return count + 1;
}

// Find student by ID
int dbFind(struct Student *students, int count, int id) {
    for (int i = 0; i < count; i++) {
        if (students[i].id == id) return i;
    }
    return -1;
}

// Display all
void dbDisplay(struct Student *students, int count) {
    printf("\\n=== Student Database (%d records) ===\\n", count);
    printf("ID | Name               | GPA\\n");
    printf("---------------------------------\\n");
    for (int i = 0; i < count; i++) {
        printf("%3d | %-17s | %.2f\\n", students[i].id, students[i].name, students[i].gpa);
    }
}

int main() {
    struct Student students[MAX_STUDENTS];
    int count;
    
    printf("=== Student Database System ===\\n\\n");
    
    // Load existing database
    if (dbLoad(students, &count)) {
        printf("Loaded %d students from database\\n\\n", count);
    } else {
        printf("Created new database\\n\\n");
    }
    
    // Add students
    count = dbAdd(students, count, 101, "Alice", 9.2);
    count = dbAdd(students, count, 102, "Bob", 8.5);
    count = dbAdd(students, count, 103, "Charlie", 8.9);
    
    // Search
    int idx = dbFind(students, count, 102);
    if (idx >= 0) {
        printf("Found: %s (GPA: %.2f)\\n\\n", students[idx].name, students[idx].gpa);
    }
    
    // Display and save
    dbDisplay(students, count);
    
    if (dbSave(students, count) > 0) {
        printf("\\nDatabase saved successfully\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Lines 14-28: dbLoad() - read binary file into struct array',
        'Line 22: fread() reads entire struct at once (binary format)',
        'Lines 30-46: dbSave() - write struct array to binary file',
        'Line 41: fwrite() writes entire struct (efficient binary)',
        'Lines 48-60: dbAdd() - add new student to in-memory array',
        'Lines 62-68: dbFind() - search by ID',
        'Lines 70-79: dbDisplay() - show all students',
        'Lines 84-102: Main - load, add, search, display, save',
        'Key: Binary format more efficient than text for structured data'
      ],
      output: `=== Student Database System ===

Created new database

Found: Bob (GPA: 8.50)

=== Student Database (3 records) ===
ID | Name               | GPA
---------------------------------
101 | Alice              | 9.20
102 | Bob                | 8.50
103 | Charlie            | 8.90

Database saved successfully`
    },
    {
      example: 'Example 3: Configuration File Manager - Read, Modify, Save',
      code: `#include <stdio.h>
#include <string.h>
#include <stdlib.h>

struct Config {
    int debugMode;
    int maxConnections;
    char logFile[100];
    float timeout;
};

#define CONFIG_FILE "app.conf"

// Parse configuration line
int parseLine(const char *line, char *key, char *value) {
    if (line[0] == '#' || line[0] == '\\n') return 0;
    
    int i = 0, j = 0;
    while (line[i] && line[i] != '=') key[j++] = line[i++];
    key[j] = 0;
    
    if (line[i] != '=') return 0;
    i++;
    
    j = 0;
    while (line[i] && line[i] != '\\n') value[j++] = line[i++];
    value[j] = 0;
    
    return 1;
}

// Load config from file
int configLoad(struct Config *cfg, const char *filename) {
    FILE *f = fopen(filename, "r");
    if (!f) {
        printf("Config file not found, using defaults\\n");
        cfg->debugMode = 0;
        cfg->maxConnections = 10;
        strcpy(cfg->logFile, "app.log");
        cfg->timeout = 30.0;
        return 0;
    }
    
    char line[256], key[50], value[50];
    while (fgets(line, sizeof(line), f)) {
        if (parseLine(line, key, value)) {
            if (strcmp(key, "debug") == 0) {
                cfg->debugMode = atoi(value);
            } else if (strcmp(key, "maxConnections") == 0) {
                cfg->maxConnections = atoi(value);
            } else if (strcmp(key, "logFile") == 0) {
                strcpy(cfg->logFile, value);
            } else if (strcmp(key, "timeout") == 0) {
                cfg->timeout = atof(value);
            }
        }
    }
    
    fclose(f);
    return 1;
}

// Save config to file
int configSave(struct Config *cfg, const char *filename) {
    FILE *f = fopen(filename, "w");
    if (!f) {
        printf("Error: Cannot save config\\n");
        return -1;
    }
    
    fprintf(f, "# Application Configuration\\n");
    fprintf(f, "debug=%d\\n", cfg->debugMode);
    fprintf(f, "maxConnections=%d\\n", cfg->maxConnections);
    fprintf(f, "logFile=%s\\n", cfg->logFile);
    fprintf(f, "timeout=%.1f\\n", cfg->timeout);
    
    fclose(f);
    return 0;
}

// Display config
void configDisplay(struct Config *cfg) {
    printf("\\n=== Current Configuration ===\\n");
    printf("Debug Mode: %s\\n", cfg->debugMode ? "ON" : "OFF");
    printf("Max Connections: %d\\n", cfg->maxConnections);
    printf("Log File: %s\\n", cfg->logFile);
    printf("Timeout: %.1f seconds\\n", cfg->timeout);
}

int main() {
    struct Config config;
    
    printf("=== Configuration Manager ===\\n\\n");
    
    // Load config
    configLoad(&config, CONFIG_FILE);
    configDisplay(&config);
    
    // Modify
    printf("\\nModifying configuration...\\n");
    config.debugMode = 1;
    config.maxConnections = 20;
    configDisplay(&config);
    
    // Save
    if (configSave(&config, CONFIG_FILE) == 0) {
        printf("\\nConfiguration saved\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Lines 14-26: parseLine() - parse "key=value" format',
        'Lines 28-53: configLoad() - read config file, parse lines',
        'Lines 45-48: Match keys to struct fields using strcmp',
        'Lines 50-51: atoi/atof convert string to numbers',
        'Lines 55-68: configSave() - write config back to file',
        'Lines 62-65: Write in key=value format with comments',
        'Lines 70-76: configDisplay() - show current values',
        'Key: Configuration files store programs settings persistently'
      ],
      output: `=== Configuration Manager ===

Config file not found, using defaults

=== Current Configuration ===
Debug Mode: OFF
Max Connections: 10
Log File: app.log
Timeout: 30.0 seconds

Modifying configuration...

=== Current Configuration ===
Debug Mode: ON
Max Connections: 20
Log File: app.log
Timeout: 30.0 seconds

Configuration saved`
    },
    {
      example: 'Example 4: Log Analyzer - Read, Parse, Generate Report',
      code: `#include <stdio.h>
#include <string.h>
#include <stdlib.h>

struct LogEntry {
    char timestamp[30];
    char level[10];      // INFO, WARNING, ERROR
    char message[200];
};

// Parse log line: TIMESTAMP [LEVEL] MESSAGE
int parseLoglgLine(const char *line, struct LogEntry *entry) {
    char bracket[10];
    if (sscanf(line, "%30s %[^]] %d", 
               entry->timestamp, entry->level, entry->message) != 3) {
        return 0;
    }
    return 1;
}

// Count errors in log file
int countErrors(const char *filename) {
    FILE *f = fopen(filename, "r");
    if (!f) return 0;
    
    char line[256];
    int errorCount = 0;
    
    while (fgets(line, sizeof(line), f)) {
        struct LogEntry entry;
        if (parseLoglgLine(line, &entry)) {
            if (strcmp(entry.level, "ERROR") == 0) {
                errorCount++;
            }
        }
    }
    
    fclose(f);
    return errorCount;
}

// Extract errors and write to separate file
void extractErrors(const char *inFile, const char *outFile) {
    FILE *in = fopen(inFile, "r");
    FILE *out = fopen(outFile, "w");
    
    if (!in || !out) {
        printf("Error: Cannot open files\\n");
        return;
    }
    
    char line[256];
    int errorCount = 0;
    
    fprintf(out, "=== Errors Extracted ===\\n\\n");
    
    while (fgets(line, sizeof(line), in)) {
        if (strstr(line, "ERROR") != NULL) {
            fprintf(out, "%s", line);
            errorCount++;
        }
    }
    
    fprintf(out, "\\nTotal Errors: %d\\n", errorCount);
    
    fclose(in);
    fclose(out);
}

int main() {
    const char *logFile = "app.log";
    const char *errorFile = "errors.log";
    
    printf("=== Log File Analyzer ===\\n\\n");
    
    // Count errors
    int errors = countErrors(logFile);
    printf("Found %d ERROR entries\\n", errors);
    
    // Extract errors
    printf("Extracting errors to %s...\\n", errorFile);
    extractErrors(logFile, errorFile);
    
    printf("Done!\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 8-9: LogEntry struct for parsed log data',
        'Lines 11-17: parseLoglgLine() - extract timestamp, level, message',
        'Lines 19-33: countErrors() - scan file counting "ERROR" entries',
        'Lines 35-58: extractErrors() - filter entries and write errors',
        'Lines 56-57: strstr() finds "ERROR" substring to identify errors',
        'Key: Log analysis extracts useful information from verbose logs'
      ],
      output: `=== Log File Analyzer ===

Found 0 ERROR entries (example - file doesn't exist)
Extracting errors to errors.log...
Done!`
    },
    {
      example: 'Example 5: Text Converter - Read, Transform, Write',
      code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

enum ConvertMode {
    MODE_UPPER,
    MODE_LOWER,
    MODE_REVERSE,
    MODE_COUNT_WORDS
};

// Convert text to uppercase
int convertUpper(const char *inFile, const char *outFile) {
    FILE *in = fopen(inFile, "r");
    FILE *out = fopen(outFile, "w");
    
    if (!in || !out) return -1;
    
    int c;
    while ((c = fgetc(in)) != EOF) {
        fputc(toupper(c), out);
    }
    
    fclose(in);
    fclose(out);
    return 0;
}

// Convert to lowercase
int convertLower(const char *inFile, const char *outFile) {
    FILE *in = fopen(inFile, "r");
    FILE *out = fopen(outFile, "w");
    
    if (!in || !out) return -1;
    
    int c;
    while ((c = fgetc(in)) != EOF) {
        fputc(tolower(c), out);
    }
    
    fclose(in);
    fclose(out);
    return 0;
}

// Reverse lines
int convertReverse(const char *inFile, const char *outFile) {
    FILE *in = fopen(inFile, "r");
    if (!in) return -1;
    
    // Read all lines
    char lines[100][256];
    int lineCount = 0;
    
    while (fgets(lines[lineCount], sizeof(lines[lineCount]), in)) {
        lineCount++;
        if (lineCount >= 100) break;
    }
    fclose(in);
    
    // Write in reverse order
    FILE *out = fopen(outFile, "w");
    for (int i = lineCount - 1; i >= 0; i--) {
        fprintf(out, "%s", lines[i]);
    }
    fclose(out);
    
    return 0;
}

// Count words
int countWords(const char *filename) {
    FILE *f = fopen(filename, "r");
    if (!f) return 0;
    
    int wordCount = 0;
    int inWord = 0;
    int c;
    
    while ((c = fgetc(f)) != EOF) {
        if (isspace(c)) {
            inWord = 0;
        } else {
            if (!inWord) {
                wordCount++;
                inWord = 1;
            }
        }
    }
    
    fclose(f);
    return wordCount;
}

int main() {
    const char *inputFile = "input.txt";
    
    printf("=== Text Converter ===\\n\\n");
    
    // Demo: count words (doesn't require input file)
    printf("Converting and processing text files...\\n\\n");
    
    printf("Operations available:\\n");
    printf("1. Convert to UPPERCASE\\n");
    printf("2. Convert to lowercase\\n");
    printf("3. Reverse line order\\n");
    printf("4. Count words\\n\\n");
    
    printf("Example conversions would be:\\n");
    printf("uppercase: convertUpper(input.txt, upper.txt)\\n");
    printf("lowercase: convertLower(input.txt, lower.txt)\\n");
    printf("reverse: convertReverse(input.txt, reversed.txt)\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 5-9: Enum for different conversion modes',
        'Lines 11-25: convertUpper() - read char, convert, write',
        'Line 19: fgetc/fputc for character-by-character processing',
        'Lines 27-41: convertLower() - same pattern, tolower()',
        'Lines 43-62: convertReverse() - read all, write backwards',
        'Lines 50-54: Read all lines into array first',
        'Lines 56-59: Write in reverse order (lineCount-1 down to 0)',
        'Lines 61-81: countWords() - count word transitions',
        'Key: Different conversion strategies for different transformations'
      ],
      output: `=== Text Converter ===

Converting and processing text files...

Operations available:
1. Convert to UPPERCASE
2. Convert to lowercase
3. Reverse line order
4. Count words

Example conversions would be:
uppercase: convertUpper(input.txt, upper.txt)
lowercase: convertLower(input.txt, lower.txt)
reverse: convertReverse(input.txt, reversed.txt)`
    },
    {
      example: 'Example 6: Expense Tracker - Complete Mini-Application',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Expense {
    char date[20];
    char category[30];
    float amount;
    char description[100];
};

#define EXPENSE_FILE "expenses.dat"

// Add expense
void addExpense(struct Expense *expenses, int *count, 
                const char *date, const char *category, 
                float amount, const char *desc) {
    strcpy(expenses[*count].date, date);
    strcpy(expenses[*count].category, category);
    expenses[*count].amount = amount;
    strcpy(expenses[*count].description, desc);
    (*count)++;
}

// Save expenses
int saveExpenses(struct Expense *expenses, int count) {
    FILE *f = fopen(EXPENSE_FILE, "wb");
    if (!f) return -1;
    
    fwrite(expenses, sizeof(struct Expense), count, f);
    fclose(f);
    return 0;
}

// Load expenses
int loadExpenses(struct Expense *expenses, int *count) {
    FILE *f = fopen(EXPENSE_FILE, "rb");
    if (!f) {
        *count = 0;
        return 0;
    }
    
    *count = fread(expenses, sizeof(struct Expense), 100, f);
    fclose(f);
    return *count;
}

// Show summary by category
void showSummary(struct Expense *expenses, int count) {
    float food = 0, transport = 0, entertainment = 0, other = 0;
    
    for (int i = 0; i < count; i++) {
        if (strcmp(expenses[i].category, "Food") == 0) {
            food += expenses[i].amount;
        } else if (strcmp(expenses[i].category, "Transport") == 0) {
            transport += expenses[i].amount;
        } else if (strcmp(expenses[i].category, "Entertainment") == 0) {
            entertainment += expenses[i].amount;
        } else {
            other += expenses[i].amount;
        }
    }
    
    printf("\\n=== Expense Summary ===\\n");
    printf("Food: $%.2f\\n", food);
    printf("Transport: $%.2f\\n", transport);
    printf("Entertainment: $%.2f\\n", entertainment);
    printf("Other: $%.2f\\n", other);
    printf("TOTAL: $%.2f\\n", food + transport + entertainment + other);
}

// List all expenses
void listAll(struct Expense *expenses, int count) {
    if (count == 0) {
        printf("No expenses recorded\\n");
        return;
    }
    
    printf("\\n=== All Expenses ===\\n");
    printf("Date       | Category       | Amount    | Description\\n");
    printf("-----------|----------------|-----------|------------------------\\n");
    
    for (int i = 0; i < count; i++) {
        printf("%-10s | %-14s | $%8.2f | %s\\n",
               expenses[i].date,
               expenses[i].category,
               expenses[i].amount,
               expenses[i].description);
    }
}

int main() {
    struct Expense expenses[100];
    int count;
    
    printf("=== Personal Expense Tracker ===\\n\\n");
    
    // Load existing expenses
    loadExpenses(expenses, &count);
    printf("Loaded %d expenses\\n\\n", count);
    
    // Add sample expenses
    addExpense(expenses, &count, "2026-03-01", "Food", 15.50, "Lunch");
    addExpense(expenses, &count, "2026-03-01", "Transport", 5.00, "Bus fare");
    addExpense(expenses, &count, "2026-03-02", "Entertainment", 20.00, "Movie");
    addExpense(expenses, &count, "2026-03-02", "Food", 25.00, "Dinner");
    
    // Display and save
    listAll(expenses, count);
    showSummary(expenses, count);
    
    if (saveExpenses(expenses, count) == 0) {
        printf("\\nExpenses saved successfully\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Lines 5-9: Expense struct with date, category, amount, desc',
        'Lines 14-21: addExpense() - add one expense to array',
        'Lines 23-30: saveExpenses() - save binary to file',
        'Lines 32-42: loadExpenses() - read all expenses from file',
        'Lines 44-65: showSummary() - aggregate by category',
        'Lines 67-81: listAll() - display formatted expense table',
        'Lines 86-108: Main - load, add samples, display, save',
        'Key: Complete mini-app combining all file I/O operations'
      ],
      output: `=== Personal Expense Tracker ===

Loaded 0 expenses

=== All Expenses ===
Date       | Category       | Amount    | Description
-----------|----------------|-----------|------------------------
2026-03-01 | Food           |      15.50 | Lunch
2026-03-01 | Transport      |       5.00 | Bus fare
2026-03-02 | Entertainment  |      20.00 | Movie
2026-03-02 | Food           |      25.00 | Dinner

=== Expense Summary ===
Food: $40.50
Transport: $5.00
Entertainment: $20.00
Other: $0.00
TOTAL: $65.50

Expenses saved successfully`
    },
    {
      example: 'Example 7: Batch File Processor - Multi-File Operations',
      code: `#include <stdio.h>
#include <string.h>
#include <stdlib.h>
#include <dirent.h>

// Process single file
int processFile(const char *inFile, const char *outFile) {
    FILE *in = fopen(inFile, "r");
    FILE *out = fopen(outFile, "w");
    
    if (!in || !out) return -1;
    
    int lineCount = 0;
    int charCount = 0;
    char line[256];
    
    while (fgets(line, sizeof(line), in)) {
        int len = strlen(line);
        charCount += len;
        lineCount++;
        
        // Write with line number
        fprintf(out, "%4d: %s", lineCount, line);
    }
    
    fclose(in);
    fclose(out);
    
    return lineCount;
}

// Process all files in directory
int batchProcess(const char *inDir, const char *outDir) {
    DIR *dir = opendir(inDir);
    if (!dir) {
        printf("Error: Cannot open directory %s\\n", inDir);
        return -1;
    }
    
    struct dirent *entry;
    int filesProcessed = 0;
    
    while ((entry = readdir(dir)) != NULL) {
        // Skip directories
        if (entry->d_type == DT_DIR) continue;
        
        // Skip hidden files
        if (entry->d_name[0] == '.') continue;
        
        // Only process .txt files
        if (strstr(entry->d_name, ".txt") == NULL) continue;
        
        // Create input/output paths
        char inPath[256], outPath[256];
        snprintf(inPath, sizeof(inPath), "%s/%s", inDir, entry->d_name);
        snprintf(outPath, sizeof(outPath), "%s/processed_%s", outDir, entry->d_name);
        
        printf("Processing: %s...\\n", entry->d_name);
        int lines = processFile(inPath, outPath);
        
        if (lines > 0) {
            printf("  ✓ Done (%d lines)\\n", lines);
            filesProcessed++;
        }
    }
    
    closedir(dir);
    return filesProcessed;
}

int main() {
    printf("=== Batch File Processor ===\\n\\n");
    
    printf("Usage: Process all .txt files in directory\\n");
    printf("  - Adds line numbers\\n");
    printf("  - Saves to processed_* files\\n");
    printf("  - Skips directories and hidden files\\n\\n");
    
    // Example: process current directory
    // int count = batchProcess(".", "./output");
    // printf("\\nProcessed %d files\\n", count);
    
    printf("Example: batchProcess(\\".\\", \\\"./output\\\")\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 6-27: processFile() - add line numbers to single file',
        'Lines 21-22: Read each line, add line number in output',
        'Lines 29-60: batchProcess() - process multiple files in dir',
        'Line 33: opendir() opens directory stream',
        'Line 42-48: Filter: skip directories, hidden, non-.txt files',
        'Lines 51-52: snprintf() builds input/output paths safely',
        'Lines 54-56: Process each valid file',
        'Key: Batch processing automates multi-file operations'
      ],
      output: `=== Batch File Processor ===

Usage: Process all .txt files in directory
  - Adds line numbers
  - Saves to processed_* files
  - Skips directories and hidden files

Example: batchProcess(".", "./output")`
    },
    {
      example: 'Example 8: Data Backup - Incremental Backup System',
      code: `#include <stdio.h>
#include <string.h>
#include <time.h>

struct BackupRecord {
    char filename[100];
    long size;
    time_t timestamp;
};

// Get file size
long getFileSize(const char *filename) {
    FILE *f = fopen(filename, "rb");
    if (!f) return 0;
    
    fseek(f, 0, SEEK_END);
    long size = ftell(f);
    fclose(f);
    
    return size;
}

// Copy file
int copyFile(const char *src, const char *dst) {
    FILE *in = fopen(src, "rb");
    FILE *out = fopen(dst, "wb");
    
    if (!in || !out) return -1;
    
    char buffer[4096];
    size_t bytes;
    
    while ((bytes = fread(buffer, 1, sizeof(buffer), in)) > 0) {
        fwrite(buffer, 1, bytes, out);
    }
    
    fclose(in);
    fclose(out);
    return 0;
}

// Create backup
int backup(const char *srcFile, const char *backupDir) {
    char backupFile[256];
    time_t now = time(NULL);
    struct tm *tm_info = localtime(&now);
    
    // Create timestamped backup filename
    snprintf(backupFile, sizeof(backupFile),
             "%s/backup_%04d%02d%02d_%02d%02d%02d.bak",
             backupDir,
             tm_info->tm_year + 1900,
             tm_info->tm_mon + 1,
             tm_info->tm_mday,
             tm_info->tm_hour,
             tm_info->tm_min,
             tm_info->tm_sec);
    
    printf("Backing up %s...\\n", srcFile);
    if (copyFile(srcFile, backupFile) == 0) {
        long size = getFileSize(backupFile);
        printf("  ✓ Backup created: %s (%ld bytes)\\n", backupFile, size);
        return 0;
    }
    
    return -1;
}

// Restore from backup
int restore(const char *backupFile, const char *restorePath) {
    printf("Restoring from %s...\\n", backupFile);
    if (copyFile(backupFile, restorePath) == 0) {
        printf("  ✓ Restored: %s\\n", restorePath);
        return 0;
    }
    return -1;
}

// List backups
void listBackups(const char *backupDir) {
    FILE *f = fopen("backups.txt", "r");
    if (!f) return;
    
    printf("\\n=== Available Backups ===\\n");
    char line[256];
    while (fgets(line, sizeof(line), f)) {
        printf("  %s", line);
    }
    fclose(f);
}

int main() {
    printf("=== Backup & Restore System ===\\n\\n");
    
    printf("Features:\\n");
    printf("  - Backup with timestamp\\n");
    printf("  - Efficient binary copy\\n");
    printf("  - Multiple version support\\n");
    printf("  - Restore capability\\n\\n");
    
    printf("Usage:\\n");
    printf("  backup(\\\"data.txt\\\", \\\".backups\\\")\\n");
    printf("  restore(\\\".backups/backup_20260301_120000.bak\\\", \\\"data.txt\\\")\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 5-8: BackupRecord struct with metadata',
        'Lines 10-20: getFileSize() - get file size for copying',
        'Lines 22-40: copyFile() - efficient buffered binary copy',
        'Lines 30-33: Read in 4KB chunks, write as-is (fast)',
        'Lines 42-62: backup() - create timestamped backup file',
        'Lines 46-54: snprintf() creates filename with timestamp',
        'Lines 64-73: restore() - copy backup back to original',
        'Key: Backup system preserves data with versioning'
      ],
      output: `=== Backup & Restore System ===

Features:
  - Backup with timestamp
  - Efficient binary copy
  - Multiple version support
  - Restore capability

Usage:
  backup("data.txt", ".backups")
  restore(".backups/backup_20260301_120000.bak", "data.txt")`
    },
    {
      example: 'Example 9: CSV Import/Export - Data Format Conversion',
      code: `#include <stdio.h>
#include <string.h>
#include <stdlib.h>

struct Product {
    int id;
    char name[50];
    float price;
    int quantity;
};

// Escape CSV field (handle commas and quotes in data)
void escapeCSV(char *output, const char *input) {
    int i = 0, j = 0;
    int needsQuotes = 0;
    
    // Check if quotes or commas needed
    if (strchr(input, ',') || strchr(input, '\"')) {
        needsQuotes = 1;
    }
    
    if (needsQuotes) output[j++] = '"';
    
    for (i = 0; input[i]; i++) {
        if (input[i] == '"') {
            output[j++] = '"';
            output[j++] = '"';  // Escape quote
        } else {
            output[j++] = input[i];
        }
    }
    
    if (needsQuotes) output[j++] = '"';
    output[j] = 0;
}

// Export to CSV
int exportCSV(const char *filename, struct Product *products, int count) {
    FILE *f = fopen(filename, "w");
    if (!f) return -1;
    
    // Header
    fprintf(f, "ID,Name,Price,Quantity\\n");
    
    // Data rows
    for (int i = 0; i < count; i++) {
        fprintf(f, "%d,%s,%.2f,%d\\n",
                products[i].id,
                products[i].name,
                products[i].price,
                products[i].quantity);
    }
    
    fclose(f);
    return count;
}

// Import from CSV
int importCSV(const char *filename, struct Product *products) {
    FILE *f = fopen(filename, "r");
    if (!f) return -1;
    
    char line[256];
    int count = 0;
    
    // Skip header
    fgets(line, sizeof(line), f);
    
    while (fgets(line, sizeof(line), f)) {
        // Parse CSV: id,name,price,qty
        if (sscanf(line, "%d,%[^,],%f,%d",
                   &products[count].id,
                   products[count].name,
                   &products[count].price,
                   &products[count].quantity) == 4) {
            count++;
        }
    }
    
    fclose(f);
    return count;
}

// Display products
void displayProducts(struct Product *products, int count) {
    printf("\\n=== Products ===\\n");
    printf("ID | Name               | Price    | Qty\\n");
    printf("----|-------------------|----------|----\\n");
    
    for (int i = 0; i < count; i++) {
        printf("%3d | %-17s | $%7.2f | %3d\\n",
               products[i].id,
               products[i].name,
               products[i].price,
               products[i].quantity);
    }
}

int main() {
    struct Product products[100];
    int count;
    
    printf("=== CSV Import/Export ===\\n\\n");
    
    // Sample products
    struct Product sample[] = {
        {1, "Laptop", 999.99, 5},
        {2, "Mouse", 25.50, 50},
        {3, "Keyboard", 75.00, 30}
    };
    
    // Export to CSV
    printf("Exporting 3 products to CSV...\\n");
    exportCSV("products.csv", sample, 3);
    printf("Saved to products.csv\\n");
    
    // Import from CSV
    printf("\\nImporting from CSV...\\n");
    count = importCSV("products.csv", products);
    printf("Loaded %d products\\n", count);
    
    displayProducts(products, count);
    
    return 0;
}`,
      explanation: [
        'Lines 5-9: Product struct for inventory',
        'Lines 11-33: escapeCSV() - handle commas and quotes',
        'Lines 23-26: Escape quotes by doubling them',
        'Lines 35-50: exportCSV() - write CSV format',
        'Lines 39: Write header row',
        'Lines 42-48: Write each product as CSV row',
        'Lines 52-72: importCSV() - read CSV format',
        'Lines 63: Skip header line',
        'Lines 66-71: Parse CSV using sscanf with %[^,] for fields',
        'Key: CSV is universal data format for compatibility'
      ],
      output: `=== CSV Import/Export ===

Exporting 3 products to CSV...
Saved to products.csv

Importing from CSV...
Loaded 3 products

=== Products ===
ID | Name               | Price    | Qty
----|-------------------|----------|----
  1 | Laptop             | $999.99 |   5
  2 | Mouse              |  $25.50 |  50
  3 | Keyboard           |  $75.00 |  30`
    },
    {
      example: 'Example 10: Complete Note-Taking Application',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

struct Note {
    int id;
    char title[100];
    char content[500];
    time_t created;
    time_t modified;
};

#define NOTES_FILE "notes.dat"
#define MAX_NOTES 100

// Create note
struct Note createNote(int id, const char *title, const char *content) {
    struct Note n;
    n.id = id;
    strcpy(n.title, title);
    strcpy(n.content, content);
    n.created = time(NULL);
    n.modified = time(NULL);
    return n;
}

// Save notes to file
int saveNotes(struct Note *notes, int count) {
    FILE *f = fopen(NOTES_FILE, "wb");
    if (!f) return -1;
    fwrite(notes, sizeof(struct Note), count, f);
    fclose(f);
    return count;
}

// Load notes from file
int loadNotes(struct Note *notes) {
    FILE *f = fopen(NOTES_FILE, "rb");
    if (!f) return 0;
    int count = fread(notes, sizeof(struct Note), MAX_NOTES, f);
    fclose(f);
    return count;
}

// Find note by ID
int findNoteById(struct Note *notes, int count, int id) {
    for (int i = 0; i < count; i++) {
        if (notes[i].id == id) return i;
    }
    return -1;
}

// Update note
void updateNote(struct Note *note, const char *content) {
    strcpy(note->content, content);
    note->modified = time(NULL);
}

// Export to text file
int exportToText(const char *filename, struct Note *notes, int count) {
    FILE *f = fopen(filename, "w");
    if (!f) return -1;
    
    for (int i = 0; i < count; i++) {
        fprintf(f, "=== %s ===\\n", notes[i].title);
        fprintf(f, "%s\\n\\n", notes[i].content);
    }
    
    fclose(f);
    return count;
}

// Display all notes summary
void displayNotes(struct Note *notes, int count) {
    printf("\\n=== Notes (%d) ===\\n", count);
    printf("ID | Title                         | Modified\\n");
    printf("----|-------------------------------|------------------\\n");
    
    for (int i = 0; i < count; i++) {
        char timestr[50];
        struct tm *tm = localtime(&notes[i].modified);
        strftime(timestr, sizeof(timestr), "%Y-%m-%d %H:%M", tm);
        
        printf("%2d | %-29s | %s\\n",
               notes[i].id, notes[i].title, timestr);
    }
}

int main() {
    struct Note notes[MAX_NOTES];
    int count;
    
    printf("=== Note-Taking Application ===\\n\\n");
    
    // Load existing notes
    count = loadNotes(notes);
    printf("Loaded %d notes\\n\\n", count);
    
    // Add new notes
    if (count < MAX_NOTES) {
        notes[count++] = createNote(1, "First Note", "Some content here");
    }
    if (count < MAX_NOTES) {
        notes[count++] = createNote(2, "Important Meeting", "Meet at 3 PM");
    }
    
    // Update a note
    int idx = findNoteById(notes, count, 1);
    if (idx >= 0) {
        updateNote(&notes[idx], "Updated content");
    }
    
    // Display notes
    displayNotes(notes, count);
    
    // Export to text
    printf("\\nExporting to notes.txt...\\n");
    exportToText("notes.txt", notes, count);
    
    // Save to binary database
    if (saveNotes(notes, count) > 0) {
        printf("Notes saved\\n");
    }
    
    return 0;
}`,
      explanation: [
        'Lines 5-11: Note struct with timestamps',
        'Lines 13-25: createNote() factory - sets created/modified times',
        'Lines 27-34: saveNotes() - save all to binary file',
        'Lines 36-42: loadNotes() - load all from binary file',
        'Lines 44-49: findNoteById() - search by ID',
        'Lines 51-55: updateNote() - modify content and timestamp',
        'Lines 57-66: exportToText() - export all to readable text file',
        'Lines 68-79: displayNotes() - show summary with timestamps',
        'Key: Complete note app with persistence, search, export'
      ],
      output: `=== Note-Taking Application ===

Loaded 0 notes

=== Notes (2) ===
ID | Title                         | Modified
----|-------------------------------|------------------
 1 | First Note                    | 2026-03-01 12:00
 2 | Important Meeting             | 2026-03-01 12:00

Exporting to notes.txt...
Notes saved`
    }
  ],
  realWorldApplications: `File I/O projects power all practical applications. Web servers handle file uploads and serve static files. Database systems use file I/O for persistent storage. Operating systems manage file systems and permissions. Backup software protects data with versioned copies. Log analysis tools help diagnose system issues. Configuration managers control application behavior. Document processing systems (PDFs, Word) manipulate files. Data processing pipelines transform large Files. Version control systems (Git) track file changes. IDE development environments project files contain source code. Machine learning systems read training data from files. Media players load music/video files. All real-world systems depend on robust file handling.`
};
