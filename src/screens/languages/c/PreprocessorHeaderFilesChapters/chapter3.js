// Chapter 3: Conditional Compilation - #if, #ifdef, #ifndef, #elif, #else

export const preprocessorChapter3 = {
  id: 'conditional_compilation',
  title: 'Chapter 3: Conditional Compilation - Build Configuration, Platform Detection, Feature Toggles',
  info: `Conditional compilation allows including/excluding code at compile time based on preprocessor conditions. This enables:

1. Platform-specific code (Windows vs Linux vs macOS)
2. Debug vs Release builds
3. Feature flags (enable/disable features)
4. Version-specific code
5. Hardware-specific implementations

CONDITIONAL DIRECTIVES:

#if expression
#ifdef SYMBOL
#ifndef SYMBOL
#elif expression
#else
#endif

EXPRESSION EVALUATION:
The #if expression must be compile-time constant:
- Defined symbols evaluate to 1 (or their #define value)
- Undefined symbols evaluate to 0
- Operators: && || ! < > <= >= == != + - * / %

COMMON PATTERNS:

1. FEATURE TOGGLES:
   #define ENABLE_LOGGING 1
   #if ENABLE_LOGGING
   // Logging code included
   #endif

2. PLATFORM DETECTION:
   #ifdef _WIN32
   // Windows code
   #elif __linux__
   // Linux code
   #else
   // Other platforms
   #endif

3. SAFE SYMBOL CHECKING:
   #ifdef DEBUG_MODE
   // Debug code
   #else
   // Production code
   #endif

PREPROCESSOR OPERATORS:
- defined(SYMBOL) - True if symbol exists
- !defined(SYMBOL) - True if symbol doesn't exist

COMPILER FLAGS:
-D define a symbol: gcc -DDEBUG main.c
-U undefine a symbol: gcc -UDEBUG main.c
Multiple: gcc -DDEBUG -DENABLE_LOGGING main.c`,

  useCases: [
    { case: 'Debug Mode', example: '#ifdef DEBUG with printf statements, removed in release' },
    { case: 'Platform Specific Code', example: '#ifdef _WIN32 for Windows APIs vs #ifdef __linux__ for POSIX' },
    { case: 'Hardware Optimization', example: '#ifdef ARM_PROCESSOR for ARM-specific code' },
    { case: 'Feature Selection', example: '#define USE_OPENSSL - conditional library usage' },
    { case: 'API Versions', example: '#if API_VERSION >= 2 for backward compatibility' },
    { case: 'Compiler Specific Code', example: '#ifdef __GNUC__ for GCC-specific features' }
  ],

  features: [
    { feature: '#ifdef Checking', example: 'True if symbol is defined: #ifdef FEATURE enables feature if defined' },
    { feature: '#ifndef Checking', example: 'True if symbol NOT defined: #ifndef DEBUG removes code for release' },
    { feature: '#if Expression', example: 'Evaluate expression: #if MAX_SIZE > 1000 checks value' },
    { feature: '#elif Chains', example: 'Multiple conditions: #ifdef WIN #elif __linux__ #else' },
    { feature: 'Nesting', example: 'Conditional blocks can be nested: #ifdef A ... #ifdef B ... #endif #endif' },
    { feature: 'defined() Operator', example: '#if defined(__GNUC__) checks without ifdef' }
  ],

  tricks: [
    {
      trick: 'Use defined() operator for complex conditions',
      description: 'More flexible than #ifdef for combining multiple symbol checks',
      example: `// Simple approach:
#ifdef DEBUG
#ifdef VERBOSE
    printf("Verbose debug\\n");
#endif
#endif

// Better approach using defined():
#if defined(DEBUG) && defined(VERBOSE)
    printf("Verbose debug\\n");
#endif

// Even more readable:
#if defined(DEBUG)
    #if defined(VERBOSE)
        printf("Verbose debug\\n");
    #endif
#endif

// Most concise:
#if defined(DEBUG) && defined(VERBOSE)
    printf("Verbose debug\\n");
#elif defined(DEBUG)
    printf("Normal debug\\n");
#endif`
    },

    {
      trick: 'Platform detection using predefined macros',
      description: 'Compilers define symbols for platform detection automatically',
      example: `// Common predefined macros:
// _WIN32 or _WIN64 - Windows
// __linux__ - Linux
// __APPLE__ - macOS
// __unix__ - Unix-like
// _MSC_VER - Microsoft Visual C++
// __GNUC__ - GCC/Clang

#ifdef _WIN32
    #include <windows.h>
    void sleep_ms(int ms) { Sleep(ms); }
#elif __linux__
    #include <unistd.h>
    void sleep_ms(int ms) { usleep(ms * 1000); }
#else
    #error "Unsupported platform"
#endif

int main() {
    sleep_ms(1000);  // Works on any platform
    return 0;
}`
    },

    {
      trick: 'Use 1 or 0 for boolean-like feature flags',
      description: 'Safer than just checking if defined - allows explicit enable/disable',
      example: `// Bad - can't easily turn OFF
#define ENABLE_LOGGING  // Just existing

// Good - explicit value
#define ENABLE_LOGGING 1
#define ENABLE_CACHE 0

#if ENABLE_LOGGING
    printf("Log entry\\n");
#endif

#if ENABLE_CACHE
    use_cache();
#endif

// Compile-time decision making:
#if ENABLE_LOGGING && ENABLE_CACHE
    printf("Logging with cache\\n");
#elif ENABLE_LOGGING
    printf("Logging without cache\\n");
#endif`
    },

    {
      trick: 'Version detection for API compatibility',
      description: 'Conditional code based on library/API version',
      example: `#define API_VERSION 3

#if API_VERSION >= 3
    // Use new API
    new_api_function();
#elif API_VERSION >= 2
    // Use v2 API
    v2_function();
#else
    // Use legacy v1
    old_function();
#endif

// More realistic:
#define OPENSSL_VERSION 0x10100000L  // 1.1.0

#if OPENSSL_VERSION >= 0x10100000L
    // OpenSSL 1.1+
    ctx = EVP_MD_CTX_new();
#else
    // OpenSSL < 1.1
    EVP_MD_CTX_Init(&ctx);
#endif`
    },

    {
      trick: 'Debug vs Release builds with conditional code',
      description: 'Completely different code paths for debugging vs production',
      example: `#define DEBUG 1  // Set via: gcc -DDEBUG main.c

#if DEBUG
    #define LOG(msg) printf("[DEBUG] %s\\n", msg)
    #define ASSERT(cond) \\
        if (!(cond)) { \\
            printf("Assertion failed: " #cond "\\n"); \\
            abort(); \\
        }
#else
    #define LOG(msg)       // Empty macro
    #define ASSERT(cond)   // Empty macro
#endif

int divide(int a, int b) {
    LOG("divide called");
    ASSERT(b != 0);  // Only compiled in DEBUG
    return a / b;
}

// In debug: full logging and assertions
// In release: macros expand to nothing - zero overhead`
    }
  ],

  codeExamples: [
    {
      example: 'Example 1: Simple Debug Flag',
      code: `#include <stdio.h>

#define DEBUG 1

int main() {
    printf("=== Conditional Compilation ===\\n");
    
    #if DEBUG
        printf("DEBUG MODE: Full logging enabled\\n");
        printf("Building with debugging symbols\\n");
    #else
        printf("RELEASE MODE: Optimized build\\n");
    #endif
    
    printf("Program running...\\n");
    
    return 0;
}`,
      explanation: [
        '#define DEBUG 1 - Define debug symbol',
        '#if DEBUG - True since DEBUG is defined and equals 1',
        'Debug printf statements included in compilation',
        'Change to #define DEBUG 0 or remove to exclude debug code'
      ],
      output: `=== Conditional Compilation ===
DEBUG MODE: Full logging enabled
Building with debugging symbols
Program running...`
    },

    {
      example: 'Example 2: Platform-Specific Code',
      code: `#include <stdio.h>

#ifdef _WIN32
    #include <windows.h>
    #define PLATFORM "Windows"
    void wait_second() { Sleep(1000); }
#elif __linux__
    #include <unistd.h>
    #define PLATFORM "Linux"
    void wait_second() { sleep(1); }
#else
    #define PLATFORM "Unknown"
    void wait_second() { printf("Sleep not available\\n"); }
#endif

int main() {
    printf("=== Platform Detection ===\\n");
    printf("Running on: %s\\n", PLATFORM);
    
    printf("Waiting 1 second...\\n");
    wait_second();
    printf("Done!\\n");
    
    return 0;
}`,
      explanation: [
        '#ifdef _WIN32 - Windows platform check',
        '#elif __linux__ - Linux platform check',
        'Different implementations compiled for each platform',
        'Compiler predefined symbols enable platform detection'
      ],
      output: `=== Platform Detection ===
Running on: Linux (or Windows based on platform)
Waiting 1 second...
Done!`
    },

    {
      example: 'Example 3: Feature Toggles',
      code: `#include <stdio.h>

#define ENABLE_ADVANCED_MATH 1
#define ENABLE_CACHING 0
#define VERBOSE_OUTPUT 1

int calculate(int x, int y) {
    int result = x + y;
    
    #if ENABLE_ADVANCED_MATH
        result += (x * y) / 2;
    #endif
    
    return result;
}

void process_data(int val) {
    #if VERBOSE_OUTPUT
        printf("Processing value: %d\\n", val);
    #endif
    
    #if ENABLE_CACHING
        printf("Using cache\\n");
    #else
        printf("Computing fresh (no cache)\\n");
    #endif
    
    int result = calculate(val, 10);
    printf("Result: %d\\n", result);
}

int main() {
    printf("=== Feature Toggles ===\\n");
    printf("Advanced Math: %s\\n", ENABLE_ADVANCED_MATH ? "ON" : "OFF");
    printf("Caching: %s\\n", ENABLE_CACHING ? "ON" : "OFF");
    printf("Verbose: %s\\n\\n", VERBOSE_OUTPUT ? "ON" : "OFF");
    
    process_data(5);
    
    return 0;
}`,
      explanation: [
        'Feature flags control which code is compiled',
        'ENABLE_ADVANCED_MATH includes extra calculation',
        'VERBOSE_OUTPUT includes logging (compiled out when 0)',
        'Easy to enable/disable features by changing #define'
      ],
      output: `=== Feature Toggles ===
Advanced Math: ON
Caching: OFF
Verbose: ON

Processing value: 5
Computing fresh (no cache)
Result: 35`
    },

    {
      example: 'Example 4: Version-Based Conditionals',
      code: `#include <stdio.h>

#define API_VERSION 3

int main() {
    printf("=== API Version Compatibility ===\\n");
    printf("Compiled with API version: %d\\n\\n", API_VERSION);
    
    #if API_VERSION >= 3
        printf("Using API v3 features\\n");
        printf("- Async support\\n");
        printf("- Error callbacks\\n");
        printf("- Streaming\\n");
    #elif API_VERSION >= 2
        printf("Using API v2 features\\n");
        printf("- Basic async\\n");
        printf("- Callbacks\\n");
    #else
        printf("Using API v1 (legacy)\\n");
        printf("- Synchronous only\\n");
    #endif
    
    printf("\\nEdit API_VERSION and recompile for different versions\\n");
    
    return 0;
}`,
      explanation: [
        '#if API_VERSION >= 3 - Check version value',
        '#elif API_VERSION >= 2 - Different features per version',
        'Allows supporting multiple API versions in same codebase',
        'Compiler selects code path at compilation time'
      ],
      output: `=== API Version Compatibility ===
Compiled with API version: 3

Using API v3 features
- Async support
- Error callbacks
- Streaming

Edit API_VERSION and recompile for different versions`
    },

    {
      example: 'Example 5: Debug vs Release Build Optimization',
      code: `#include <stdio.h>
#include <stdlib.h>

#define DEBUG_BUILD 1

#if DEBUG_BUILD
    #define ASSERT(condition, message) \\
        if (!(condition)) { \\
            fprintf(stderr, "ASSERTION FAILURE: %s\\n", message); \\
            abort(); \\
        }
    
    #define DEBUG_LOG(fmt, ...) \\
        printf("[DEBUG] " fmt "\\n", ##__VA_ARGS__)
#else
    #define ASSERT(condition, message)  // Empty in release
    #define DEBUG_LOG(fmt, ...)         // Empty in release
#endif

int safe_divide(int a, int b) {
    ASSERT(b != 0, "Division by zero");
    DEBUG_LOG("Dividing %d by %d", a, b);
    return a / b;
}

int main() {
    printf("=== Debug vs Release ===\\n");
    
    #if DEBUG_BUILD
        printf("DEBUG BUILD - Full checking enabled\\n");
    #else
        printf("RELEASE BUILD - Optimized\\n");
    #endif
    
    DEBUG_LOG("Starting application");
    
    int result = safe_divide(10, 2);
    printf("10 / 2 = %d\\n", result);
    
    return 0;
}`,
      explanation: [
        'DEBUG_BUILD flag controls assertion/logging',
        'In debug: ASSERT checks conditions, logs output',
        'In release: Macros become empty - zero overhead',
        'Different binary for debug vs release (same source)'
      ],
      output: `=== Debug vs Release ===
DEBUG BUILD - Full checking enabled
[DEBUG] Starting application
[DEBUG] Dividing 10 by 2
10 / 2 = 5`
    }
  ],

  realWorldApplications: `Conditional compilation is essential in cross-platform development. Operating system kernels use extensive platform-specific code with conditionals - Linux has #ifdef CONFIG_* for kernel features. Embedded systems extensively use hardware-specific conditionals - ARM vs x86 code paths. Large libraries like OpenSSL support multiple API versions through conditionals for backward compatibility. Graphics drivers use extensive conditionals for different GPU architectures. Web servers like Apache have #ifdef directives for different HTTP protocols and features. Game engines use feature toggles for graphics quality settings and platform detection. Build systems rely on conditional compilation for debug/release and performance optimization. Understanding conditional compilation helps write portable, maintainable code that works across platforms and configurations without bloating binaries with unused code.`
};
