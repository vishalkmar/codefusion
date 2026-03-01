export const SqlLanguageData = {
  learn: {
    chapters: [
      {
        title: "SQL Fundamentals",
        description: "Learn basic SQL syntax and database concepts.",
        topics: [
          {
            name: "SELECT and FROM",
            content: "SELECT retrieves data from tables. Syntax: SELECT column1, column2 FROM table_name. Use SELECT * to get all columns. Queries are case-insensitive but convention uses uppercase. Semicolon ends statements."
          },
          {
            name: "WHERE and Filtering",
            content: "Filter rows with WHERE clause. Syntax: SELECT * FROM users WHERE age > 18. Operators: =, !=, <, >, <=, >= and LIKE for patterns. Use AND/OR for multiple conditions."
          },
          {
            name: "Data Types",
            content: "Common types: INT for numbers, VARCHAR/TEXT for strings, DATE/DATETIME for dates, BOOLEAN for true/false. Column definitions: name VARCHAR(255), age INT, created_date DATETIME."
          }
        ]
      },
      {
        title: "Joins and Relationships",
        description: "Combine data from multiple tables using joins.",
        topics: [
          {
            name: "INNER JOIN",
            content: "Combines rows from two tables where condition matches. Syntax: SELECT * FROM table1 JOIN table2 ON table1.id = table2.id. Only returns matching rows."
          },
          {
            name: "LEFT/RIGHT/OUTER JOINS",
            content: "LEFT JOIN includes all left table rows. RIGHT JOIN includes all right table rows. FULL OUTER JOIN includes all rows. Use ON clause to specify join condition."
          },
          {
            name: "Aliases and Multiple Tables",
            content: "Use 'AS' for aliases: SELECT u.name, o.order_id FROM users AS u JOIN orders AS o ON u.id = o.user_id. Shorthand: FROM users u JOIN orders o. Makes queries readable."
          }
        ]
      },
      {
        title: "Aggregation and Advanced Queries",
        description: "Use aggregate functions and advanced SQL techniques.",
        topics: [
          {
            name: "Aggregate Functions",
            content: "COUNT(), SUM(), AVG(), MIN(), MAX() compute values. Example: SELECT COUNT(*) FROM users counts rows. GROUP BY groups results by column(s). HAVING filters groups."
          },
          {
            name: "Sorting and Limiting",
            content: "ORDER BY sorts results: ORDER BY age DESC (ascending default, DESC for descending). LIMIT restricts rows: LIMIT 10 returns first 10. OFFSET skips rows: LIMIT 10 OFFSET 20."
          },
          {
            name: "Subqueries and Complex Queries",
            content: "Subqueries nest SELECT statements. Example: SELECT * FROM users WHERE id IN (SELECT user_id FROM orders). Use AS for subquery aliases: SELECT * FROM (SELECT ...) AS temp."
          }
        ]
      }
    ]
  },
  practice: {
    chapters: [
      {
        title: "SQL Basics",
        description: "Test your knowledge of basic SQL queries.",
        questions: [
          {
            question: "What SQL keyword retrieves data from a table?",
            answer: "SELECT",
            explanation: "SELECT is the primary keyword for retrieving data. Syntax: SELECT column FROM table."
          },
          {
            question: "How do you filter rows in a SQL query?",
            answer: "Using the WHERE clause",
            explanation: "WHERE specifies conditions: SELECT * FROM users WHERE age > 18 returns users older than 18."
          },
          {
            question: "What symbol represents 'not equal' in SQL?",
            answer: "!= or <>",
            explanation: "Both !=\"and <>\" mean 'not equal'. Different databases may prefer one over the other."
          }
        ]
      },
      {
        title: "Joins and Relationships",
        description: "Practice combining data from multiple tables.",
        questions: [
          {
            question: "What does INNER JOIN do?",
            answer: "Returns only rows where both tables have matching values",
            explanation: "INNER JOIN combines rows from two tables based on a condition, excluding non-matching rows."
          },
          {
            question: "What is the difference between INNER JOIN and LEFT JOIN?",
            answer: "LEFT JOIN includes all left table rows, INNER JOIN only matching",
            explanation: "LEFT JOIN returns all rows from left table, matching right table rows where available. INNER JOIN returns only matching rows."
          },
          {
            question: "How do you create a table alias in SQL?",
            answer: "Using the AS keyword or shorthand",
            explanation: "FROM users AS u or FROM users u creates alias u for users table. Makes multi-table queries more readable."
          }
        ]
      },
      {
        title: "Aggregation and Advanced Queries",
        description: "Test understanding of aggregate functions and complex queries.",
        questions: [
          {
            question: "What function counts the number of rows in SQL?",
            answer: "COUNT()",
            explanation: "COUNT(*) counts all rows, COUNT(column) counts non-null values in that column."
          },
          {
            question: "How do you sort SQL results in descending order?",
            answer: "Using ORDER BY column DESC",
            explanation: "ORDER BY sorts ascending by default. DESC modifier sorts descending. LIMIT restricts returned rows."
          },
          {
            question: "What is GROUP BY used for?",
            answer: "To group rows by column values for aggregate calculations",
            explanation: "GROUP BY department, then COUNT(*) counts employees per department. HAVING filters groups."
          }
        ]
      }
    ]
  }
};
