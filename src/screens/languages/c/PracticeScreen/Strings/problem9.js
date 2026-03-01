export const stringProblem9 = {
  id: 'string_compare',
  title: 'Problem 9: Compare Two Strings',
  description: 'Compare two strings without using strcmp() function',
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char str1[100], str2[100];
    int i = 0, equal = 1;
    
    printf("Enter first string: ");
    scanf("%99s", str1);
    printf("Enter second string: ");
    scanf("%99s", str2);
    
    if(strlen(str1) != strlen(str2)) {
        equal = 0;
    }
    else {
        while(str1[i] != '\\0') {
            if(str1[i] != str2[i]) {
                equal = 0;
                break;
            }
            i++;
        }
    }
    
    if(equal) {
        printf("Strings are equal\\n");
    }
    else {
        printf("Strings are not equal\\n");
    }
    
    return 0;
}`,
  stepByStep: [
    'Take two string inputs',
    'Check if lengths are equal',
    'Compare character by character',
    'If any character differs, mark as not equal',
    'Print comparison result'
  ],
  dryRun: [
    {
      input: 'str1="hello" str2="hello"',
      execution: [
        'Length check: 5 = 5 ✓',
        'i=0: h = h ✓',
        'i=1: e = e ✓',
        'i=2: l = l ✓',
        'i=3: l = l ✓',
        'i=4: o = o ✓'
      ],
      output: 'Strings are equal'
    }
  ],
  output: 'Comparison of two strings'
};
