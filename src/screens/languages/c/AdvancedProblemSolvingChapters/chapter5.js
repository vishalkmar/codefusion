// Chapter 5: Mini Projects - Ideas, Learning Outcomes, Implementation Paths

export const advancedChapter5 = {
  id: 'mini_projects',
  title: 'Chapter 5: Mini Projects - Problem-Solving Through Project-Based Learning',
  info: `Mini projects apply all previous concepts: bit manipulation, sorting, searching, patterns. They bridge gap between exercises and real applications.

WHY PROJECT-BASED LEARNING:

Motivation: Tangible outcome vs abstract concepts
Integration: Combines multiple concepts (sorting + bit manipulation)
Problem-Solving: Think like engineer, not just coder
Portfolio: Real projects to show employers
Debugging: Real-world issues (edge cases, performance)

PROJECT SELECTION CRITERIA:

Scope: Should take 2-4 hours for learning goal
Complexity: Uses multiple concepts learned
Real-world: Solves actual problem or game mechanic
Extensible: Can add features incrementally
Testing: Easy to verify correctness

DIFFICULTY PROGRESSION:

BEGINNER: Single concept, limited scope
- Example: Simple game, basic data structure

INTERMEDIATE: Multiple concepts, moderate scope
- Example: Data analysis tool, algorithm visualization

ADVANCED: Complex integration, optimization focus
- Example: Game with AI, data compression, system simulator

PROJECT STRUCTURE (for any project):

1. REQUIREMENTS: What should it do?
2. DESIGN: High-level approach
3. IMPLEMENTATION: Code structure
4. TESTING: Verify correctness
5. OPTIMIZATION: Make it faster/better
6. EXTENSION: Add features`,

  useCases: [
    { case: 'Interview Preparation', example: 'Showcase practical problem-solving ability' },
    { case: 'Portfolio Building', example: 'Real projects demonstrate learning' },
    { case: 'Concept Integration', example: 'Practice combining learned topics' },
    { case: 'Debugging Skills', example: 'Find and fix bugs in larger codebase' },
    { case: 'Performance Tuning', example: 'Optimize for speed/memory' },
    { case: 'Problem Decomposition', example: 'Break complex problems into parts' }
  ],

  features: [
    { feature: 'Game Projects', example: 'Interactive: number guessing, hangman, tic-tac-toe' },
    { feature: 'Data Projects', example: 'Process data: sorting, searching, statistics' },
    { feature: 'System Projects', example: 'Build tools: password manager, todo list' },
    { feature: 'Simulation', example: 'Model real systems: traffic, particles, collision' },
    { feature: 'Algorithm Projects', example: 'Implement: maze solver, pathfinding' },
    { feature: 'Visualization', example: 'Display with text: graphs, sorting animation' }
  ],

  tricks: [
    {
      trick: 'Start with requirements document, then design, THEN code',
      description: 'Most common beginner mistake: jump straight to coding',
      example: `BAD APPROACH (Fails halfway):
"Let me build a game..."
*starts coding immediately*
*realizes halfway through no clear structure*
*code becomes messy, hard to fix*

GOOD APPROACH (Plan first):
1. REQUIREMENTS
   - What is the game?
   - What are the rules?
   - Win/lose conditions?

2. DATA STRUCTURES
   - What data do I need to track?
   - Board representation?
   - Player state?

3. FUNCTIONS
   - Setup/initialization?
   - Game loop?
   - Input handling?
   - Logic/AI?
   - Display/output?

4. THEN CODE
   - Implement each function
   - Test as you go

5. OPTIMIZE
   - Make faster?
   - Cleaner code?
   - Better structure?

Real example - Tic-Tac-Toe:

REQUIREMENTS:
- 3x3 board
- Human vs Computer
- Human is X, Computer is O
- Win: three in a row (horizontal, vertical, diagonal)
- Lose: computer wins
- Draw: all squares filled, no winner

DATA STRUCTURES:
- board[3][3] = grid
  Possible values: 0 (empty), X (human), O (computer)
- current_turn = whose turn?

FUNCTIONS:
- print_board() - display board
- is_valid_move(row, col) - check if spot empty
- make_move(row, col, player) - place move
- check_winner() - did someone win?
- get_computer_move() - AI logic
- evaluate_position() - score board for AI
- game_loop() - repeatedly play turns until game over

THEN CODE each function and test`
    },

    {
      trick: 'Use modular approach: separate game logic from display',
      description: 'Core logic independent of output format',
      example: `BAD (Tightly coupled):
function play_game() {
    printf("Welcome to game\\n");
    int board[3][3];
    printf("Enter move: ");
    scanf("%d %d", &row, &col);
    board[row][col] = PLAYER;
    printf("Board:\\n");
    print_board(board);  // Display mixed with logic
    // ...calculation mixed with printf
}

GOOD (Separated concerns):
// PURE GAME LOGIC (no printf)
typedef struct {
    int board[3][3];
    int current_player;
    int game_state;  // PLAYING, WON, LOST, DRAW
} GameState;

GameState initialize_game() { ... }
int make_move(GameState *state, int row, int col) { ... }
int check_winner(GameState *state) { ... }
struct Move get_computer_move(GameState *state) { ... }

// DISPLAY LAYER (uses game logic)
void display_game(GameState *state) {
    printf("Board:\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%c ", state->board[i][j]);
        }
        printf("\\n");
    }
}

void run_game() {
    GameState state = initialize_game();
    while (state.game_state == PLAYING) {
        display_game(&state);
        int move_row, move_col;
        printf("Your move: ");
        scanf("%d %d", &move_row, &move_col);
        make_move(&state, move_row, move_col);
        // ...
    }
}

ADVANTAGE: Can swap display (text → GUI → web) without changing game logic!`
    },

    {
      trick: 'Add AI using minimax or heuristic scoring',
      description: 'AI evaluation function determines "best" move',
      example: `SIMPLE AI (1 level thinking):
// Evaluate how good a position is for computer
int evaluate_board(int board[3][3]) {
    // Win = +10, Lose = -10, Other = +/- based on center control
    if (computer_won(board)) return 10;
    if (human_won(board)) return -10;
    if (board_full(board)) return 0;
    
    // Prefer center over edges
    int score = 0;
    if (board[1][1] == COMPUTER) score += 3;  // Center
    if (board[1][1] == HUMAN) score -= 3;
    
    // Prefer corners over edges
    for (int i = 0; i < 3; i += 2) {
        for (int j = 0; j < 3; j += 2) {
            if (board[i][j] == COMPUTER) score += 1;
            if (board[i][j] == HUMAN) score -= 1;
        }
    }
    return score;
}

// Choose move with highest score
struct Move get_ai_move(int board[3][3]) {
    int best_score = -1000;
    struct Move best_move = {-1, -1};
    
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            if (board[i][j] == EMPTY) {
                board[i][j] = COMPUTER;
                int score = evaluate_board(board);
                board[i][j] = EMPTY;
                
                if (score > best_score) {
                    best_score = score;
                    best_move.row = i;
                    best_move.col = j;
                }
            }
        }
    }
    return best_move;
}

ADVANCED AI (Multiple levels):
// Minimax with recursion (looks ahead)
int minimax(int board[3][3], int depth, int is_maximizing) {
    int result = check_terminal(board);
    if (result != CONTINUE) {
        if (result == COMPUTER_WON) return 10 - depth;
        if (result == HUMAN_WON) return -10 + depth;
        return 0;
    }
    
    if (is_maximizing) {  // Computer turn
        int best = -1000;
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                if (board[i][j] == EMPTY) {
                    board[i][j] = COMPUTER;
                    best = max(best, minimax(board, depth+1, 0));
                    board[i][j] = EMPTY;
                }
            }
        }
        return best;
    } else {  // Human turn
        int best = 1000;
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                if (board[i][j] == EMPTY) {
                    board[i][j] = HUMAN;
                    best = min(best, minimax(board, depth+1, 1));
                    board[i][j] = EMPTY;
                }
            }
        }
        return best;
    }
}

Larger games use alpha-beta pruning optimization`
    }
  ],

  codeExamples: [
    {
      example: 'Project 1: Number Guessing Game (BEGINNER)',
      code: `// Number Guessing Game
// Concept: Randomness, loops, conditionals, game state
//
// REQUIREMENTS:
// - Computer picks random 1-100
// - Player guesses
// - Feedback: too high, too low, correct
// - Track attempts
// - Play again option
//
// LEARNING: User interaction loop, game state, difficulty feedback

#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main() {
    srand(time(NULL));
    int play_again = 1;
    
    while (play_again) {
        printf("\\n=== Number Guessing Game ===\\n");
        int secret = rand() % 100 + 1;  // 1-100
        int guess = -1, attempts = 0;
        
        printf("I'm thinking of a number 1-100...\\n");
        
        while (guess != secret) {
            printf("Guess: ");
            scanf("%d", &guess);
            attempts++;
            
            if (guess < secret) {
                printf("Too low!\\n");
            } else if (guess > secret) {
                printf("Too high!\\n");
            } else {
                printf("Correct! You won in %d attempts!\\n", attempts);
            }
        }
        
        printf("Play again? (1=yes, 0=no): ");
        scanf("%d", &play_again);
    }
    
    printf("Thanks for playing!\\n");
    return 0;
}`,
      explanation: [
        'CONCEPTS: random(), loops, conditionals',
        'SKILLS: game loop, state management, user feedback',
        'EXTENSION: difficulty levels, hints, leaderboard',
        'TIME: ~1 hour to implement'
      ]
    },

    {
      example: 'Project 2: Sorting Visualizer (INTERMEDIATE)',
      code: `// Sorting Visualizer
// Show different sorting algorithms step-by-step
//
// REQUIREMENTS:
// - Generate random array
// - Display array
// - Show sorting steps (slow visualization)
// - Compare algorithms
// - Count comparisons/swaps
//
// LEARNING: Algorithm visualization, performance comparison, UI

#include <stdio.h>

void display_array(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < arr[i]; j++) printf("█");
        printf(" %d\\n", arr[i]);
    }
    printf("\\n");
}

void bubble_sort_visualize(int arr[], int n) {
    printf("\\n=== BUBBLE SORT ===\\n");
    int comps = 0, swaps = 0;
    
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            comps++;
            if (arr[j] > arr[j+1]) {
                int tmp = arr[j]; arr[j] = arr[j+1]; arr[j+1] = tmp;
                swaps++;
            }
        }
        printf("Pass %d:\\n", i + 1);
        display_array(arr, n);
    }
    printf("Comparisons: %d, Swaps: %d\\n", comps, swaps);
}

int main() {
    int arr[] = {5, 2, 8, 1, 9, 3};
    int n = 6;
    
    printf("Original array:\\n");
    display_array(arr, n);
    
    bubble_sort_visualize(arr, n);
    
    return 0;
}`,
      explanation: [
        'CONCEPTS: sorting, visualization, performance metrics',
        'SKILLS: multiple algorithms, comparison, analysis',
        'EXTENSION: more sorts (insertion, selection), speed comparison',
        'TIME: ~2 hours for full project'
      ]
    },

    {
      example: 'Project 3: Simple Tic-Tac-Toe (INTERMEDIATE)',
      code: `// Tic-Tac-Toe Game with AI
// Human vs Computer, AI uses heuristics
//
// REQUIREMENTS:
// - 3x3 board
// - Human (X), Computer (O)
// - Win detection
// - Computer AI (smart moves)
// - Display board
//
// LEARNING: Game state, AI, strategic thinking

#include <stdio.h>
#include <string.h>

#define EMPTY 0
#define HUMAN 1
#define COMPUTER 2

void display_board(int board[3][3]) {
    printf("\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            if (board[i][j] == EMPTY) printf("%d ", i*3 + j + 1);
            else if (board[i][j] == HUMAN) printf("X ");
            else printf("O ");
        }
        printf("\\n");
    }
}

int check_winner(int board[3][3]) {
    // Check rows, columns, diagonals
    for (int i = 0; i < 3; i++) {
        if (board[i][0] && board[i][0] == board[i][1] && board[i][1] == board[i][2])
            return board[i][0];
    }
    // ... similar checks for columns and diagonals
    return 0;
}

void get_ai_move(int board[3][3]) {
    // Check if can win
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            if (board[i][j] == EMPTY) {
                board[i][j] = COMPUTER;
                if (check_winner(board) == COMPUTER) return;
                board[i][j] = EMPTY;
            }
        }
    }
    // Block human from winning
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            if (board[i][j] == EMPTY) {
                board[i][j] = HUMAN;
                if (check_winner(board) == HUMAN) {
                    board[i][j] = COMPUTER;
                    return;
                }
                board[i][j] = EMPTY;
            }
        }
    }
    // Take center if available
    if (board[1][1] == EMPTY) board[1][1] = COMPUTER;
    else {  // Take any empty spot
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                if (board[i][j] == EMPTY) {
                    board[i][j] = COMPUTER;
                    return;
                }
            }
        }
    }
}

int main() {
    int board[3][3] = {0};
    
    while (1) {
        display_board(board);
        
        // Human move
        int move;
        printf("Your move (1-9): ");
        scanf("%d", &move);
        board[(move-1)/3][(move-1)%3] = HUMAN;
        
        if (check_winner(board) == HUMAN) {
            display_board(board);
            printf("You won!\\n");
            break;
        }
        
        // Computer move
        get_ai_move(board);
        
        if (check_winner(board) == COMPUTER) {
            display_board(board);
            printf("Computer won!\\n");
            break;
        }
    }
    
    return 0;
}`,
      explanation: [
        'CONCEPTS: game state, win detection, AI strategy',
        'SKILLS: game loop, data structures, decision logic',
        'EXTENSION: difficulty levels, minimax AI, network play',
        'TIME: ~2-3 hours'
      ]
    },

    {
      example: 'Project 4: Hangman Game (INTERMEDIATE)',
      code: `// Hangman Game
// Guess letters to find hidden word
//
// REQUIREMENTS:
// - Random word selection
// - Display guessed word with blanks
// - Track wrong guesses
// - Win/lose conditions
// - Hangman figure display
//
// LEARNING: String manipulation, game state, loop control

#include <stdio.h>
#include <string.h>
#include <ctype.h>

void display_hangman(int wrong) {
    const char *stages[] = {
        "  +---+\\n  |   |\\n      |\\n      |\\n      |\\n      |\\n=========",
        "  +---+\\n  |   |\\n  O   |\\n      |\\n      |\\n      |\\n=========",
        "  +---+\\n  |   |\\n  O   |\\n  |   |\\n      |\\n      |\\n=========",
        "  +---+\\n  |   |\\n  O   |\\n /|   |\\n      |\\n      |\\n=========",
        "  +---+\\n  |   |\\n  O   |\\n /|\\\\  |\\n      |\\n      |\\n=========",
        "  +---+\\n  |   |\\n  O   |\\n /|\\\\  |\\n /    |\\n      |\\n=========",
        "  +---+\\n  |   |\\n  O   |\\n /|\\\\  |\\n / \\\\  |\\n      |\\n========="
    };
    printf("%s\\n", stages[wrong]);
}

int main() {
    char words[][20] = {"programming", "algorithm", "computer", "hangman"};
    char *word = words[rand() % 4];
    int word_len = strlen(word);
    
    char guessed[26] = {0};
    char display[word_len + 1];
    strcpy(display, word);
    for (int i = 0; i < word_len; i++) display[i] = '_';
    display[word_len] = '\\0';
    
    int wrong = 0;
    
    while (wrong < 6) {
        display_hangman(wrong);
        printf("Word: %s\\n", display);
        printf("Wrong: %d/6\\n", wrong);
        printf("Guess: ");
        char guess;
        scanf("%c", &guess);
        guess = tolower(guess);
        
        if (strchr(guessed, guess)) {
            printf("Already guessed!\\n");
            continue;
        }
        guessed[strlen(guessed)] = guess;
        
        int found = 0;
        for (int i = 0; i < word_len; i++) {
            if (word[i] == guess) {
                display[i] = guess;
                found = 1;
            }
        }
        
        if (!found) wrong++;
        if (strcmp(display, word) == 0) {
            printf("You win! Word: %s\\n", word);
            break;
        }
    }
    
    if (wrong == 6) {
        printf("Game over. Word was: %s\\n", word);
    }
    
    return 0;
}`,
      explanation: [
        'CONCEPTS: strings, arrays, game states',
        'SKILLS: hidden word tracking, letter matching',
        'EXTENSION: difficulty levels, hints/word categories',
        'TIME: ~2-3 hours'
      ]
    },

    {
      example: 'Project 5: Data Analysis Tool (ADVANCED)',
      code: `// Data Analysis Tool
// Read data, sort, search, calculate statistics
//
// REQUIREMENTS:
// - Read student data (name, scores)
// - Sort by score/name
// - Search for student
// - Calculate average/median/max/min
// - Generate report
//
// LEARNING: Data structures, file I/O, algorithms, reporting

#include <stdio.h>
#include <string.h>

typedef struct {
    char name[50];
    int score;
} Student;

void display_students(Student *students, int n) {
    printf("\\nStudent List:\\n");
    for (int i = 0; i < n; i++) {
        printf("%d. %s - %d\\n", i+1, students[i].name, students[i].score);
    }
}

void sort_by_score(Student *students, int n) {
    for (int i = 0; i < n-1; i++) {
        for (int j = 0; j < n-1-i; j++) {
            if (students[j].score < students[j+1].score) {
                Student tmp = students[j];
                students[j] = students[j+1];
                students[j+1] = tmp;
            }
        }
    }
}

void generate_report(Student *students, int n) {
    int sum = 0, max = 0, min = 100;
    for (int i = 0; i < n; i++) {
        sum += students[i].score;
        if (students[i].score > max) max = students[i].score;
        if (students[i].score < min) min = students[i].score;
    }
    
    printf("\\n=== REPORT ===\\n");
    printf("Total Students: %d\\n", n);
    printf("Average Score: %.1f\\n", (float)sum / n);
    printf("Highest Score: %d\\n", max);
    printf("Lowest Score: %d\\n", min);
}

int main() {
    Student students[] = {
        {"Alice", 95},
        {"Bob", 87},
        {"Charlie", 92},
        {"Diana", 88},
        {"Eve", 95}
    };
    int n = 5;
    
    // Unsorted display
    printf("Original Order:\\n");
    display_students(students, n);
    
    // Sort and display
    sort_by_score(students, n);
    printf("\\nSorted by Score (Highest First):\\n");
    display_students(students, n);
    
    // Generate report
    generate_report(students, n);
    
    return 0;
}`,
      explanation: [
        'CONCEPTS: structs, sorting, statistics',
        'SKILLS: data organization, algorithm application',
        'EXTENSION: file I/O, database, graphing results',
        'TIME: ~3-4 hours'
      ]
    },

    {
      example: 'Project Ideas (Descriptions) - Choose and Build',
      code: `PROJECT IDEA LIST:

BEGINNER (1-2 hours):
1. Temperature Converter - Convert C to F, F to C
   Skills: Simple math, user input
   Extension: Add more unit conversions

2. Simple Calculator - Basic arithmetic operations
   Skills: Switch/case, operator handling
   Extension: History, advanced functions (sin, cos, sqrt)

3. Dice Roller - Simulate rolling dice multiple times
   Skills: Random numbers, counting
   Extension: Probability calculator, game simulation

INTERMEDIATE (2-4 hours):
4. Password Manager - Store/verify passwords (with encryption)
   Skills: File I/O, arrays, string operations
   Extension: Encryption, master password, categories

5. Todo List - Create, update, mark complete, save
   Skills: Dynamic arrays/structs, file I/O
   Extension: Categories, priorities, due dates, database

6. Rock-Paper-Scissors - Against computer AI
   Skills: Game logic, randomness, state management
   Extension: Statistics tracking, difficulty levels

7. Library Management - Add/remove/search books
   Skills: Struct arrays, search, file I/O
   Extension: Checkout system, user accounts, recommendations

ADVANCED (4+ hours):
8. Maze Solver - Generate maze, find path using algorithms
   Skills: 2D arrays, recursion, pathfinding (BFS/DFS)
   Extension: Different maze types, visualization, animation

9. Bank System - Account creation, transactions, interest
   Skills: Structs, file I/O, data validation
   Extension: Multiple users, investment simulation, reports

10. Quiz Game - Multiple choice, scoring, difficulty levels
    Skills: File I/O, scoring system, state management
    Extension: Question categories, leaderboard, dynamic difficulty

SELECTION TIPS:
- Choose based on interest (more fun = more motivation)
- Start with beginner, work up to advanced
- Pick projects that combine 2-3 learned concepts
- Focus on completing 1-2 projects well vs many half-done
- Use projects for portfolio

BUILDING WORKFLOW:
1. Choose project
2. Write requirements document
3. Design data structures and functions
4. Implement core logic (ignore display first)
5. Add display/interface
6. Test thoroughly
7. Optimize if needed
8. Document code
9. Add extensions`,
      explanation: [
        'PROJECT-BASED LEARNING: Best way to solidify concepts',
        'PORTFOLIO VALUE: Real projects for interviews/hiring',
        'EXTENSIBILITY: Start simple, add features gradually',
        'SELECTION: Pick what interests you most',
        'PROGRESSION: Beginner → Intermediate → Advanced'
      ]
    }
  ],

  realWorldApplications: `Project-based learning is how professionals actually work. Real jobs aren't "sort this array" - they're "build a system that manages inventory and generates reports." The techniques here appear in: mobile apps (game development), web backends (data processing), system tools (file management), AI (training loops), graphics (rendering), databases (indexing), and more. Companies hire based on portfolio - actual projects you've built. Understanding how to break down "build a game" into "design game state, implement rules, add AI, create UI" is crucial software engineering thinking. Open-source projects use this structure: requirements, design, implementation, testing. The ability to take a vague requirement and deliver a working solution is what separates junior from senior developers. These mini-projects teach that process at manageable scale. Building 2-3 real projects teaches more than solving 100 exercise problems. That's why serious developers have GitHub portfolios with actual projects, not just code snippets.`
};
