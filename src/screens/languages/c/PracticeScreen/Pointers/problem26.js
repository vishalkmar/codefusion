export const pointerProblem26 = {
  id: 'string_length_pointer',
  title: 'Problem 26: Implement strlen() Using Pointers',
  description: 'Implement strlen() functionality using pointers',
  cProgram: `#include <stdio.h>
int stringLength(char *str) {
    int len = 0;
    while(*str != '\\0') {
        len++;
        str++;
    }
    return len;
}
int main() {
    char str[] = "Hello";
    printf("Length: %d\\n", stringLength(str));
    return 0;
}`,
  stepByStep: ['Create function accepting pointer to string', 'Loop until null terminator', 'Count characters by incrementing pointer', 'Return length'],
  dryRun: [{input: 'No input', execution: ['"Hello" has 5 chars before null'], output: 'Length: 5'}],
  output: 'String length'
};
