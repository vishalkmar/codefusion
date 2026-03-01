export const functionProblem22 = {
  id: 'recursive_fibonacci',
  title: 'Problem 22: Recursive Fibonacci Series',
  description: 'Generate Fibonacci series using recursive function',
  cProgram: `#include <stdio.h>
int fib(int n) {
    if(n <= 1) return n;
    return fib(n-1) + fib(n-2);
}
int main() {
    int n;
    scanf("%d", &n);
    for(int i = 0; i < n; i++)
        printf("%d ", fib(i));
    printf("\\n");
    return 0;
}`,
  stepByStep: ['Define fib(int n)', 'Base case: if n <= 1, return n', 'Recursive: return fib(n-1) + fib(n-2)', 'Print series from 0 to n-1'],
  dryRun: [{input: '7', execution: ['fib(0)=0, fib(1)=1, fib(2)=1+0=1, fib(3)=1+1=2, fib(4)=2+1=3, fib(5)=3+2=5, fib(6)=5+3=8'], output: '0 1 1 2 3 5 8'}],
  output: 'Fibonacci series'
};
