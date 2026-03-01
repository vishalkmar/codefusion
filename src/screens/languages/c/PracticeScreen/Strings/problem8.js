export const stringProblem8 = {
  id: 'string_toggle_case',
  title: 'Problem 8: Toggle Character Case',
  description: 'Toggle each character case - uppercase to lowercase and vice versa',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str[100];
    int i = 0;
    
    printf("Enter a string: ");
    scanf("%[^\\n]", str);
    
    while(str[i] != '\\0') {
        if(str[i] >= 'A' && str[i] <= 'Z') {
            str[i] = str[i] + 32;
        }
        else if(str[i] >= 'a' && str[i] <= 'z') {
            str[i] = str[i] - 32;
        }
        i++;
    }
    
    printf("Toggled string: %s\\n", str);
    return 0;
}`,
  stepByStep: [
    'Take string input',
    'Iterate through each character',
    'If uppercase, convert to lowercase (+32)',
    'If lowercase, convert to uppercase (-32)',
    'Print toggled string'
  ],
  dryRun: [
    {
      input: 'HeLLo WoRLd',
      execution: [
        'H -> h',
        'e -> E',
        'L -> l',
        'L -> l',
        'o -> O',
        'W -> w',
        'o -> O',
        'R -> r',
        'L -> l',
        'd -> D'
      ],
      output: 'Toggled string: hEllO wOrLd'
    }
  ],
  output: 'Case toggled for each character'
};
