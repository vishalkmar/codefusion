// Problem 35: Login system: username/password match (basic)

export const ifElseProblem35 = {
  id: 'login_system',
  title: 'Problem 35: Login System: Username/Password Match (Basic)',
  description: 'Implement a basic login system with username and password validation',
  
  cProgram: `#include <stdio.h>
#include <string.h>

int main() {
    char username[20], password[20];
    char correct_user[] = "admin";
    char correct_pass[] = "1234";
    
    printf("Enter username: ");
    scanf("%s", username);
    
    printf("Enter password: ");
    scanf("%s", password);
    
    if (strcmp(username, correct_user) == 0 && strcmp(password, correct_pass) == 0) {
        printf("LOGIN SUCCESSFUL\\n");
        printf("Welcome %s!\\n", username);
    }
    else {
        printf("LOGIN FAILED\\n");
        printf("Invalid username or password\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h and string.h headers',
    'Step 2: Declare character arrays for username and password',
    'Step 3: Define correct credentials as string constants',
    'Step 4: Input username from user',
    'Step 5: Input password from user',
    'Step 6: Use strcmp() to compare strings',
    'Step 7: If both match, print success and welcome message',
    'Step 8: Else print failure message',
    'Step 9: Return 0'
  ],

  dryRun: [
    {
      input: 'username=admin, password=1234',
      execution: [
        'Check: strcmp("admin", "admin") == 0?',
        'Result: TRUE',
        'Check: strcmp("1234", "1234") == 0?',
        'Result: TRUE',
        'Print welcome message'
      ],
      output: 'LOGIN SUCCESSFUL\nWelcome admin!'
    },
    {
      input: 'username=user, password=1234',
      execution: [
        'Check: strcmp("user", "admin") == 0?',
        'Result: FALSE',
        'Print failure message'
      ],
      output: 'LOGIN FAILED\nInvalid username or password'
    }
  ],

  output: `Enter username: admin
Enter password: 1234
LOGIN SUCCESSFUL
Welcome admin!

Enter username: user
Enter password: 1234
LOGIN FAILED
Invalid username or password`
};
