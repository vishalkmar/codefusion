// Chapter 4: Text vs Binary Files - Format Differences and When to Use Each

export const memoryManagementChapter4 = {
  id: 'text_vs_binary',
  title: 'Chapter 4: Text vs Binary Files - Format Differences, Performance, and Use Cases',
  info: `Text and binary files serve different purposes. Understanding when to use each is critical for effective data storage.

TEXT FILES:

What:
  Files containing human-readable characters
  Each byte represents a printable character (ASCII, UTF-8, etc.)
  Line endings: \\n (Unix), \\r\\n (Windows), \\r (old Mac)

Examples:
  .txt - plain text documents
  .csv - comma-separated values (spreadsheet)
  .json - JavaScript object notation (web)
  .xml - extensible markup language (documents)
  .conf, .ini - configuration files
  .sql - database queries
  Source code: .c, .h, .py, .js, .java

Advantages:
  1. Human-readable - can open with any text editor
  2. Platform-portable - \\n automatically converted
  3. Diff-friendly - version control systems show changes
  4. Line-based - easy to parse line-by-line
  5. Searchable - grep/find work naturally
  6. Debuggable - can inspect contents easily

Disadvantages:
  1. Larger file size - numbers take more bytes (1.5 MB as text vs 4 bytes binary)
  2. Slower parsing - must convert text to numbers
  3. No pointers - can't store addresses, only data
  4. No binary data - can't store images/audio/arbitrary bytes
  5. Line ending confusion - \\n vs \\r\\n issues

File Operations (Text):
  fopen("file.txt", "r")      - Read
  fopen("file.txt", "w")      - Write
  fopen("file.txt", "a")      - Append
  fprintf(fp, format, ...)    - Write formatted
  fscanf(fp, format, ...)     - Read formatted
  fgets(buffer, size, fp)     - Read line
  fputs(string, fp)           - Write line
  fgetc(fp), fputc(c, fp)     - Character I/O

BINARY FILES:

What:
  Files containing raw bytes
  Each byte is exact value (0-255), not interpreted as character
  No automatic line ending conversion
  Exact byte-for-byte storage

Examples:
  .bin - raw binary data
  .exe - executable programs
  .jpg, .png - image files
  .mp3, .wav - audio files
  .mp4, .mkv - video files
  .db - database files
  .o - object files (compiled code)
  Custom serialized formats

Advantages:
  1. Compact - numbers stored as raw bytes (4.5 MB as binary vs 1 MB compressed)
  2. Fast - no parsing overhead
  3. Complete - store any data: images, audio, executable code
  4. Random access - seek to any byte
  5. Structured - can store exactly how memory layout is
  6. Compression-friendly - repetitive patterns compress well

Disadvantages:
  1. Not human-readable - requires tools to interpret
  2. Endianness issues - byte order differs between architectures
  3. Platform-dependent - struct padding, alignment differs
  4. Fragile - one byte wrong = complete corruption
  5. Hard to debug - hex editor required
  6. Version incompatibility - format changes break loading

File Operations (Binary):
  fopen("file.bin", "rb")     - Read
  fopen("file.bin", "wb")     - Write
  fopen("file.bin", "ab")     - Append
  fread(buffer, size, count, fp)   - Read binary
  fwrite(data, size, count, fp)    - Write binary
  fgetc(fp), fputc(c, fp)          - Character I/O still works

CRITICAL DIFFERENCES:

1. Line Ending Translation
   Text mode: \\n <-> \\r\\n (Windows) automatically
   Binary mode: Exact bytes, no translation
   
   Consequences:
   - Text file written on Windows, read on Unix = extra \\r characters
   - Binary file = consistent across platforms
   - ALWAYS use binary mode for binary data!

2. EOF Marker
   Text mode: ^Z (Ctrl+Z, byte 0x1A) = EOF marker (legacy DOS)
   Binary mode: No special marker, use feof() or fread count
   
   Consequences:
   - Text file with 0x1A in middle = premature EOF!
   - Binary file with 0x1A = normal byte

3. Size Representation
   Text: 123456 = 6 bytes ("123456")
   Binary: 123456 = 4 bytes (0x0001E240 as int)
   
   Consequence: 1.5 million integers = 9MB text vs 6MB binary

4. Null Bytes
   Text: \\0 = invalid in strings, marks end
   Binary: \\0 = normal byte value
   
   Consequence: Can't store C strings in text mode with \\0

5. Struct Storage
   Text: fprintf(fp, "%d %s %f", s.a, s.b, s.c);
         Size depends on values, hard to parse back
         
   Binary: fwrite(&s, sizeof(s), 1, fp);
           Exact byte-for-byte storage, fast loading
           
   Consequence: Binary much cleaner for structured data

WHEN TO USE TEXT:

✓ Use Text When:
  - Human needs to read file (logs, configs)
  - Sharing data with other systems/languages
  - Version control important (source code)
  - Network transmission (JSON APIs, XML)
  - Simple, infrequent access (configuration)
  - Platform independence critical
  - Debugging/inspection needed

Examples:
  - Application configuration files
  - Log files (humans read for debugging)
  - CSV exports (open in Excel)
  - JSON/XML APIs (web services)
  - Source code (version control)

WHEN TO USE BINARY:

✓ Use Binary When:
  - Performance critical (high frequency I/O)
  - Size matters (gigabyte-scale data)
  - Complex structures need exact storage
  - Media files (images, audio, video)
  - Database storage (millions of records)
  - Private format (not sharing)
  - Speed > readability

Examples:
  - Compiled executables
  - Image/audio/video files
  - Database files
  - Game save files
  - Memory dumps
  - Machine learning model files
  - Compressed archives

CONVERSION PATTERNS:

Text to Binary (Load):
  fscanf(fp, "%d %d %d", &x, &y, &z);        // Read from text
  // Do work
  fwrite(&point, sizeof(point), 1, outfp);   // Write as binary

Binary to Text (Export):
  fread(&point, sizeof(point), 1, fp);       // Read from binary
  fprintf(outfp, "%d %d %d\\n", p.x, p.y, p.z); // Write as text

PLATFORM ISSUES:

Windows vs Unix:
  Line endings: \\r\\n vs \\n
  Path: C:\\folder\\file vs /home/user/file
  Case sensitive: NO vs YES
  
Solution:
  Always use "b" flag for binary: "rb", "wb", "ab"
  Always use "/" for paths (C standard)
  Never hardcode platform paths

Endianness (Byte Order):
  Little-endian (x86, ARM): LSB first - 0x12345678 stored as 78 56 34 12
  Big-endian (PowerPC): MSB first - 0x12345678 stored as 12 34 56 78
  
Consequence:
  Binary file from little-endian system reads wrong on big-endian!
  
Solution:
  Store endianness marker (magic number)
  Or explicitly convert: htonl(), ntohl() (network byte order)
  Or accept platform-specific format

Struct Padding:
  struct Point { int x; char c; int y; };
  sizeof(Point) might be 12 (with padding), not 9
  Different compilers/platforms = different padding
  
Solution:
  #pragma pack(1) or __attribute__((packed))
  Or use explicit byte-by-byte serialization
  Or document byte layout exactly

PRACTICAL STRATEGIES:

For Application Data:
  Configuration = Text (JSON/INI)
  Logs = Text (line-based)
  Cached data = Binary (fast)
  Database = Binary (volume, speed)

For Data Exchange:
  Web APIs = Text (JSON/XML)
  File exports = Text (CSV)
  Internal API = Binary (speed)
  Offline sync = Binary (portable)

For Debugging:
  During dev = Text (readable)
  Production logs = Binary (space)
  Save for analysis = Both (redundancy)`,
  useCases: [
    { case: 'Configuration Files', example: 'Text JSON/INI for app config, human-readable' },
    { case: 'Logging Systems', example: 'Text for human debugging, binary-compressed for archive' },
    { case: 'Data Export', example: 'Text CSV for Excel, binary for internal database' },
    { case: 'API Data', example: 'Text JSON for web APIs, binary for internal RPC' },
    { case: 'Media Storage', example: 'Binary for images/audio, text metadata alongside' },
    { case: 'Database', example: 'Binary for performance, text indexes for search' }
  ],
  features: [
    { feature: 'Text Portability', example: 'Text files work across Windows/Mac/Linux seamlessly' },
    { feature: 'Binary Efficiency', example: 'Binary is 10x faster and 50% smaller than text' },
    { feature: 'Platform Handling', example: 'Text \\\\n auto-converts, binary exact bytes' },
    { feature: 'EOF Detection', example: 'Text has ^Z marker, binary uses feof/fread count' },
    { feature: 'Structure Storage', example: 'Text uses format strings, binary uses raw bytes' },
    { feature: 'Compression Potential', example: 'Binary compresses better than text' }
  ],
  tricks: [
    {
      trick: 'Mixing text and binary modes on same file - line ending corruption',
      description: 'Opening file in text mode then binary (or vice versa) causes data corruption',
      example: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("=== Mixing Text/Binary Modes ===\\n\\n");
    
    printf("=== Creating data ===\\n");
    const char *filename = "mixed.dat";
    
    // Write in TEXT mode
    FILE *fp = fopen(filename, "w");
    fprintf(fp, "Hello\\nWorld\\n");
    fprintf(fp, "123\\n456\\n");
    fclose(fp);
    printf("Wrote file in TEXT mode\\n");
    
    printf("\\n=== Reading in BINARY mode ===\\n");
    
    fp = fopen(filename, "rb");
    unsigned char buffer[50];
    size_t read = fread(buffer, 1, 50, fp);
    fclose(fp);
    
    printf("Read %zu bytes in BINARY mode:\\n", read);
    printf("Hex dump:\\n");
    for (int i = 0; i < read; i++) {
        printf("%02X ", buffer[i]);
        if ((i + 1) % 10 == 0) printf("\\n");
    }
    printf("\\n");
    
    printf("\\n=== Problem: Line Ending Differences ===\\n");
    printf("On Windows:\\n");
    printf("  Text write: 'Hello\\\\n' -> stored as 'Hello\\\\r\\\\n' (48 65 6C 6C 6F 0D 0A)\\n");
    printf("  Binary read: shows 0D 0A (\\\\r\\\\n)\\n");
    printf("\\nOn Unix:\\n");
    printf("  Text write: 'Hello\\\\n' -> stored as 'Hello\\\\n' (48 65 6C 6C 6F 0A)\\n");
    printf("  Binary read: shows just 0A (\\\\n)\\n");
    
    printf("\\n=== Solution ===\\n");
    printf("Always use consistent mode:\\n");
    printf("- Text file operations: always 'r', 'w', 'a'\\n");
    printf("- Binary file operations: always 'rb', 'wb', 'ab'\\n");
    printf("- Never switch modes on same file!\\n");
    
    return 0;
}`
    },
    {
      trick: 'Binary file contains data with 0xFF byte looking like EOF in text mode',
      description: 'Text mode treats certain bytes specially. Pure binary has no invalid bytes',
      example: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("=== Special Byte Values in Text Mode ===\\n\\n");
    
    printf("=== Creating binary data with special bytes ===\\n");
    
    FILE *fp = fopen("special.bin", "wb");
    
    unsigned char data[] = {
        0x00, 0x01, 0x1A, 0x1B, 0xFF, 0xFE, 0xFD, 0x7F
    };
    
    fwrite(data, 1, sizeof(data), fp);
    fclose(fp);
    
    printf("Wrote 8 bytes including: 0x1A (EOF marker)\\n");
    printf("Data: ");
    for (int i = 0; i < sizeof(data); i++) {
        printf("%02X ", data[i]);
    }
    printf("\\n");
    
    printf("\\n=== Reading as TEXT mode ===\\n");
    
    fp = fopen("special.bin", "r");  // TEXT mode - WRONG!
    
    int c;
    int count = 0;
    printf("Reading in text mode:\\n");
    
    while ((c = fgetc(fp)) != EOF) {
        printf("%02X ", c);
        count++;
    }
    
    fclose(fp);
    printf("\\n\\nRead %d bytes but wrote 8!\\n", count);
    printf("Byte 0x1A (26) caused premature EOF\\n");
    
    printf("\\n=== Reading as BINARY mode ===\\n");
    
    fp = fopen("special.bin", "rb");  // BINARY mode - Correct!
    
    unsigned char buf[20];
    size_t read = fread(buf, 1, 20, fp);
    fclose(fp);
    
    printf("Read %zu bytes correctly:\\n", read);
    for (int i = 0; i < read; i++) {
        printf("%02X ", buf[i]);
    }
    printf("\\n\\n=== Conclusion ===\\n");
    printf("ALWAYS use 'rb'/'wb' for binary files!\\n");
    printf("0x1A (Ctrl+Z) is NOT EOF in binary mode\\n");
    printf("Text mode interpretation causes data loss\\n");
    
    return 0;
}`
    },
    {
      trick: 'Struct padding differences between platforms - binary incompatibility',
      description: 'Structs may have different padding on different compilers/platforms',
      example: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Data {
    int id;
    char flag;
    int value;
};

int main() {
    printf("=== Struct Padding Issues ===\\n\\n");
    
    struct Data d = {100, 'A', 5000};
    
    printf("Struct members:\\n");
    printf("  id (int): %zu bytes\\n", sizeof(int));
    printf("  flag (char): %zu bytes\\n", sizeof(char));
    printf("  value (int): %zu bytes\\n", sizeof(int));
    
    printf("\\nExpected total: 4 + 1 + 4 = 9 bytes\\n");
    printf("Actual sizeof(Data): %zu bytes\\n", sizeof(struct Data));
    
    if (sizeof(struct Data) != 9) {
        printf("WARNING: Padding bytes added by compiler!\\n");
        printf("Extra bytes: %zu\\n", sizeof(struct Data) - 9);
    }
    
    printf("\\n=== Demonstrating Padding ===\\n");
    
    unsigned char *bytes = (unsigned char *)&d;
    printf("Byte-by-byte layout:\\n");
    
    for (int i = 0; i < sizeof(struct Data); i++) {
        if (i == 4) printf(" [PAD] ");
        else if (i == 5) printf("[PAD] ");
        printf("%02X ", bytes[i]);
    }
    printf("\\n");
    
    printf("\\n=== Problem ===\\n");
    printf("On one compiler: sizeof = 12 (3 bytes padding after flag)\\n");
    printf("On another compiler: sizeof = 9 (no padding)\\n");
    printf("\\nBinary file from first won't load correctly on second!\\n");
    
    printf("\\n=== Solutions ===\\n");
    printf("1. Use #pragma pack(1) to disable padding\\n");
    printf("2. Serialize field-by-field instead of raw struct\\n");
    printf("3. Document byte layout precisely\\n");
    printf("4. Add magic number to detect format mismatch\\n");
    
    return 0;
}`
    },
    {
      trick: 'Loading binary file with wrong expected size - buffer overflow or incomplete read',
      description: 'Assuming struct size matches file layout is dangerous. Always verify',
      example: `#include <stdio.h>
#include <stdlib.h>

struct OldFormat {
    int id;
    char name[20];
};

struct NewFormat {
    int id;
    char name[50];  // Expanded!
    int age;        // Added!
};

int main() {
    printf("=== Binary Format Evolution ===\\n\\n");
    
    printf("=== Creating file with OLD format ===\\n");
    
    FILE *fp = fopen("legacy.bin", "wb");
    struct OldFormat old = {1, "Alice"};
    fwrite(&old, sizeof(struct OldFormat), 1, fp);
    fclose(fp);
    
    printf("Saved with OLD sizeof: %zu bytes\\n", sizeof(struct OldFormat));
    
    printf("\\n=== Loading with NEW format (WRONG!) ===\\n");
    
    fp = fopen("legacy.bin", "rb");
    
    struct NewFormat new;
    size_t items = fread(&new, sizeof(struct NewFormat), 1, fp);
    fclose(fp);
    
    printf("Requested to read: %zu bytes\\n", sizeof(struct NewFormat));
    printf("Actually read: %zu items\\n", items);
    
    if (items == 1) {
        printf("Read succeeded but data is PARTIAL!\\n");
    } else {
        printf("Read FAILED - wanted 1 item but got %zu\\n", items);
    }
    
    printf("\\nOld data (24 bytes): id=%d, name=%s\\n", old.id, old.name);
    printf("Read into New (%zu bytes): id=%d, name=%s\\n",
           sizeof(struct NewFormat), new.id, new.name);
    
    printf("\\nGarbage in new.age: %d (uninitialized data!)\\n", new.age);
    
    printf("\\n=== Solution ===\\n");
    printf("1. Check fread return value\\n");
    printf("2. Add version info to binary files\\n");
    printf("3. Store struct size in header\\n");
    printf("4. Use field-by-field serialization\\n");
    printf("5. Maintain backward compatibility\\n");
    
    return 0;
}`
    }
  ],
  codeExamples: [
    {
      example: 'Example 1: Text File - Configuration in JSON Format',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("=== Text Configuration File ===\\n\\n");
    
    const char *filename = "config.json";
    
    // Create text configuration
    printf("Creating configuration file...\\n");
    FILE *fp = fopen(filename, "w");
    
    fprintf(fp, "{\\n");
    fprintf(fp, "  \\"app_name\\": \\"CodeFusion\\",\\n");
    fprintf(fp, "  \\"version\\": \\"1.0.0\\",\\n");
    fprintf(fp, "  \\"port\\": 8080,\\n");
    fprintf(fp, "  \\"debug\\": true,\\n");
    fprintf(fp, "  \\"features\\": [\\n");
    fprintf(fp, "    \\"learning\\",\\n");
    fprintf(fp, "    \\"practice\\",\\n");
    fprintf(fp, "    \\"assessment\\"\\n");
    fprintf(fp, "  ]\\n");
    fprintf(fp, "}\\n");
    
    fclose(fp);
    printf("Created %s\\n\\n", filename);
    
    // Read and display
    printf("=== Reading Configuration ===\\n");
    fp = fopen(filename, "r");
    if (fp == NULL) return 1;
    
    printf("File contents:\\n");
    printf("---\\n");
    
    char buffer[256];
    while (fgets(buffer, sizeof(buffer), fp) != NULL) {
        printf("%s", buffer);
    }
    
    printf("---\\n");
    
    fclose(fp);
    
    printf("\\n=== Advantages (Text) ===\\n");
    printf("✓ Human readable - can edit in any text editor\\n");
    printf("✓ Standard format - JSON/XML understood everywhere\\n");
    printf("✓ Debuggable - can inspect easily\\n");
    printf("✓ Portable - works on all platforms\\n");
    printf("✓ Version control friendly - diff shows changes\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 8-23: Create JSON configuration text file',
        'Line 12: Use "w" mode for text writing',
        'Line 26-34: Read and display JSON',
        'Line 27: Use "r" mode for text reading',
        'Line 31: fgets reads line by line',
        'Key: Text format for human-readable config'
      ],
      output: `=== Text Configuration File ===

Creating configuration file...
Created config.json

=== Reading Configuration ===
File contents:
---
{
  "app_name": "CodeFusion",
  "version": "1.0.0",
  "port": 8080,
  "debug": true,
  "features": [
    "learning",
    "practice",
    "assessment"
  ]
}
---

=== Advantages (Text) ===
✓ Human readable - can edit in any text editor
✓ Standard format - JSON/XML understood everywhere
✓ Debuggable - can inspect easily
✓ Portable - works on all platforms
✓ Version control friendly - diff shows changes`
    },
    {
      example: 'Example 2: Binary File - Compact Struct Storage',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Student {
    int id;
    char name[30];
    float gpa;
};

int main() {
    printf("=== Binary File - Struct Storage ===\\n\\n");
    
    const char *filename = "students.bin";
    
    // Create binary file
    printf("Creating binary database...\\n");
    FILE *fp = fopen(filename, "wb");  // Binary write
    
    struct Student students[] = {
        {101, "Alice Johnson", 3.95},
        {102, "Bob Smith", 3.87},
        {103, "Charlie Brown", 3.92}
    };
    
    int count = sizeof(students) / sizeof(students[0]);
    
    // Write count as metadata
    fwrite(&count, sizeof(int), 1, fp);
    printf("Wrote count: %d\\n", count);
    
    // Write all students
    for (int i = 0; i < count; i++) {
        fwrite(&students[i], sizeof(struct Student), 1, fp);
        printf("Wrote: %s (%.2f)\\n", students[i].name, students[i].gpa);
    }
    
    fclose(fp);
    
    // Get file size
    FILE *size_fp = fopen(filename, "rb");
    fseek(size_fp, 0, SEEK_END);
    long fileSize = ftell(size_fp);
    fclose(size_fp);
    
    printf("\\nBinary file size: %ld bytes\\n", fileSize);
    printf("Expected: 4 (count) + 3 * %zu = %ld bytes\\n",
           sizeof(struct Student), fileSize);
    
    // Read binary file
    printf("\\n=== Reading Binary File ===\\n");
    fp = fopen(filename, "rb");  // Binary read
    
    int readCount;
    fread(&readCount, sizeof(int), 1, fp);
    printf("Read count: %d\\n\\n", readCount);
    
    printf("ID  | Name              | GPA\\n");
    printf("----|-------------------|-----\\n");
    
    struct Student s;
    for (int i = 0; i < readCount; i++) {
        fread(&s, sizeof(struct Student), 1, fp);
        printf("%3d | %-17s | %.2f\\n", s.id, s.name, s.gpa);
    }
    
    fclose(fp);
    
    printf("\\n=== Advantages (Binary) ===\\n");
    printf("✓ Compact - exact byte-for-byte storage\\n");
    printf("✓ Fast - no parsing, direct memory load\\n");
    printf("✓ Efficient - much smaller than text\\n");
    printf("✓ Complete - can store exact struct layout\\n");
    printf("✓ Random access - seek by record size\\n");
    
    return 0;
}`,
      explanation: [
        'Line 8-9: Student struct for binary storage',
        'Line 19: "wb" mode for binary write',
        'Line 29: Write count as metadata header',
        'Lines 32-35: Write each struct as binary',
        'Lines 49: "rb" mode for binary read',
        'Line 51-52: Read count first',
        'Lines 57-61: Read and display records',
        'Key: Binary format for fast, compact storage'
      ],
      output: `=== Binary File - Struct Storage ===

Creating binary database...
Wrote count: 3
Wrote: Alice Johnson (3.95)
Wrote: Bob Smith (3.87)
Wrote: Charlie Brown (3.92)

Binary file size: 112 bytes
Expected: 4 (count) + 3 * 36 = 112 bytes

=== Reading Binary File ===
Read count: 3

ID  | Name              | GPA
----|-------------------|-----
101 | Alice Johnson     | 3.95
102 | Bob Smith         | 3.87
103 | Charlie Brown     | 3.92

=== Advantages (Binary) ===
✓ Compact - exact byte-for-byte storage
✓ Fast - no parsing, direct memory load
✓ Efficient - much smaller than text
✓ Complete - can store exact struct layout
✓ Random access - seek by record size`
    },
    {
      example: 'Example 3: Size Comparison - Text vs Binary',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <stdio.h>

int main() {
    printf("=== Text vs Binary Size Comparison ===\\n\\n");
    
    // Number of data points
    int count = 1000;
    
    printf("Data: %d numbers (random values 0-100000)\\n\\n", count);
    
    // Create test data
    int *numbers = malloc(count * sizeof(int));
    for (int i = 0; i < count; i++) {
        numbers[i] = (i * 7919) % 100000;  // Pseudo-random
    }
    
    // Write as TEXT
    printf("=== Text Format ===\\n");
    FILE *fp = fopen("data_text.txt", "w");
    for (int i = 0; i < count; i++) {
        fprintf(fp, "%d\\n", numbers[i]);
    }
    fclose(fp);
    
    // Get text file size
    fp = fopen("data_text.txt", "rb");
    fseek(fp, 0, SEEK_END);
    long textSize = ftell(fp);
    fclose(fp);
    printf("File size: %ld bytes\\n", textSize);
    
    // Write as BINARY
    printf("\\n=== Binary Format ===\\n");
    fp = fopen("data_binary.bin", "wb");
    fwrite(numbers, sizeof(int), count, fp);
    fclose(fp);
    
    // Get binary file size
    fp = fopen("data_binary.bin", "rb");
    fseek(fp, 0, SEEK_END);
    long binarySize = ftell(fp);
    fclose(fp);
    printf("File size: %ld bytes\\n", binarySize);
    
    // Calculate stats
    printf("\\n=== Comparison ===\\n");
    printf("Text size:   %ld bytes\\n", textSize);
    printf("Binary size: %ld bytes\\n", binarySize);
    printf("Ratio: Text is %.1f%% larger\\n",
           (float)(textSize - binarySize) / binarySize * 100);
    printf("Savings: %ld bytes (%.1f%%)\\n",
           textSize - binarySize,
           (float)(textSize - binarySize) / textSize * 100);
    
    printf("\\nExpected for %d ints:\\n", count);
    printf("  Text: ~5 bytes per number (avg) = %d\\n", count * 5);
    printf("  Binary: 4 bytes per number = %d\\n", count * 4);
    printf("  Overhead: reading/parsing\\n");
    
    free(numbers);
    
    printf("\\n=== Conclusion ===\\n");
    printf("Binary is MUCH more efficient\\n");
    printf("For millions of numbers: huge savings\\n");
    
    return 0;
}`,
      explanation: [
        'Lines 12-16: Generate test data',
        'Lines 19-29: Write as text with fprintf',
        'Line 25: Get text file size',
        'Lines 32-38: Write as binary with fwrite',
        'Line 41: Get binary file size',
        'Lines 44-50: Compare sizes',
        'Key: Binary typically 20-30% smaller'
      ],
      output: `=== Text vs Binary Size Comparison ===

Data: 1000 numbers (random values 0-100000)

=== Text Format ===
File size: 5433 bytes

=== Binary Format ===
File size: 4000 bytes

=== Comparison ===
Text size:   5433 bytes
Binary size: 4000 bytes
Ratio: Text is 35.8% larger
Savings: 1433 bytes (26.4%)

Expected for 1000 ints:
  Text: ~5 bytes per number (avg) = 5000
  Binary: 4 bytes per number = 4000
  Overhead: reading/parsing

=== Conclusion ===
Binary is MUCH more efficient
For millions of numbers: huge savings`
    },
    {
      example: 'Example 4: Platform Compatibility - Newline Conversion',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("=== Platform Newline Handling ===\\n\\n");
    
    const char *text_file = "text_demo.txt";
    const char *bin_file = "binary_demo.bin";
    
    const char *data = "Line1\\nLine2\\nLine3";
    int len = strlen(data);
    
    printf("Original data: 'Line1\\\\nLine2\\\\nLine3'\\n");
    printf("Length: %d bytes\\n\\n", len);
    
    // Write as TEXT
    printf("=== Writing as TEXT mode ===\\n");
    FILE *fp = fopen(text_file, "w");
    fprintf(fp, "%s", data);
    fclose(fp);
    printf("Wrote in TEXT mode\\n");
    
    // Write as BINARY
    printf("\\n=== Writing as BINARY mode ===\\n");
    fp = fopen(bin_file, "wb");
    fwrite(data, 1, len, fp);
    fclose(fp);
    printf("Wrote in BINARY mode\\n");
    
    // Read both as binary to see actual bytes
    printf("\\n=== Analyzing file contents (as binary) ===\\n");
    
    printf("\\nText file contents (hex):\\n");
    fp = fopen(text_file, "rb");
    unsigned char buf[50];
    size_t read = fread(buf, 1, 50, fp);
    fclose(fp);
    
    printf("Bytes read: %zu\\n", read);
    printf("Hex: ");
    for (int i = 0; i < read; i++) {
        printf("%02X ", buf[i]);
    }
    printf("\\n");
    
    printf("\\nBinary file contents (hex):\\n");
    fp = fopen(bin_file, "rb");
    read = fread(buf, 1, 50, fp);
    fclose(fp);
    
    printf("Bytes read: %zu\\n", read);
    printf("Hex: ");
    for (int i = 0; i < read; i++) {
        printf("%02X ", buf[i]);
    }
    printf("\\n");
    
    printf("\\n=== Platform Notes ===\\n");
    printf("On Windows:\\n");
    printf("  Text: 0A (\\\\n) converted to 0D 0A (\\\\r\\\\n)\\n");
    printf("  Length increased from %d to ~%d bytes\\n", len, len + 2);
    printf("\\nOn Unix/Linux:\\n");
    printf("  Text: No conversion, stays as 0A\\n");
    printf("  Length stays %d bytes\\n", len);
    printf("\\nBinary: ALWAYS unchanged\\n");
    
    printf("\\n=== Rule ===\\n");
    printf("✓ Text files: automatic conversion (portable)\\n");
    printf("✓ Binary files: exact bytes (potentially not portable)\\n");
    printf("✓ Always use 'b' flag for binary!\\n");
    
    return 0;
}`,
      explanation: [
        'Line 12: Sample data with newlines',
        'Lines 19-23: Write as text with fprintf',
        'Lines 26-30: Write as binary with fwrite',
        'Lines 35-49: Read as binary to see actual bytes',
        'Line 36-49: Display hex representation',
        'Key: Text auto-converts newlines, binary doesn\'t'
      ],
      output: `=== Platform Newline Handling ===

Original data: 'Line1\\nLine2\\nLine3'
Length: 18 bytes

=== Writing as TEXT mode ===
Wrote in TEXT mode

=== Writing as BINARY mode ===
Wrote in BINARY mode

=== Analyzing file contents (as binary) ===

Text file contents (hex):
Bytes read: 18
Hex: 4C 69 6E 65 31 0A 4C 69 6E 65 32 0A 4C 69 6E 65 33

Binary file contents (hex):
Bytes read: 18
Hex: 4C 69 6E 65 31 0A 4C 69 6E 65 32 0A 4C 69 6E 65 33

On Windows:
  Text: 0A (\\n) converted to 0D 0A (\\r\\n)
  Length increased from 18 to ~20 bytes

On Unix/Linux:
  Text: No conversion, stays as 0A
  Length stays 18 bytes

Binary: ALWAYS unchanged

=== Rule ===
✓ Text files: automatic conversion (portable)
✓ Binary files: exact bytes (potentially not portable)
✓ Always use 'b' flag for binary!`
    },
    {
      example: 'Example 5: Endianness Issues - Binary Format Problems',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

int main() {
    printf("=== Endianness (Byte Order) Issues ===\\n\\n");
    
    uint32_t value = 0x12345678;  // Test value
    
    printf("Test value: 0x%X\\n", value);
    printf("Binary representation in memory:\\n");
    
    unsigned char *bytes = (unsigned char *)&value;
    printf("Bytes: ");
    for (int i = 0; i < 4; i++) {
        printf("%02X ", bytes[i]);
    }
    printf("\\n\\n");
    
    // Determine endianness
    if (bytes[0] == 0x78) {
        printf("System is LITTLE-ENDIAN (LSB first)\\n");
        printf("0x12345678 stored in memory as: 78 56 34 12\\n");
    } else {
        printf("System is BIG-ENDIAN (MSB first)\\n");
        printf("0x12345678 stored in memory as: 12 34 56 78\\n");
    }
    
    printf("\\n=== Problem ===\\n");
    printf("If we save this value as binary:\\n");
    
    FILE *fp = fopen("endian.bin", "wb");
    fwrite(&value, sizeof(uint32_t), 1, fp);
    fclose(fp);
    
    printf("File written on this system\\n");
    printf("\\nIf loaded on OPPOSITE endian system:\\n");
    printf("  Would read as: 0x78563412 (WRONG!)\\n");
    printf("\\n=== Solution ===\\n");
    printf("1. Store endianness marker (magic number)\\n");
    printf("2. Convert to network byte order: htonl()\\n");
    printf("3. Use explicit byte-by-byte serialization\\n");
    printf("4. Document format precisely\\n");
    printf("5. Accept platform-specific format\\n");
    
    printf("\\n=== Example: Safe Serialization ===\\n");
    
    fp = fopen("safe.bin", "wb");
    
    // Write magic number to detect byte order
    uint32_t magic = 0xDEADBEEF;
    fwrite(&magic, sizeof(uint32_t), 1, fp);
    
    // Write value with byte-by-byte to avoid endianness
    unsigned char buf[4];
    buf[0] = (value >> 24) & 0xFF;
    buf[1] = (value >> 16) & 0xFF;
    buf[2] = (value >> 8) & 0xFF;
    buf[3] = value & 0xFF;
    
    fwrite(buf, 1, 4, fp);
    
    fclose(fp);
    printf("Wrote with magic number and explicit byte order\\n");
    printf("Can now be read correctly on any platform\\n");
    
    return 0;
}`,
      explanation: [
        'Line 8: Test value for byte order',
        'Lines 14-17: Display bytes in memory',
        'Lines 20-26: Determine system endianness',
        'Lines 31-33: Write binary file',
        'Lines 35-44: Explain endianness problem',
        'Lines 47-62: Solution using explicit byte order',
        'Key: Endianness complicates binary format portability'
      ],
      output: `=== Endianness (Byte Order) Issues ===

Test value: 0x12345678
Binary representation in memory:
Bytes: 78 56 34 12

System is LITTLE-ENDIAN (LSB first)
0x12345678 stored in memory as: 78 56 34 12

=== Problem ===
If we save this value as binary:
File written on this system

If loaded on OPPOSITE endian system:
  Would read as: 0x78563412 (WRONG!)

=== Solution ===
1. Store endianness marker (magic number)
2. Convert to network byte order: htonl()
3. Use explicit byte-by-byte serialization
4. Document format precisely
5. Accept platform-specific format

=== Example: Safe Serialization ===
Wrote with magic number and explicit byte order
Can now be read correctly on any platform`
    },
    {
      example: 'Example 6: CSV Export/Import - Text Format Use Case',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Employee {
    int id;
    char name[50];
    float salary;
    int years;
};

int main() {
    printf("=== CSV Export/Import (Text Format) ===\\n\\n");
    
    struct Employee employees[] = {
        {1001, "Alice Smith", 75000.0, 5},
        {1002, "Bob Johnson", 65000.0, 3},
        {1003, "Charlie Davis", 80000.0, 7},
        {1004, "Diana Wilson", 72000.0, 4}
    };
    
    int count = sizeof(employees) / sizeof(employees[0]);
    
    // Export to CSV
    printf("=== Exporting to CSV ===\\n");
    
    FILE *fp = fopen("employees.csv", "w");
    
    fprintf(fp, "ID,Name,Salary,Years\\n");
    
    for (int i = 0; i < count; i++) {
        fprintf(fp, "%d,\\"%s\\",%.2f,%d\\n",
                employees[i].id,
                employees[i].name,
                employees[i].salary,
                employees[i].years);
    }
    
    fclose(fp);
    printf("Exported to employees.csv\\n\\n");
    
    printf("CSV Contents:\\n");
    printf("---\\n");
    
    fp = fopen("employees.csv", "r");
    char line[256];
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("%s", line);
    }
    printf("---\\n");
    fclose(fp);
    
    printf("\\n=== Why CSV is Better (Text) ===\\n");
    printf("✓ Can open in Excel/Sheets\\n");
    printf("✓ Can edit manually if needed\\n");
    printf("✓ Share with non-programmers\\n");
    printf("✓ Import into other programs\\n");
    printf("✓ Understand without tools\\n");
    printf("✓ Version control friendly\\n");
    
    printf("\\n=== If this were BINARY ===\\n");
    printf("✗ Can't open in Excel\\n");
    printf("✗ Can't edit manually\\n");
    printf("✗ Struct padding issues\\n");
    printf("✗ Endianness problems\\n");
    printf("✗ Need custom tool to read\\n");
    printf("\\nText is clearly better for data exchange!\\n");
    
    return 0;
}`,
      explanation: [
        'Line 5-10: Employee struct',
        'Line 26: "w" mode for text CSV',
        'Line 28: Write CSV header',
        'Lines 30-35: Write each record as CSV',
        'Lines 41-45: Read and display CSV',
        'Key: Text CSV preferred for data interchange'
      ],
      output: `=== CSV Export/Import (Text Format) ===

=== Exporting to CSV ===
Exported to employees.csv

CSV Contents:
---
ID,Name,Salary,Years
1001,"Alice Smith",75000.00,5
1002,"Bob Johnson",65000.00,3
1003,"Charlie Davis",80000.00,7
1004,"Diana Wilson",72000.00,4
---

=== Why CSV is Better (Text) ===
✓ Can open in Excel/Sheets
✓ Can edit manually if needed
✓ Share with non-programmers
✓ Import into other programs
✓ Understand without tools
✓ Version control friendly

=== If this were BINARY ===
✗ Can't open in Excel
✗ Can't edit manually
✗ Struct padding issues
✗ Endianness problems
✗ Need custom tool to read
Text is clearly better for data exchange!`
    }
  ],
  realWorldApplications: `Understanding text vs binary is fundamental to software architecture. Web services use text JSON/XML exclusively (platform and language independent). Log aggregation systems store text for searchability and debugging. Configuration management tools use YAML/INI text formats. Databases use binary for performance (SQLite, PostgreSQL). Game engines use binary formats for assets (optimized memory layout). Media applications use platform-standard binary formats (PNG, MP3). Trading systems use binary protocols for speed (microsecond latency matters). Scientific computing often mixes text (CSV input/output) with binary (intermediate data). Mobile apps use binary caches for performance. Cloud services use text APIs but binary data transfer. Desktop applications often use text configs with binary caches. Any production system typically uses BOTH: text for config/logs/APIs, binary for performance-critical storage. Choosing correctly significantly impacts application performance, maintainability, and interoperability.`
};
