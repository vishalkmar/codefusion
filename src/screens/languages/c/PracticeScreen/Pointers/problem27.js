export const pointerProblem27 = {
  id: 'reverse_string',
  title: 'Problem 27: Reverse a String Using Pointers',
  description: 'Reverse a string using pointers',
  cProgram: `#include <stdio.h>
void reverseString(char *str) {
    char *start = str;
    char *end = str;
    while(*end != '\\0') end++;
    end--;
    while(start < end) {
        char temp = *start;
        *start = *end;
        *end = temp;
        start++;
        end--;
    }
}
int main() {
    char str[] = "Hello";
    printf("Original: %s\\n", str);
    reverseString(str);
    printf("Reversed: %s\\n", str);
    return 0;
}`,
  stepByStep: ['Create pointers at start and end', 'Find end using null terminator', 'Swap characters using pointers', 'Move towards center'],
  dryRun: [{input: 'No input', execution: ['H<->o, e<->l'], output: 'Original: Hello\nReversed: olleH'}],
  output: 'Reversed string'
};
