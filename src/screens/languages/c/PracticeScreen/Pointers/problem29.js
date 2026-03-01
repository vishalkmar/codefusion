export const pointerProblem29 = {
  id: 'find_char_in_string',
  title: 'Problem 29: Find First Occurrence of Character',
  description: 'Find first character in string and return pointer',
  cProgram: `#include <stdio.h>
char* findChar(char *str, char ch) {
    while(*str != '\\0') {
        if(*str == ch)
            return str;
        str++;
    }
    return NULL;
}
int main() {
    char str[] = "Programming";
    char search = 'a';
    char *result = findChar(str, search);
    if(result != NULL)
        printf("Found '%c' at position: %ld\\n", search, result - str);
    else
        printf("Character not found\\n");
    return 0;
}`,
  stepByStep: ['Create function returning char pointer', 'Loop through string', 'Compare each character', 'Return pointer when found or NULL'],
  dryRun: [{input: 'No input', execution: ['Search for "a" in "Programming"', 'Found at index 5'], output: 'Found \'a\' at position: 5'}],
  output: 'Character position'
};
