// Problem 20: Find Frequency of Each Element

export const arrayProblem20 = {
  id: 'find_frequency',
  title: 'Problem 20: Find Frequency of Each Element',
  description: 'Find and print frequency (count) of each unique element',
  
  cProgram: `#include <stdio.h>

int main() {
    int n, i, j, count;
    int visited[100] = {0};
    
    printf("Enter number of elements: ");
    scanf("%d", &n);
    
    int arr[n];
    
    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }
    
    printf("Element\\tFrequency\\n");
    for(i = 0; i < n; i++) {
        if(!visited[i]) {
            count = 1;
            for(j = i + 1; j < n; j++) {
                if(arr[i] == arr[j]) {
                    count++;
                    visited[j] = 1;
                }
            }
            printf("%d\\t%d\\n", arr[i], count);
            visited[i] = 1;
        }
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Declare array and visited flag array',
    'Step 2: Input size and elements',
    'Step 3: For each unvisited element:',
    '   a. Initialize count = 1',
    '   b. Search for matching elements after current position',
    '   c. Increment count and mark as visited',
    '   d. Print element and its frequency',
    'Step 4: Mark current element as visited'
  ],

  dryRun: [
    {
      input: 'n = 7, arr = [3, 1, 3, 2, 1, 3, 2]',
      execution: [
        'i=0: arr[0]=3, count=1',
        '  j=2: arr[2]=3, count=2, visited[2]=1',
        '  j=5: arr[5]=3, count=3, visited[5]=1',
        '  Print: 3 -> 3',
        'i=1: arr[1]=1, count=1',
        '  j=4: arr[4]=1, count=2, visited[4]=1',
        '  Print: 1 -> 2'
      ],
      output: 'Element\tFrequency\n3\t3\n1\t2\n2\t2'
    }
  ],

  output: `Enter number of elements: 7
Enter 7 elements:
3 1 3 2 1 3 2
Element	Frequency
3	3
1	2
2	2`
};
