// Problem 10: Simple Game Menu

export const switchCaseProblem10 = {
  id: 'game_menu_selector',
  title: 'Problem 10: Game Mode Selector',
  description: 'Select and start different game modes using switch-case with nested logic',
  
  cProgram: `#include <stdio.h>

int main() {
    int gameMode, difficulty;
    
    printf("=== Welcome to Game Zone ===\\n");
    printf("1. Puzzle\\n");
    printf("2. Adventure\\n");
    printf("3. Racing\\n");
    printf("Select game mode: ");
    scanf("%d", &gameMode);
    
    switch(gameMode) {
        case 1:
            printf("Selected: Puzzle\\n");
            printf("Difficulty: 1-Easy  2-Medium  3-Hard\\n");
            printf("Choose: ");
            scanf("%d", &difficulty);
            switch(difficulty) {
                case 1:
                    printf("Starting Easy Puzzle Game...\\n");
                    printf("Level: Beginner\\n");
                    break;
                case 2:
                    printf("Starting Medium Puzzle Game...\\n");
                    printf("Level: Intermediate\\n");
                    break;
                case 3:
                    printf("Starting Hard Puzzle Game...\\n");
                    printf("Level: Expert\\n");
                    break;
                default:
                    printf("Invalid difficulty!\\n");
            }
            break;
        case 2:
            printf("Selected: Adventure\\n");
            printf("Starting Adventure Mode...\\n");
            printf("Good luck explorer!\\n");
            break;
        case 3:
            printf("Selected: Racing\\n");
            printf("Starting Racing Championship...\\n");
            printf("Get ready to race!\\n");
            break;
        default:
            printf("Invalid game mode!\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variables: gameMode, difficulty',
    'Step 3: Display game mode menu (Puzzle, Adventure, Racing)',
    'Step 4: Input game mode from user',
    'Step 5: Use outer switch-case for game mode:',
    '   - Case 1 (Puzzle): Show nested switch for difficulty',
    '   - Case 2 (Adventure): Start adventure mode',
    '   - Case 3 (Racing): Start racing mode',
    '   - Default: Invalid mode',
    'Step 6: For Puzzle, use nested switch for difficulty:',
    '   - Case 1: Easy level',
    '   - Case 2: Medium level',
    '   - Case 3: Hard level',
    'Step 7: Print appropriate messages',
    'Step 8: Return 0'
  ],

  dryRun: [
    {
      input: 'gameMode = 1, difficulty = 2',
      execution: [
        'Check: gameMode == 1? TRUE',
        'Execute case 1:',
        'Print Selected: Puzzle',
        'Input difficulty = 2',
        'Check nested switch: difficulty == 2? TRUE',
        'Print: Starting Medium Puzzle Game'
      ],
      output: 'Selected: Puzzle\nStarting Medium Puzzle Game...\nLevel: Intermediate'
    },
    {
      input: 'gameMode = 2',
      execution: [
        'Check: gameMode == 1? FALSE',
        'Check: gameMode == 2? TRUE',
        'Execute case 2:',
        'Print: Adventure mode messages'
      ],
      output: 'Selected: Adventure\nStarting Adventure Mode...\nGood luck explorer!'
    }
  ],

  output: `=== Welcome to Game Zone ===
1. Puzzle
2. Adventure
3. Racing
Select game mode: 1
Selected: Puzzle
Difficulty: 1-Easy  2-Medium  3-Hard
Choose: 2
Starting Medium Puzzle Game...
Level: Intermediate`
};
