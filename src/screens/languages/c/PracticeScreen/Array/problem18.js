// Problem 18: Merge Two Arrays into a Third Array

export const arrayProblem18 = {
  id: 'merge_arrays',
  title: 'Problem 18: Merge Two Arrays',
  description: 'Merge two arrays into a third array',
  
  cProgram: `#include <stdio.h>

int main() {
    int n1, n2, i, j;
    
    printf("Enter size of first array: ");
    scanf("%d", &n1);
    
    int arr1[n1];
    printf("Enter %d elements for arr1:\\n", n1);
    for(i = 0; i < n1; i++) {
        scanf("%d", &arr1[i]);
    }
    
    printf("Enter size of second array: ");
    scanf("%d", &n2);
    
    int arr2[n2];
    printf("Enter %d elements for arr2:\\n", n2);
    for(i = 0; i < n2; i++) {
        scanf("%d", &arr2[i]);
    }
    
    int arr3[n1 + n2];
    
    for(i = 0; i < n1; i++)
        arr3[i] = arr1[i];
    
    for(j = 0; j < n2; j++)
        arr3[n1 + j] = arr2[j];
    
    printf("Merged array:\\n");
    for(i = 0; i < n1 + n2; i++)
        printf("%d ", arr3[i]);
    printf("\\n");
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Input size and elements of first array',
    'Step 2: Input size and elements of second array',
    'Step 3: Create third array of size n1+n2',
    'Step 4: Copy all elements from arr1 to arr3',
    'Step 5: Copy all elements from arr2 to arr3 (from index n1)',
    'Step 6: Print merged array'
  ],

  dryRun: [
    {
      input: 'n1=3, arr1=[1,2,3], n2=3, arr2=[4,5,6]',
      execution: [
        'Copy arr1: arr3[0]=1, arr3[1]=2, arr3[2]=3',
        'Copy arr2: arr3[3]=4, arr3[4]=5, arr3[5]=6',
        'Result: arr3 = [1,2,3,4,5,6]'
      ],
      output: 'Merged array:\n1 2 3 4 5 6'
    }
  ],

  output: `Enter size of first array: 3
Enter 3 elements for arr1:
1 2 3
Enter size of second array: 3
Enter 3 elements for arr2:
4 5 6
Merged array:
1 2 3 4 5 6`
};
