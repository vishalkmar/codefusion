export const PowershellLanguageData = {
  learn: {
    chapters: [
      {
        title: "PowerShell Fundamentals",
        description: "Learn PowerShell syntax, variables, and cmdlets.",
        topics: [
          {
            name: "Variables and Types",
            content: "Create variables with $name. Use $name = 'value' for assignment. PowerShell is case-insensitive for cmdlets. Type: [Type]$var enforces type. Example: [int]$age = 25."
          },
          {
            name: "Cmdlets and Functions",
            content: "Cmdlets follow Verb-Noun pattern: Get-Process, Set-Location. Pipe | chains cmdlets: Get-Process | Where-Object. Get-Help shows cmdlet help: Get-Help Get-Process -Full."
          },
          {
            name: "String Interpolation",
            content: "Use double quotes for interpolation: \"Hello $name\". Use single quotes for literal strings. Format strings: \"Name: {0}\" -f \"John\". Use backtick for escaping: `$"
          }
        ]
      },
      {
        title: "Operators and Conditionals",
        description: "Learn operators, comparison, and conditional statements in PowerShell.",
        topics: [
          {
            name: "Comparison Operators",
            content: "PowerShell uses -eq, -ne, -lt, -gt, -le, -ge. String: -like (wildcards), -match (regex). Logical: -and, -or, -not. Example: if ($age -gt 18) { write-host 'Adult' }"
          },
          {
            name: "Conditional Statements",
            content: "if ... elseif ... else ... Structure: if (condition) { } elseif (condition) { } else { }. switch for multiple options: switch ($var) { 'case1' { } }"
          },
          {
            name: "Operators",
            content: "Arithmetic: +, -, *, /, %. String concatenation: +. Array: +, -contains, -join. Range: 1..10. Comparison is case-insensitive by default for strings."
          }
        ]
      },
      {
        title: "Functions, Arrays, and Loops",
        description: "Write functions, work with arrays, and use loops in PowerShell.",
        topics: [
          {
            name: "Function Definition",
            content: "function FunctionName { param(param1, param2) ... }. Parameters with types: function Func([int]$num, [string]$text). return or pipeline output. Example: function Greet { param([string]$name) \"Hello, $name\" }"
          },
          {
            name: "Arrays and Collections",
            content: "$array = @(1, 2, 3) creates array. $array[0] accesses first element. @() creates empty array. hashtable: @{key='value'; key2='value2'}. Access with $hash['key'] or $hash.key"
          },
          {
            name: "Loops",
            content: "for ($i = 0; $i -lt 10; $i++) { }. foreach ($item in $array) { }. while (condition) { }. do { } while (condition). ForEach-Object cmdlet for pipeline: Get-Process | ForEach-Object { }"
          }
        ]
      }
    ]
  },
  practice: {
    chapters: [
      {
        title: "PowerShell Basics",
        description: "Test your knowledge of PowerShell fundamentals.",
        questions: [
          {
            question: "What symbol denotes a variable in PowerShell?",
            answer: "$ (dollar sign)",
            explanation: "$variable is how to reference a variable's value. $name = 'John' creates a variable."
          },
          {
            question: "What pattern do PowerShell cmdlets follow?",
            answer: "Verb-Noun",
            explanation: "Examples: Get-Process, Set-Location, New-Item. This makes cmdlets discoverable and consistent."
          },
          {
            question: "What symbol pipes output between cmdlets in PowerShell?",
            answer: "| (pipe)",
            explanation: "Get-Process | Select-Object Name passes each process object to Select-Object."
          }
        ]
      },
      {
        title: "Operators and Control Flow",
        description: "Practice conditional logic and operators in PowerShell.",
        questions: [
          {
            question: "What comparison operator tests equality in PowerShell?",
            answer: "-eq",
            explanation: "PowerShell uses -eq (equals), -ne (not equals), -lt (less than), -gt (greater than)."
          },
          {
            question: "How do you write an if statement in PowerShell?",
            answer: "if (condition) { statements }",
            explanation: "Example: if ($age -gt 18) { write-host 'Adult' }"
          },
          {
            question: "What is the case-sensitive comparison operator in PowerShell?",
            answer: "-ceq (or -cne, -clt, etc.)",
            explanation: "Prefix with 'c' for case-sensitive comparison: 'ABC' -ceq 'abc' is false."
          }
        ]
      },
      {
        title: "Functions and Collections",
        description: "Test understanding of functions and data structures.",
        questions: [
          {
            question: "How do you define a function in PowerShell?",
            answer: "function FunctionName { ... }",
            explanation: "Parameters use param() block: function Greet { param([string]$name) ... }"
          },
          {
            question: "How do you create an array in PowerShell?",
            answer: "@(element1, element2, element3)",
            explanation: "$array = @(1, 2, 3) creates an array. Single element: @(value) forces array type."
          },
          {
            question: "What cmdlet iterates with piped objects in PowerShell?",
            answer: "ForEach-Object",
            explanation: "Get-Process | ForEach-Object { $_.Name } processes each object in the pipeline."
          }
        ]
      }
    ]
  }
};
