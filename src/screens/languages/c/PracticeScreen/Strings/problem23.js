export const stringProblem23 = {
  id: 'check_substring',
  title: 'Problem 23: Check if Substring Exists',
  description: 'Check if one string is a substring of another',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str[100], substring[100];
    int i, j, found = 0;
    
    printf("Enter main string: ");
    scanf("%99s", str);
    printf("Enter substring to find: ");
    scanf("%99s", substring);
    
    for(i = 0; str[i] != '\\0'; i++) {
        j = 0;
        while(str[i+j] == substring[j] && substring[j] != '\\0') {
            j++;
        }
        if(substring[j] == '\\0') {
            found = 1;
            break;
        }
    }
    
    if(found) {
        printf("Substring found at position %d\\n", i);
    }
    else {
        printf("Substring not found\\n");
    }
    
    return 0;
}`,
  stepByStep: [
    'Take main string and pattern',
    'Iterate through main string',
    'For each position, check if pattern matches',
    'Compare characters sequentially',
    'If full pattern matches, record position',
    'Print found position or not found'
  ],
  dryRun: [
    {
      input: 'str="programming" substr="gram"',
      execution: [
        'i=0: p != p... no match',
        '... continue',
        'i=8: g=g, r=r, a=a, m=m ✓',
        'Position 8 found'
      ],
      output: 'Substring found at position 8'
    }
  ],
  output: 'Substring search result'
};
