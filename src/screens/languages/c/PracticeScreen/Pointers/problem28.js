export const pointerProblem28 = {
  id: 'copy_string_pointer',
  title: 'Problem 28: Copy String Using Pointers',
  description: 'Copy one string to another using pointers (like strcpy)',
  cProgram: `#include <stdio.h>
void copyString(char *dest, char *src) {
    while(*src != '\\0') {
        *dest = *src;
        dest++;
        src++;
    }
    *dest = '\\0';
}
int main() {
    char source[] = "CodeFusion";
    char destination[20];
    copyString(destination, source);
    printf("Source: %s\\n", source);
    printf("Destination: %s\\n", destination);
    return 0;
}`,
  stepByStep: ['Create function with dest and src pointers', 'Copy character by character', 'Increment both pointers', 'Add null terminator to destination'],
  dryRun: [{input: 'No input', execution: ['Copy each char of "CodeFusion"', 'Add null terminator'], output: 'Source: CodeFusion\nDestination: CodeFusion'}],
  output: 'Copied string'
};
