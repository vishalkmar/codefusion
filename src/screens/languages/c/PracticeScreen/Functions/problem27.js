export const functionProblem27 = {
  id: 'menu_driven_funcs',
  title: 'Problem 27: Menu-driven Program with Functions',
  description: 'Program with menu to check prime, palindrome, or factorial',
  cProgram: `#include <stdio.h>
int isPrime(int n) {
    if(n < 2) return 0;
    for(int i = 2; i*i <= n; i++) if(n%i == 0) return 0;
    return 1;
}
int isPalin(int n) {
    int rev = 0, orig = n;
    while(n) { rev = rev*10 + n%10; n /= 10; }
    return rev == orig;
}
int fact(int n) {
    if(n <= 1) return 1;
    return n * fact(n-1);
}
int main() {
    int choice, num;
    printf("1.Prime 2.Palindrome 3.Factorial: ");
    scanf("%d %d", &choice, &num);
    switch(choice) {
        case 1: printf(isPrime(num) ? "Prime\\n" : "Not Prime\\n"); break;
        case 2: printf(isPalin(num) ? "Palindrome\\n" : "Not\\n"); break;
        case 3: printf("Factorial: %d\\n", fact(num)); break;
    }
    return 0;
}`,
  stepByStep: ['Define isPrime, isPalin, fact functions', 'Display menu to user', 'Read choice and number', 'Call appropriate function based on choice', 'Print result'],
  dryRun: [{input: '1 13', execution: ['Choice: 1 (Prime check)', 'isPrime(13) returns 1'], output: 'Prime'}],
  output: 'Result based on menu choice'
};
