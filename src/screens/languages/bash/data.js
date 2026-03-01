export const BashLanguageData = {
  learn: {
    chapters: [
      {
        title: "Bash Basics",
        description: "Learn Bash scripting fundamentals and shell commands.",
        topics: [
          {
            name: "Variables and Syntax",
            content: "Create variables with name=value (no spaces around =). Access with $name or ${name}. Use double quotes for interpolation, single quotes for literal strings. Example: greeting='Hello'; echo $greeting"
          },
          {
            name: "Environment Variables",
            content: "System variables like $PATH, $HOME, $USER are pre-defined. export NAME=value creates environment variables accessible to child processes. Use env or printenv to list all environment variables."
          },
          {
            name: "Input and Output",
            content: "echo displays text. read variable reads user input. Redirection: > writes to file, >> appends, < reads from file. Pipe | passes output to next command: command1 | command2"
          }
        ]
      },
      {
        title: "Functions, Arguments, and Control Flow",
        description: "Write bash functions and handle conditional logic.",
        topics: [
          {
            name: "Functions",
            content: "Define with function name { } or name() { }. Access arguments with $1, $2, $@, $#. $0 is script name. Return values with return or echo. Example: function greet { echo 'Hello '\"$1\"; }"
          },
          {
            name: "Conditional Statements",
            content: "Use if [ condition ]; then ... fi. Conditions: [ -f file ], [ -d dir ], [ $a -eq $b ], [ $str = 'text' ]. Use && and || for logical operators."
          },
          {
            name: "Loops",
            content: "for loop: for var in list; do statements; done. while loop: while condition; do statements; done. until: opposite of while. break and continue work as expected."
          }
        ]
      },
      {
        title: "Text Processing and Advanced Features",
        description: "Process text and use advanced Bash features.",
        topics: [
          {
            name: "Pattern Matching and Globbing",
            content: "* matches any characters, ? matches single character, [abc] matches any in set. Use case for pattern matching: case $var in pattern) statements;; esac"
          },
          {
            name: "Text Processing",
            content: "grep searches text: grep 'pattern' file. sed edits: sed 's/old/new/' file. awk processes: awk '{print $1}' file. cut extracts columns: cut -d',' -f1 file"
          },
          {
            name: "Command Substitution",
            content: "Execute and use output with $(command) or `command`. Example: files=$(ls) stores file list. Using backticks is deprecated in favor of $()"
          }
        ]
      }
    ]
  },
  practice: {
    chapters: [
      {
        title: "Bash Basics Quiz",
        description: "Test your knowledge of Bash syntax and commands.",
        questions: [
          {
            question: "How do you assign a value to a variable in Bash?",
            answer: "name=value",
            explanation: "Variable assignment uses = with no spaces: x=5. Access with $x or ${x}."
          },
          {
            question: "What is the difference between single and double quotes in Bash?",
            answer: "Single quotes are literal, double quotes allow variable expansion",
            explanation: "echo '$var' prints $var literally, echo \"$var\" prints the variable's value."
          },
          {
            question: "What symbol sends output from one command to another?",
            answer: "| (pipe)",
            explanation: "The pipe operator | connects commands: ls | grep 'pattern' passes ls output to grep."
          }
        ]
      },
      {
        title: "Functions and Control Flow",
        description: "Practice writing Bash functions and control structures.",
        questions: [
          {
            question: "How do you access arguments passed to a Bash function?",
            answer: "$1, $2, $@, etc.",
            explanation: "$1 is first argument, $2 is second, $@ is all arguments, $# is argument count."
          },
          {
            question: "What is the syntax for an if statement in Bash?",
            answer: "if [ condition ]; then ... fi",
            explanation: "Semicolon is needed after condition. Condition goes in square brackets with spaces."
          },
          {
            question: "How do you test if a file exists in Bash?",
            answer: "[ -f filename ]",
            explanation: "[ -f file ] tests if file exists, [ -d dir ] tests for directory, [ -z var ] tests if empty."
          }
        ]
      },
      {
        title: "Text Processing and Patterns",
        description: "Test understanding of text processing and pattern matching.",
        questions: [
          {
            question: "What command searches for patterns in files?",
            answer: "grep",
            explanation: "grep 'pattern' file searches for lines matching pattern. -n shows line numbers, -i ignores case."
          },
          {
            question: "What does * represent in Bash globbing?",
            answer: "Any sequence of characters (wildcard)",
            explanation: "* matches zero or more characters: *.txt matches all .txt files. ? matches single character."
          },
          {
            question: "How do you capture command output in a variable?",
            answer: "Using $(command) or `command`",
            explanation: "Variable=$(ls) stores ls output. $() syntax is modern and preferred over backticks."
          }
        ]
      }
    ]
  }
};
