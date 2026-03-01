export const FundamentalsdbLanguageData = {
  learn: {
    chapters: [
      {
        title: "Database Concepts and Design",
        description: "Understand core database concepts and relational database design principles.",
        topics: [
          {
            name: "What is a Database",
            content: "A database is an organized collection of structured data stored and accessed electronically. Databases manage large volumes of data efficiently with ACID properties (Atomicity, Consistency, Isolation, Durability). Relational databases use tables with rows and columns."
          },
          {
            name: "Tables, Rows, and Columns",
            content: "Tables organize data in rows (records) and columns (fields). Each row is a unique record, each column represents an attribute. Example: Users table has columns (ID, Name, Email, Age) and each row is a user. Primary keys uniquely identify each row."
          },
          {
            name: "Keys and Relationships",
            content: "Primary Key uniquely identifies rows in a table. Foreign Key links to another table's primary key. One-to-Many: one user has many orders. Many-to-Many uses junction table. Relationships maintain data integrity."
          }
        ]
      },
      {
        title: "Normalization and Database Integrity",
        description: "Learn normalization principles and data integrity concepts.",
        topics: [
          {
            name: "Normalization",
            content: "Normalization reduces data redundancy and improves integrity. First Normal Form (1NF): Atomic values only. Second (2NF): Depends on entire key. Third (3NF): No non-key dependencies. Prevents anomalies and inconsistencies."
          },
          {
            name: "Constraints and Validation",
            content: "PRIMARY KEY ensures uniqueness. UNIQUE prevents duplicates. NOT NULL requires value. FOREIGN KEY maintains referential integrity. DEFAULT provides default values. CHECK validates data. Constraints enforce data quality."
          },
          {
            name: "Indexing",
            content: "Indexes speed up data retrieval by creating shortcuts. Primary key creates clustered index. Secondary indexes improve query performance. Trade-off: slower writes, faster reads. Use on frequently searched columns."
          }
        ]
      },
      {
        title: "Transactions and Database Operations",
        description: "Understand transactions, CRUD operations, and database administration.",
        topics: [
          {
            name: "ACID Properties",
            content: "Atomicity: All or nothing. Consistency: Valid state. Isolation: Independent transactions. Durability: Permanent storage. ACID ensures data reliability. Transactions bundle operations: BEGIN, COMMIT, ROLLBACK."
          },
          {
            name: "CRUD Operations",
            content: "Create: INSERT new records. Read: SELECT retrieve data. Update: UPDATE modify records. Delete: DELETE remove records. These are fundamental database operations performed millions of times."
          },
          {
            name: "Indexes and Performance",
            content: "Indexes improve read performance but slow writes. Choose strategic columns for indexing. Analyze query plans with EXPLAIN. De-normalize cautiously for performance. Monitor and optimize regularly."
          }
        ]
      }
    ]
  },
  practice: {
    chapters: [
      {
        title: "Database Fundamentals Quiz",
        description: "Test your knowledge of basic database concepts.",
        questions: [
          {
            question: "What is a primary key in a database table?",
            answer: "A unique identifier for each row",
            explanation: "Primary key ensures each record is uniquely identifiable. Cannot be null. Typically an ID field like user_id."
          },
          {
            question: "What does a foreign key establish in a database?",
            answer: "A relationship between two tables",
            explanation: "Foreign key in one table references primary key in another, establishing referential integrity between related tables."
          },
          {
            question: "What is a relational database?",
            answer: "A database organized as tables with relationships between them",
            explanation: "Relational databases store data in tables with rows and columns, using keys to establish relationships between tables."
          }
        ]
      },
      {
        title: "Normalization and Data Integrity",
        description: "Practice understanding normalization and constraints.",
        questions: [
          {
            question: "What is the primary goal of database normalization?",
            answer: "To reduce data redundancy and improve integrity",
            explanation: "Normalization eliminates duplicate data and ensures consistent relationships, preventing anomalies."
          },
          {
            question: "What constraint prevents NULL values in a column?",
            answer: "NOT NULL",
            explanation: "NOT NULL constraint requires a value in the column. Ensures data completeness."
          },
          {
            question: "What does a UNIQUE constraint ensure?",
            answer: "No duplicate values in that column",
            explanation: "UNIQUE constraint guarantees all values in a column are different. Multiple UNIQUE columns allowed per table."
          }
        ]
      },
      {
        title: "Transactions and CRUD Operations",
        description: "Test understanding of transactions and database operations.",
        questions: [
          {
            question: "What does ACID in databases stand for?",
            answer: "Atomicity, Consistency, Isolation, Durability",
            explanation: "ACID properties ensure reliable and safe database transactions."
          },
          {
            question: "What is a transaction in a database?",
            answer: "A group of operations treated as a single unit",
            explanation: "Transactions ensure either all operations succeed or all are rolled back, maintaining consistency."
          },
          {
            question: "What are the four CRUD operations?",
            answer: "Create (INSERT), Read (SELECT), Update (UPDATE), Delete (DELETE)",
            explanation: "CRUD encompasses all basic database operations for data manipulation."
          }
        ]
      }
    ]
  }
};
