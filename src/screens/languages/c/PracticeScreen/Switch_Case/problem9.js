// Problem 9: Subscription Plan Selector

export const switchCaseProblem9 = {
  id: 'subscription_plan_selector',
  title: 'Problem 9: Subscription Plan Features',
  description: 'Display features based on subscription plan using switch-case',
  
  cProgram: `#include <stdio.h>

int main() {
    int planChoice;
    
    printf("=== Subscription Plans ===\\n");
    printf("1. Basic\\n");
    printf("2. Premium\\n");
    printf("3. Pro\\n");
    printf("Select plan: ");
    scanf("%d", &planChoice);
    
    printf("\\nFeatures:\\n");
    
    switch(planChoice) {
        case 1:
            printf("Plan: Basic\\n");
            printf("- 3 projects\\n");
            printf("- Email support\\n");
            printf("- Monthly updates\\n");
            printf("Price: \\$9.99/month\\n");
            break;
        case 2:
            printf("Plan: Premium\\n");
            printf("- Unlimited projects\\n");
            printf("- Priority email support\\n");
            printf("- Weekly updates\\n");
            printf("- Team collaboration\\n");
            printf("Price: \\$29.99/month\\n");
            break;
        case 3:
            printf("Plan: Pro\\n");
            printf("- Unlimited projects\\n");
            printf("- 24/7 phone support\\n");
            printf("- Daily updates\\n");
            printf("- Team collaboration\\n");
            printf("- API access\\n");
            printf("- Custom branding\\n");
            printf("Price: \\$99.99/month\\n");
            break;
        default:
            printf("Invalid plan selection!\\n");
    }
    
    return 0;
}`,

  stepByStep: [
    'Step 1: Include stdio.h header',
    'Step 2: Declare variable: planChoice',
    'Step 3: Display subscription plan options',
    'Step 4: Input user choice',
    'Step 5: Use switch-case to display plan features:',
    '   - Case 1: Basic plan (3 features)',
    '   - Case 2: Premium plan (4 features)',
    '   - Case 3: Pro plan (6 features)',
    '   - Default: Invalid selection',
    'Step 6: Print price and features',
    'Step 7: Return 0'
  ],

  dryRun: [
    {
      input: 'planChoice = 1',
      execution: [
        'Check: planChoice == 1? TRUE',
        'Execute case 1:',
        'Print Basic plan features:',
        '- 3 projects',
        '- Email support',
        '- Monthly updates',
        '- Price: $9.99/month'
      ],
      output: 'Plan: Basic\n- 3 projects\n- Email support\n- Monthly updates\nPrice: $9.99/month'
    },
    {
      input: 'planChoice = 3',
      execution: [
        'Check: planChoice == 1? FALSE',
        'Check: planChoice == 2? FALSE',
        'Check: planChoice == 3? TRUE',
        'Execute case 3:',
        'Print Pro plan (6 features)'
      ],
      output: 'Plan: Pro\n- Unlimited projects\n- 24/7 phone support\n- Daily updates\n- Team collaboration\n- API access\n- Custom branding\nPrice: $99.99/month'
    }
  ],

  output: `=== Subscription Plans ===
1. Basic
2. Premium
3. Pro
Select plan: 2

Features:
Plan: Premium
- Unlimited projects
- Priority email support
- Weekly updates
- Team collaboration
Price: $29.99/month`
};
