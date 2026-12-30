// Coding rows: [level, thinking, question, code, CORRECT, wrong, wrong, wrong, why]
// Concept rows (from the question bank): [level, question, CORRECT, wrong, wrong, wrong, why]
// thinking: 0 Remember, 1 Understand, 2 Apply, 3 Analyze
const KEEP=[[0,1,6,8,9,10,13,14,15,17],[0,1,2,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],[2,4,5,6,7,10,11,12,13,14],[2,3,6,7,8,9,10,11,12,14,15,16]];
const CODE_OLD={1:[4,9,10,11,12,13,14,15,16,17,18],3:[2,3,9,12,14,15,16]};
const NEW=[[
[1,0,"Which line declares the primary key?",`CREATE TABLE students (
  student_id INT PRIMARY KEY,
  name VARCHAR(100),
  age INT
);`,"student_id INT PRIMARY KEY","name VARCHAR(100)","age INT","CREATE TABLE students","PRIMARY KEY marks the unique identifier."],
[1,1,"How many fields does each record have?",`CREATE TABLE office (office_id INT, location VARCHAR(60));`,"2","1","3","60","The table has two columns."],
[2,2,"Which line makes student_id a foreign key?",`CREATE TABLE enrollments (
  enrollment_id INT PRIMARY KEY,
  student_id INT,
  ______
);`,"FOREIGN KEY (student_id) REFERENCES students(student_id)","PRIMARY KEY (student_id)","FOREIGN KEY students(student_id)","REFERENCES student_id TO students","FOREIGN KEY ... REFERENCES links to another table."],
[2,2,"Which design models one department with many courses?","","courses(course_id PK, dept_id FK)","departments(dept_id PK, course_id FK)","courses(dept_id PK, course_name)","departments(dept_id, course1, course2)","The foreign key goes on the many side."],
[2,2,"Which key lets a student take each course only once?",`CREATE TABLE enrollments (
  student_id INT,
  course_id INT,
  ______
);`,"PRIMARY KEY (student_id, course_id)","PRIMARY KEY (student_id)","PRIMARY KEY (course_id)","FOREIGN KEY (student_id, course_id)","The composite key makes the pair unique."],
[3,3,"Only student 1001 exists and foreign keys are enforced. What happens?",`INSERT INTO enrollments (enrollment_id, student_id)
VALUES (1, 2000);`,"Rejected: foreign key violation","The row is added","Student 2000 is created","student_id is saved as NULL","There is no matching parent row."],
[3,3,"What relationship do faculty and office have?",`CREATE TABLE faculty (
  faculty_id INT PRIMARY KEY,
  office_id INT UNIQUE REFERENCES office(office_id)
);`,"One-to-One","One-to-Many","Many-to-Many","No relationship","UNIQUE stops two faculty sharing an office."],
[2,3,"What relationship runs from departments to courses?",`CREATE TABLE courses (
  course_id INT PRIMARY KEY,
  dept_id INT REFERENCES departments(dept_id)
);`,"One-to-Many","One-to-One","Many-to-Many","No relationship","Many courses may hold the same dept_id."],
[2,2,"Rows are (1001,'C101'), (1002,'C101'), (1001,'C102'). What is returned?",`SELECT COUNT(*) FROM enrollments
WHERE course_id = 'C101';`,"2","1","3","0","Two rows have C101."],
[2,2,"Which query lists the courses of student 1001?","","SELECT course_id FROM enrollments WHERE student_id = 1001;","SELECT student_id FROM enrollments WHERE course_id = 1001;","SELECT * FROM courses WHERE student_id = 1001;","SELECT 1001 FROM students;","The junction table holds the links."],
[1,"Which of these is a database management system?","SQL Server","Python","C++","HTML","SQL Server manages databases."],
[1,"What is the primary purpose of a DBMS?","To store, retrieve and manage data","To design web pages","To compile programs","To run the operating system","A DBMS manages data efficiently."]
],[
[2,2,"Cities are Cairo, Alexandria, Riyadh, Dubai. What is returned?",`SELECT COUNT(*) FROM students
WHERE city IN ('Cairo', 'Dubai');`,"2","4","1","0","Two cities are in the list."],
[2,2,"Which query returns each city once?","","SELECT DISTINCT city FROM students;","SELECT city DISTINCT FROM students;","SELECT city FROM students GROUP BY name;","SELECT ALL city FROM students;","DISTINCT follows SELECT."],
[2,3,"What is wrong with this query?",`SELECT name FROM students
WHERE city = Cairo;`,"Cairo needs single quotes","SELECT needs *","WHERE must come before FROM","= must be ==","Text values are quoted."],
[3,3,"Why does this query fail?",`SELECT name FROM students
ORDER BY gpa
WHERE age > 20;`,"WHERE must come before ORDER BY","ORDER BY needs DESC","name must be *","age cannot be compared","The order is FROM, WHERE, ORDER BY."],
[2,2,"Which statement adds an email column?","","ALTER TABLE students ADD email VARCHAR(100);","UPDATE students ADD email;","INSERT COLUMN email INTO students;","CREATE COLUMN email ON students;","ALTER TABLE changes structure."],
[2,2,"GPAs are 3.75, 3.90, 3.50, 3.85. What is returned?",`SELECT gpa FROM students
ORDER BY gpa DESC
LIMIT 1;`,"3.90","3.50","3.75","All four","Highest first, then one row."],
[3,3,"Departments are Sales, IT, HR, IT, Sales. How many rows return?",`SELECT department, COUNT(*)
FROM employees
GROUP BY department;`,"3","5","1","2","One row per distinct department."],
[2,2,"Which column best stores a price such as 15000.50?","","price DECIMAL(10,2)","price INT","price CHAR(2)","price DECIMAL(3,2)","DECIMAL(10,2) is exact and large enough."],
[3,3,"Scores are 10, NULL, 30. What is returned?",`SELECT COUNT(score) FROM results;`,"2","3","40","NULL","COUNT(column) ignores NULL."],
[1,"Which of these is NOT a relational DBMS?","MongoDB","Oracle","MySQL","PostgreSQL","MongoDB is a document database."],
[1,"What is a NULL value?","A missing or unknown value","The number zero","A string of spaces","A unique key","NULL means no value."],
[1,"What does DISTINCT do in SELECT?","Removes duplicate rows","Sorts the rows","Limits the rows","Adds up values","Only unique rows are returned."]
],[
[2,2,"Which design satisfies 1NF?","","student_courses(student_id, course): one course per row","students(id, courses) holding 'Math,Physics'","students(id, course1, course2, course3)","students(id, course_list TEXT)","1NF needs atomic values and no repeating groups."],
[2,3,"Which normal form does this design violate?",`CREATE TABLE students (
  id INT PRIMARY KEY,
  phone1 VARCHAR(20),
  phone2 VARCHAR(20),
  phone3 VARCHAR(20)
);`,"1NF","2NF only","3NF only","None","The phone columns are a repeating group."],
[3,3,"Which column breaks 2NF?",`CREATE TABLE grades (
  student_id INT, course_id INT,
  course_name VARCHAR(50), grade CHAR(2),
  PRIMARY KEY (student_id, course_id)
);`,"course_name","grade","student_id","course_id","It depends only on course_id."],
[3,3,"What is the design problem?",`CREATE TABLE employees (
  id INT PRIMARY KEY,
  dept_id INT,
  dept_name VARCHAR(50)
);`,"A transitive dependency","A partial dependency","A repeating group","A missing primary key","id → dept_id → dept_name."],
[3,2,"Which tables bring employees(id, dept_id, dept_name) to 3NF?","","employees(id, dept_id) + departments(dept_id, dept_name)","employees(id, dept_name) + departments(id, dept_id)","employees(id) + departments(dept_name)","employees(id, dept_name, dept_id) only","Department facts get their own table."],
[2,3,"Student 7 is the only one in course C9. Which anomaly occurs?",`-- enrollments(student_id, course_id, instructor)
DELETE FROM enrollments WHERE student_id = 7;`,"Deletion anomaly","Insertion anomaly","Update anomaly","No anomaly","C9's instructor is lost too."],
[2,3,"The instructor repeats in many rows of C9. What is the risk?",`UPDATE enrollments SET instructor = 'Dr. Mona'
WHERE student_id = 1;`,"Update anomaly","Insertion anomaly","Deletion anomaly","No risk","Other rows keep the old instructor."],
[2,2,"Which query reveals repeated student names in a flat table?","","SELECT name, COUNT(*) FROM flat GROUP BY name;","SELECT DISTINCT name FROM flat;","SELECT name FROM flat LIMIT 1;","SELECT COUNT(name) FROM flat;","Counts above 1 show repetition."],
[1,"1NF is mainly concerned with…","Eliminating multi-valued attributes","Removing partial dependencies","Removing transitive dependencies","Speeding up queries","Each cell holds one value."],
[2,"A partial dependency occurs when…","A non-key attribute depends on part of a composite key","All attributes depend on the whole key","There are no foreign keys","Data is half stored","2NF removes it."]
],[
[1,2,"Which INSERT is valid?","","INSERT INTO students (student_id, student_name) VALUES (7, 'Mona');","INSERT students SET VALUES (7, 'Mona');","ADD INTO students (7, 'Mona');","INSERT INTO students VALUES (student_id = 7);","INSERT INTO ... VALUES is the syntax."],
[2,2,"city is nullable with no default. What is returned?",`INSERT INTO students (student_id, student_name, age)
VALUES (6, 'Laila', 19);
SELECT city FROM students WHERE student_id = 6;`,"NULL","An empty string","Cairo","An error","The omitted column has no value."],
[2,3,"What is wrong here?",`INSERT INTO students (student_id, student_name)
VALUES (8, Ahmed);`,"Ahmed needs quotes","8 needs quotes","VALUES is not allowed","A column list is not allowed","Text values are quoted."],
[1,2,"How many rows are added?",`INSERT INTO students (student_id)
VALUES (10), (11), (12);`,"3","1","0","Syntax error","Each bracket is one row."],
[2,2,"The table has 5 rows. What is returned?",`DELETE FROM students;
SELECT COUNT(*) FROM students;`,"0","5","An error: no table","NULL","Rows are removed, the table stays."],
[2,2,"Which updates both GPA and city of student 2?","","UPDATE students SET gpa = 3.95, city = 'Manama' WHERE student_id = 2;","UPDATE students SET gpa = 3.95 AND city = 'Manama' WHERE student_id = 2;","MODIFY students SET gpa = 3.95 WHERE student_id = 2;","UPDATE students WHERE student_id = 2 SET gpa = 3.95;","Separate assignments with commas."],
[3,3,"Stock is 50 and this runs twice. Final stock?",`UPDATE books SET stock = stock - 2
WHERE book_id = 1;`,"46","48","50","2","Each run subtracts 2."],
[3,3,"Salaries: IT 5000, HR 6000. What is returned?",`UPDATE employees SET salary = salary * 1.10
WHERE department = 'IT';
SELECT SUM(salary) FROM employees;`,"11500","11000","12100","5500","5500 + 6000."],
[3,3,"GPAs are 1.8, 2.0, 3.1. What is returned?",`DELETE FROM students WHERE gpa < 2.00;
SELECT COUNT(*) FROM students;`,"2","1","3","0","Only 1.8 is deleted."],
[2,2,"Which removes only student 2004 from course 104?","","DELETE FROM enrollments WHERE student_id = 2004 AND course_id = 104;","DELETE FROM enrollments WHERE student_id = 2004 OR course_id = 104;","DELETE FROM enrollments;","DROP TABLE enrollments;","Both conditions must match."],
[3,3,"ids are 1 to 5. What is returned?",`DELETE FROM t WHERE id = 2 OR id = 4;
SELECT COUNT(*) FROM t;`,"3","5","4","2","Two rows are deleted."],
[2,2,"Which empties a table and typically resets auto-increment?","","TRUNCATE TABLE orders;","DELETE FROM orders WHERE 1 = 0;","DROP TABLE orders;","UPDATE orders SET id = 0;","TRUNCATE keeps the structure."],
[3,3,"Why does this fail?",`TRUNCATE TABLE students
WHERE gpa < 2.0;`,"TRUNCATE does not accept WHERE","TABLE is not allowed","gpa must be quoted","WHERE needs AND","Use DELETE to filter rows."],
[2,2,"Student 1 already exists. What happens?",`INSERT INTO students (student_id, student_name)
VALUES (1, 'Fatima');`,"It fails: duplicate primary key","The old row is replaced","A second row 1 is added","Only the name is updated","Primary keys are unique."],
[2,2,"Which raises furniture prices by 5%?","","UPDATE products SET price = price * 1.05 WHERE category = 'Furniture';","UPDATE products SET price = price + 5 WHERE category = 'Furniture';","UPDATE products SET price = price * 5 WHERE category = 'Furniture';","UPDATE products SET price = 1.05;","Multiply by 1.05 for +5%."],
[1,"What does DROP TABLE do?","Deletes the table structure and its data","Deletes rows but keeps the structure","Renames the table","Removes one column","DROP removes the whole table."]
]];
BANK.forEach((l,i)=>{const level=n=>[0,1,3][n-1];
  BANK[i]=KEEP[i].map(j=>{const c=CODE_OLD[i]?.includes(j)?'':null;return[...l[j],c,c===''?2:level(l[j][0])]})
  .concat(NEW[i].map(r=>r.length>7?[r[0],r[2],r[4],r[5],r[6],r[7],r[8],r[3],r[1]]:[...r,null,level(r[0])]))});

// Past Final Exam Questions (2019-2023) related to the 4 uploaded lectures
// Row format: [level, think, question, code, CORRECT, wrong1, wrong2, wrong3, explanation]
const EXAM_NEW=[[
[1,0,"[Final 2020/2022] What is the main difference between a record (row) and a field (column)?",null,"A record is a complete entry; a field is a single attribute in that entry","A record is a column; a field is a row","A record stores only numbers; a field stores only text","There is no difference between them","In a table, each row is a record (one complete entry) and each column is a field (one piece of data)."],
[2,1,"[Final 2020/2023] True or False: A primary key can be made up of multiple columns.",null,"True (a composite primary key)","False, a primary key must always be a single column","False, only foreign keys can have multiple columns","False, SQL forbids keys on more than one column","A primary key can be a set of fields (composite key) that together uniquely identify each row."],
[1,0,"[Final 2022] True or False: Each table can contain more than one primary key.",null,"False — a table can have only one primary key","True — every column should be a primary key","True — a table may have up to three primary keys","True — as long as each allows NULL values","A table can have only ONE primary key (though that single primary key may be composite, spanning multiple columns)."],
[2,1,"[Final 2022] True or False: A relation (table) may have multiple foreign keys.",null,"True — e.g. Enrollments references both Students and Courses","False — each table can have at most one foreign key","False — foreign keys are only allowed in parent tables","False — only primary keys can appear more than once","A table can have multiple foreign keys, each linking to a primary key in another table."],
[1,1,"[Final 2020] In Bill(No, ID, Pro_no, price), where ID references customer and Pro_no references product, which column is the primary key of Bill?",null,"No","ID","Pro_no","price","No uniquely identifies each bill, while ID and Pro_no are foreign keys to customer and product."]
],[
[1,0,"[Final 2023] What does SQL stand for?",null,"Structured Query Language","Simple Query Logic","Sequential Question Language","Standard Quality Language","SQL stands for Structured Query Language."],
[1,0,"[Final 2023] What does DDL stand for?",null,"Data Definition Language","Data Deletion Language","Dynamic Data Layer","Database Design Logic","DDL stands for Data Definition Language (CREATE, ALTER, DROP, TRUNCATE)."],
[1,0,"[Final 2023] What does DML stand for?",null,"Data Manipulation Language","Data Modeling Language","Database Management Logic","Dynamic Memory Language","DML stands for Data Manipulation Language (INSERT, UPDATE, DELETE, SELECT)."],
[1,1,"[Final 2020] True or False: DML commands are used to define a database, including creating, altering, and dropping tables.",null,"False — that describes DDL, not DML","True — DML manages table structure and schemas","True — DML is only for CREATE and DROP","False — neither DDL nor DML creates tables","DDL defines and modifies database structure; DML manipulates data rows inside tables."],
[2,1,"[Final 2020] What is the main difference between DDL and DML?",null,"DDL changes database structure (auto-committed); DML manipulates data rows (transaction-controlled)","DDL changes data rows; DML creates tables","DDL only works on numbers; DML only works on text","There is no difference between DDL and DML","DDL defines/alters/drops schema objects, whereas DML inserts, updates, deletes, and queries rows."],
[1,0,"[Final 2020] True or False: The condition in a WHERE clause can refer to only one value.",null,"False — WHERE can use AND, OR, IN, BETWEEN, and multiple values","True — only one value is permitted per query","True — use FROM for additional values","True — unless using LIMIT","WHERE supports compound conditions with AND/OR, lists with IN, and ranges with BETWEEN."],
[1,0,"[Final 2020] True or False: The wildcard asterisk (*) is the SQL standard for matching 'any sequence of characters' with LIKE.",null,"False — % matches any sequence of characters in LIKE","True — * is used inside LIKE patterns","True — % only matches a single character","False — _ matches any sequence of characters","In SQL LIKE patterns, % matches any sequence of characters and _ matches a single character. * is for selecting all columns."],
[1,1,"[Final 2020] True or False: The LIKE keyword is used in a WHERE clause to refer to a range of values.",null,"False — LIKE is for pattern matching; BETWEEN is for ranges","True — LIKE checks numeric ranges","True — BETWEEN is only for text patterns","False — IN is used for continuous ranges","LIKE matches text patterns with wildcards; BETWEEN checks whether a value lies within a range."],
[1,1,"[Final 2023] True or False: There is no difference between the LIKE and = operators.",null,"False — = checks exact equality while LIKE supports wildcard pattern matching","True — both match wildcards identically","True — = is only an alias for LIKE","False — LIKE only works on numbers","= requires an exact match, whereas LIKE matches patterns using % and _ wildcards."],
[2,1,"[Final 2023] True or False: The BETWEEN operator searches for values within a discrete set/list of values.",null,"False — BETWEEN checks a continuous range; IN checks a list/set of values","True — BETWEEN requires comma-separated values","True — IN only checks lower and upper bounds","False — LIKE checks a list of values","Use BETWEEN low AND high for a range, and IN (v1, v2, ...) for a discrete set of values."],
[2,1,"[Final 2020] What is the difference between GROUP BY and ORDER BY?",null,"GROUP BY groups rows for aggregation; ORDER BY sorts the result rows","GROUP BY sorts rows; ORDER BY removes duplicates","ORDER BY groups rows by column; GROUP BY limits the output","They are interchangeable aliases","GROUP BY aggregates rows with matching values; ORDER BY arranges rows in ASC or DESC order."],
[1,1,"[Final 2020/2023] True or False: The result of a SELECT statement can contain duplicate rows.",null,"True — duplicate rows remain unless DISTINCT is used","False — SELECT always removes duplicates automatically","False — SQL tables can never return duplicate values","True — only when using ORDER BY","By default, SELECT returns all matching rows including duplicates. Use SELECT DISTINCT to remove duplicates."],
[1,1,"[Final 2020] True or False: The result of every SQL query is a table.",null,"True — queries return a result set structured as a table of rows and columns","False — queries always return a single number","False — queries return plain unstructured text","False — only CREATE returns a table","In relational databases, every SQL SELECT query produces a table (relation) as its result."],
[2,1,"[Final 2022] True or False: A NULL value is treated as a blank string or zero.",null,"False — NULL means a missing or unknown value, not blank or zero","True — NULL equals 0 for numbers and '' for text","True — SQL treats NULL and 0 identically","False — NULL is treated as a negative number","NULL represents an absent or unknown value; test for it with IS NULL / IS NOT NULL."],
[2,2,"[Final 2020] Which query lists all data in the student table?","","SELECT * FROM student;","GET ALL FROM student;","LIST student;","SELECT ALL COLUMNS student;","SELECT * FROM table_name; retrieves every column and row from the table."],
[2,2,"[Final 2020] Which query displays the names of all customers that start with 'a'?","","SELECT Name FROM customer WHERE Name LIKE 'a%';","SELECT Name FROM customer WHERE Name = 'a*';","SELECT Name FROM customer WHERE Name BETWEEN 'a' AND 'z';","SELECT Name FROM customer WHERE Name LIKE '%a';","'a%' matches any string starting with 'a'."],
[2,2,"[Final 2020] Which query displays all customers with age > 30 and salary > 3000?","","SELECT * FROM customer WHERE Age > 30 AND salary > 3000;","SELECT * FROM customer WHERE Age > 30 OR salary > 3000;","SELECT * FROM customer WHERE Age >= 30 AND salary >= 3000;","SELECT customer WHERE Age > 30, salary > 3000;","Both strict conditions must hold, so combine them with AND."],
[2,2,"[Final 2023] Which query lists all data in department ordered by d_name ascending?","","SELECT * FROM department ORDER BY d_name ASC;","SELECT * FROM department GROUP BY d_name ASC;","SELECT * FROM department SORT BY d_name;","SELECT * FROM department ORDER d_name;","ORDER BY column ASC sorts results in ascending order."],
[2,2,"[Final 2020] Which DDL statement drops the address column from the customer table?","","ALTER TABLE customer DROP COLUMN address;","DELETE COLUMN address FROM customer;","DROP TABLE customer.address;","UPDATE customer SET address = NULL;","ALTER TABLE ... DROP COLUMN removes a column from an existing table's structure."],
[2,2,"[Final 2023] Which DDL statement adds an integer column named age to the employee table?","","ALTER TABLE employee ADD age INT;","INSERT INTO employee (age INT);","UPDATE employee ADD COLUMN age INT;","CREATE COLUMN age INT ON employee;","ALTER TABLE table_name ADD column_name data_type; adds a new column."],
[1,0,"[Final 2021] Which SQL data type stores logical TRUE or FALSE values?",null,"BOOLEAN","DATE","DECIMAL(p,s)","VARCHAR(n)","BOOLEAN (or BOOL) stores logical TRUE/FALSE values; DATE stores calendar dates and numeric types store numbers."]
],[
[2,1,"[Final 2021/2022] What is the key difference between 1NF and 2NF?",null,"1NF ensures atomic values and no repeating groups; 2NF also removes partial dependencies","1NF removes transitive dependencies; 2NF removes repeating groups","1NF is only for primary keys; 2NF removes all foreign keys","There is no difference between 1NF and 2NF","1NF requires atomic values and unique rows; 2NF builds on 1NF by eliminating partial dependencies on composite keys."],
[2,3,"[Final 2020] In table (Emp_name, Age, Address, Dep_name) with values like 'Ahmed,Ali' in Emp_name, which 1NF rule can be flagged?",null,"Values should be atomic — e.g. split composite 'First,Last' name into separate columns","A table cannot have an Age column","IT cannot appear in two rows","Every table must have at least 10 columns","1NF requires each cell to contain a single atomic value with no repeating groups."],
[3,2,"[Final 2021] Given (Name, Age, Address, orders) where 'Ahmed,saeed | 30 | Alex' repeats for two orders ('camera 2300' and 'Battery X1100'), how should it be normalized?",null,"Split into Customers(CustomerID, Name, Age, Address) and Orders(OrderID, CustomerID, OrderItem)","Delete the second order for Ahmed","Put both orders in a single cell separated by commas","Store Age and Address in the Orders table only","Repeating customer info creates redundancy and anomalies; separating Customers and Orders resolves it."],
[3,2,"[Final 2022] Given (Name, department, Course, Grade) where 'Ahmed,saeed | IT' repeats for CS110 and CS111, how do you normalize it toward 3NF?",null,"Split into Students(StudentID, Name, DeptID), Departments(DeptID, DeptName), and Enrollments(StudentID, Course, Grade)","Keep all four columns in one table","Combine Course and Grade into one column","Drop the department column completely","Splitting student, department, and course-grade facts removes partial and transitive dependencies."]
],[
[1,0,"[Final 2020] True or False: The ADD command is used to enter one or more rows of data into a table.",null,"False — INSERT adds rows; ALTER TABLE ... ADD adds columns","True — ADD enters new rows into a table","True — INSERT is only for modifying existing rows","False — UPDATE enters new rows into a table","Use INSERT INTO to add rows; ADD is used inside ALTER TABLE to add columns."],
[2,1,"[Final 2020/2023] True or False: When inserting new rows into a table, you must always list values in the default order of the columns.",null,"False — only required if you omit the column names list","True — SQL never allows changing column order in INSERT","True — column names cannot be listed in INSERT","False — SQL automatically guesses which column each value belongs to","Specifying column names lets you provide values in any order; omitting them requires exact default table order."],
[1,0,"[Final 2020/2023] True or False: UPDATE is considered a Data Manipulation Language (DML) command.",null,"True — UPDATE modifies existing rows inside a table","False — UPDATE is a DDL command","False — UPDATE modifies table structure","False — UPDATE only reads data","UPDATE manipulates existing row data, so it belongs to DML."],
[2,1,"[Final 2020] What is the difference between UPDATE and ALTER commands?",null,"UPDATE modifies existing row data (DML); ALTER modifies table structure (DDL)","UPDATE adds columns; ALTER changes cell values","UPDATE removes tables; ALTER adds rows","They do the exact same thing","UPDATE is a DML command affecting rows; ALTER is a DDL command affecting schema structure."],
[1,1,"[Final 2020/2023] True or False: There is no difference between DROP and DELETE commands.",null,"False — DROP deletes the entire table and structure; DELETE removes rows while keeping the table","True — both delete only specific rows with WHERE","True — both permanently delete the database itself","False — DELETE deletes the table structure and DROP keeps it","DROP removes the whole object; DELETE removes rows from a table (optionally filtered with WHERE)."],
[1,1,"[Final 2022] True or False: There is no difference between TRUNCATE and DROP commands.",null,"False — TRUNCATE empties all rows and keeps the structure; DROP removes the table itself","True — both remove the table definition permanently","True — both accept a WHERE clause","False — DROP keeps the table structure and TRUNCATE deletes it","TRUNCATE leaves an empty table ready for new inserts; DROP removes the table completely."],
[2,2,"[Final 2020] Which query changes all salaries equal to 3000 to 3500 in the customer table?","","UPDATE customer SET salary = 3500 WHERE salary = 3000;","ALTER TABLE customer SET salary = 3500 WHERE salary = 3000;","UPDATE customer SET salary = salary + 3500 WHERE salary = 3000;","MODIFY customer salary = 3500 WHEN salary = 3000;","UPDATE table SET col = new_val WHERE condition; updates matching rows."],
[2,2,"[Final 2020/2023] Which statement inserts (10, 'IT') into the department table?","","INSERT INTO department VALUES (10, 'IT');","ADD INTO department VALUES (10, 'IT');","INSERT department SET (10, 'IT');","UPDATE department VALUES (10, 'IT');","INSERT INTO table_name VALUES (...); adds a new row."],
[2,2,"[Final 2022] Which query changes the name of company 'urcairo' to 'urcairo_co'?","","UPDATE company SET C_name = 'urcairo_co' WHERE C_name = 'urcairo';","UPDATE company SET C_name = 'urcairo_co';","ALTER company SET C_name = 'urcairo_co' WHERE C_name = 'urcairo';","INSERT INTO company VALUES ('urcairo_co');","Always include WHERE so only 'urcairo' is renamed instead of every company."]
]];
BANK.forEach((l,i)=>{EXAM_NEW[i].forEach(r=>l.push([r[0],r[2],r[4],r[5],r[6],r[7],r[8],r[3],r[1]]))});

// Lectures 5, 6 & 7: SQL JOINs, Indexes, Constraints & Views
// Format: [level 1-3, think 0-3, question, code|null|'', CORRECT, wrong1, wrong2, wrong3, explanation]
const NEW_CH567 = [
  // ================= LECTURE 5: SQL JOINs (38 study questions) =================
  [
    [1,1,"Why do relational databases split data into multiple tables and combine them using JOINs instead of storing everything in one table?",null,
      "To avoid repeated data, waste less storage, and prevent update anomalies","Because SQL forbids tables with more than four columns","To make every query run without keys","To allow duplicate primary keys",
      "Splitting data into related tables linked by PK and FK prevents duplication and update anomalies; JOIN recombines them when needed."],
    [1,0,"In a Venn diagram of Table A (left) and Table B (right), which region represents an INNER JOIN?",null,
      "Only the overlapping center (matching rows in both tables)","All of Table A including unmatched rows","All of Table B including unmatched rows","Everything in both tables except the overlap",
      "INNER JOIN keeps only rows that have matching key values in both tables."],
    [1,0,"[QBank] Which type of JOIN returns ONLY rows with matching values in both tables?",null,
      "INNER JOIN","LEFT JOIN","RIGHT JOIN","FULL OUTER JOIN",
      "INNER JOIN (often written simply as JOIN) returns only rows where the join condition matches in both tables."],
    [1,0,"[QBank] What does a LEFT JOIN (LEFT OUTER JOIN) return?",null,
      "All rows from the left table and matching rows from the right table (NULL where unmatched)","Only rows that match in both tables","All rows from the right table and matching rows from the left table","Only rows that do not match in either table",
      "LEFT JOIN preserves every row from the left table and fills right-table columns with NULL when no match exists."],
    [1,0,"What does a RIGHT JOIN (RIGHT OUTER JOIN) return?",null,
      "All rows from the right table and matching rows from the left table (NULL where unmatched)","All rows from the left table and matching rows from the right table","Only rows matching in both tables","Rows sorted from right to left",
      "RIGHT JOIN preserves every row from the right table and fills unmatched left-table columns with NULL."],
    [1,0,"[QBank] What does a FULL OUTER JOIN do?",null,
      "Returns all rows from both tables, matching where possible and using NULL for unmatched sides (combining LEFT and RIGHT JOIN)","Returns only matching rows","Returns only unmatched rows","Deletes unmatched rows from both tables",
      "FULL OUTER JOIN combines the results of LEFT JOIN and RIGHT JOIN so no row from either table is lost."],
    [1,0,"[QBank] Which keyword specifies the matching condition in a SQL JOIN?",null,
      "ON","GROUP BY","HAVING","LIMIT",
      "The ON clause defines how rows from the two tables relate (e.g., ON c.customer_id = o.customer_id)."],
    [2,1,"How can you simulate a FULL OUTER JOIN in MySQL (which does not support it natively)?",null,
      "Combine a LEFT JOIN and a RIGHT JOIN using UNION","Use INNER JOIN with OR","Use DOUBLE JOIN","Use OUTER SELECT",
      "LEFT JOIN ... UNION ... RIGHT JOIN returns all matched rows once plus unmatched rows from both tables."],
    [2,1,"Which query is equivalent to: SELECT * FROM A RIGHT JOIN B ON A.id = B.a_id;?",
      `SELECT * FROM A RIGHT JOIN B ON A.id = B.a_id;`,
      "SELECT * FROM B LEFT JOIN A ON A.id = B.a_id;","SELECT * FROM B INNER JOIN A ON A.id = B.a_id;","SELECT * FROM A LEFT JOIN B ON A.id = B.a_id;","SELECT * FROM A FULL JOIN B ON A.id = B.a_id;",
      "Swapping the table order converts any RIGHT JOIN into an identical LEFT JOIN."],
    [1,1,"What is the purpose of writing c and o in FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id?",
      `SELECT c.customer_name, o.product_name
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id;`,
      "Table aliases that make queries shorter and easier to read","Column renames saved permanently in the schema","Indexes created automatically during the query","Primary keys declared inline",
      "c and o are temporary table aliases used inside the query to qualify column names concisely."],
    [2,3,"What happens if you select customer_id without a table prefix/alias when joining customers and orders (both have a customer_id column)?",
      `SELECT customer_id, order_id
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id;`,
      "SQL raises an ambiguous column name error","SQL automatically picks the larger value","SQL sums both customer_id values","SQL returns NULL for customer_id",
      "When two joined tables share a column name, you must qualify it as c.customer_id or o.customer_id."],
    [2,2,"Using the Online Store tables (customers & orders), how many rows does an INNER JOIN return?",
      `SELECT c.customer_name, o.product_name
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id;`,
      "5 rows","7 rows","3 rows","2 rows",
      "Every row in orders (5 orders total: 2 for Ahmed, 1 for Fatima, 2 for Omar) matches a customer. Sara and Laila have no orders, so they are excluded."],
    [2,2,"Using the Online Store tables (customers & orders), how many rows does a LEFT JOIN from customers to orders return?",
      `SELECT c.customer_name, o.product_name
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id;`,
      "7 rows","5 rows","10 rows","2 rows",
      "The 5 matched order rows plus 2 unmatched customer rows (Sara Mohamed and Laila Samir with NULL order columns) total 7 rows."],
    [2,2,"Using the Online Store tables (customers & orders), which customers are returned by this query?",
      `SELECT c.customer_name
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;`,
      "Sara Mohamed and Laila Samir","Ahmed Ali, Fatima Hassan, and Omar Khalil","Only Ahmed Ali","No rows are returned",
      "LEFT JOIN keeps all customers, and WHERE o.order_id IS NULL filters down to those with zero matching orders: Sara and Laila."],
    [3,3,"Using the Online Store tables (customers & orders), what does COUNT(o.order_id) return for Sara Mohamed vs COUNT(*) in this query?",
      `SELECT c.customer_name, COUNT(o.order_id) AS orders_col, COUNT(*) AS all_rows
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name;`,
      "COUNT(o.order_id) returns 0; COUNT(*) returns 1","Both return 0","Both return 1","COUNT(o.order_id) returns 1; COUNT(*) returns 0",
      "Sara has 1 unmatched row with NULL in o.order_id. COUNT(o.order_id) ignores NULL (0), while COUNT(*) counts the row itself (1)."],
    [2,2,"Using the Online Store tables (customers & orders), what is Ahmed Ali's total spending returned by this query?",
      `SELECT c.customer_name, SUM(o.amount) AS total_spent
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id
WHERE c.customer_name = 'Ahmed Ali'
GROUP BY c.customer_id, c.customer_name;`,
      "1225","1200","365","75",
      "Ahmed placed order 101 (Laptop: 1200) and order 102 (Mouse: 25), so 1200 + 25 = 1225."],
    [2,2,"Using the Online Store tables (customers & orders), what does Omar Khalil's total order amount equal?",
      `SELECT c.customer_name, SUM(o.amount) AS total_spent
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id
WHERE c.city = 'Riyadh'
GROUP BY c.customer_name;`,
      "365","350","1225","15",
      "Omar Khalil (Riyadh) ordered a Monitor (350) and a USB Cable (15): 350 + 15 = 365."],
    [2,2,"Using the School tables (students & grades), how many rows does students LEFT JOIN grades return?",
      `SELECT s.student_name, g.subject, g.score
FROM students s
LEFT JOIN grades g ON s.student_id = g.student_id;`,
      "7 rows","5 rows","2 rows","3 rows",
      "There are 5 grade rows for students 1, 2, and 3, plus 2 unmatched rows for Ziad Omar and Mona Khalil (NULL grades) = 7 rows."],
    [2,2,"Using the School tables (students & grades), which students are returned when filtering WHERE g.grade_id IS NULL after a LEFT JOIN?",
      `SELECT s.student_name
FROM students s
LEFT JOIN grades g ON s.student_id = g.student_id
WHERE g.grade_id IS NULL;`,
      "Ziad Omar and Mona Khalil","Nour Hassan and Karim Ahmed","Salma Ali only","All five students",
      "Students 4 (Ziad Omar) and 5 (Mona Khalil) have no matching rows in grades, so their grade_id is NULL."],
    [2,2,"Using the HR tables (departments & employees), how many rows does departments RIGHT JOIN employees return?",
      `SELECT d.dept_name, e.emp_name
FROM departments d
RIGHT JOIN employees e ON d.dept_id = e.dept_id;`,
      "5 rows","6 rows","4 rows","1 row",
      "RIGHT JOIN keeps all 5 employees. Since every employee belongs to a valid department, all 5 rows match (Marketing is excluded)."],
    [2,2,"Using the HR tables (departments & employees), which department has NO employees?",
      `SELECT d.dept_name
FROM departments d
LEFT JOIN employees e ON d.dept_id = e.dept_id
WHERE e.emp_id IS NULL;`,
      "Marketing","IT","Finance","Sales",
      "Departments 1 (IT), 2 (HR), 3 (Sales), and 5 (Finance) have employees; only department 4 (Marketing) has no matching employee rows."],
    [3,3,"Why does adding WHERE o.amount > 100 after a LEFT JOIN often behave like an INNER JOIN?",
      `SELECT c.customer_name, o.amount
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
WHERE o.amount > 100;`,
      "Unmatched rows have NULL for o.amount, and NULL > 100 is not TRUE so WHERE drops them","SQL automatically rewrites LEFT JOIN whenever WHERE is present","LEFT JOIN forbids numeric comparisons","o.amount is deleted before the join runs",
      "Filtering on a right-table column in WHERE discards the NULL-padded unmatched rows, effectively turning the LEFT JOIN into an INNER JOIN."],
    [2,1,"Which join keyword is shorthand for INNER JOIN in standard SQL?",null,
      "JOIN","OUTER JOIN","LEFT","UNION",
      "Writing FROM a JOIN b ON ... defaults to INNER JOIN."],
    [3,2,"In an e-commerce schema with orders and order_items (where one order can have multiple items), why should you use COUNT(DISTINCT o.order_id)?",
      `SELECT c.customer_name, COUNT(DISTINCT o.order_id) AS num_orders
FROM customers c
JOIN orders o ON c.customer_id = o.customer_id
JOIN order_items oi ON o.order_id = oi.order_id
GROUP BY c.customer_id, c.customer_name;`,
      "To avoid double-counting an order that appears once per item after joining order_items","Because COUNT(*) is forbidden in multi-table joins","To count only cancelled orders","To sort order IDs alphabetically",
      "Joining orders to order_items repeats the same order_id for each line item; COUNT(DISTINCT o.order_id) counts unique orders."],
    [2,2,"Which expression calculates total line-item revenue across order_items(quantity, price_per_unit) when joining orders and order_items?",
      `SELECT c.customer_name, ______ AS revenue
FROM customers c
JOIN orders o ON c.customer_id = o.customer_id
JOIN order_items oi ON o.order_id = oi.order_id
GROUP BY c.customer_id, c.customer_name;`,
      "SUM(oi.quantity * oi.price_per_unit)","COUNT(oi.quantity + oi.price_per_unit)","MAX(oi.quantity) * COUNT(oi.price_per_unit)","SUM(o.order_id)",
      "Multiply quantity by unit price per item row and sum across all rows in the customer's group."],
    [2,2,"How do you find products that have NEVER been ordered using products and order_items?",
      `SELECT p.product_name
FROM products p
LEFT JOIN order_items oi ON p.product_id = oi.product_id
______;`,
      "WHERE oi.item_id IS NULL","WHERE oi.item_id = 0","WHERE p.product_id IS NULL","INNER JOIN orders o",
      "A LEFT JOIN preserves all products; rows where the right-side key (oi.item_id) is NULL were never ordered."],
    [2,2,"Which aggregate function inside a JOIN returns the date of each customer's MOST RECENT order?",null,
      "MAX(o.order_date)","MIN(o.order_date)","COUNT(o.order_date)","SUM(o.order_date)",
      "MAX() on a date column returns the latest (most recent) order date."],
    [3,2,"To list every student together with their enrolled course names and instructors (including students with zero enrollments), how should you chain the joins?",
      `SELECT s.student_name, c.course_name, i.instructor_name
FROM students s
______ enrollments e ON s.student_id = e.student_id
______ courses c ON e.course_id = c.course_id
______ instructors i ON c.instructor_id = i.instructor_id;`,
      "LEFT JOIN … LEFT JOIN … LEFT JOIN","INNER JOIN … LEFT JOIN … INNER JOIN","RIGHT JOIN … RIGHT JOIN … RIGHT JOIN","INNER JOIN … INNER JOIN … LEFT JOIN",
      "Keep using LEFT JOIN down the chain; switching back to INNER JOIN on a later table would drop unmatched rows whose join keys are NULL."],
    [3,3,"What happens if you accidentally omit the ON condition when joining two tables of 5 rows each (e.g., CROSS JOIN / Cartesian product)?",
      `SELECT * FROM customers, orders;`,
      "It pairs every row of customers with every row of orders (5 × 5 = 25 rows)","It returns only 5 matching rows","It returns 0 rows","It deletes duplicate rows automatically",
      "Without a join condition, every row of table A combines with every row of table B (Cartesian product: M × N rows)."],
    [2,2,"How do you find how many students are enrolled in each course using courses and enrollments (including courses with 0 students)?",
      `SELECT c.course_name, COUNT(e.student_id) AS enrolled
FROM courses c
LEFT JOIN enrollments e ON c.course_id = e.course_id
GROUP BY c.course_id, c.course_name;`,
      "LEFT JOIN courses to enrollments and use COUNT(e.student_id) with GROUP BY","INNER JOIN courses to enrollments and use COUNT(*)","LEFT JOIN courses to enrollments and use COUNT(*)","RIGHT JOIN courses to enrollments without GROUP BY",
      "LEFT JOIN keeps empty courses, and COUNT(e.student_id) returns 0 (instead of 1) for unmatched courses."],
    [2,2,"In a 4-table e-commerce query connecting customers → orders → order_items → products, how many ON clauses are required?",null,
      "3 ON clauses (one for each JOIN between 4 tables)","4 ON clauses","2 ON clauses","1 ON clause",
      "Joining N tables together requires N − 1 join conditions: 4 − 1 = 3 ON clauses."],
    [2,2,"Which query lists all customers ordered by their total order amount from highest to lowest?",
      `SELECT c.customer_name, COALESCE(SUM(o.amount), 0) AS total
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name
ORDER BY total DESC;`,
      "The query shown above with LEFT JOIN, GROUP BY, and ORDER BY total DESC","Use INNER JOIN without GROUP BY","Use WHERE SUM(o.amount) DESC","Use ORDER BY c.customer_name ASC",
      "LEFT JOIN includes customers with no orders (COALESCE turns NULL sum to 0), GROUP BY aggregates per customer, and ORDER BY total DESC sorts highest first."],
    [2,1,"True or False: In a LEFT JOIN, if one left row matches three right rows, that left row appears three times in the result.",null,
      "True — one output row per matching pair","False — LEFT JOIN always returns the exact row count of the left table","False — SQL merges all three matches into one comma-separated cell","False — only the first match is returned",
      "A JOIN produces a row for every matching pair, so a left row matching 3 right rows appears 3 times."],
    [2,2,"[Final 2021] Using employee(Emp_ID, Name, Street, city), works(Emp_ID, C_no, salary), and company(C_no, C_name), which query displays employee id, name, company name, and salary?",
      `-- employee(Emp_ID, Name, Street, city)
-- works(Emp_ID, C_no, salary)
-- company(C_no, C_name)`,
      "SELECT e.Emp_ID, e.Name, c.C_name, w.salary FROM employee e JOIN works w ON e.Emp_ID = w.Emp_ID JOIN company c ON w.C_no = c.C_no;","SELECT e.Emp_ID, e.Name, c.C_name, w.salary FROM employee e, company c;","SELECT * FROM employee JOIN company ON employee.Emp_ID = company.C_no;","SELECT Emp_ID, Name, C_name, salary FROM works;",
      "The works table links employee and company, so chain two INNER JOINs: employee → works → company."],
    [3,2,"[Final 2021/2022] Given employee(Emp_ID, Name, city), works(Emp_ID, C_no, salary), and company(C_no, C_name, city), which query finds employees living in the same city as the company they work for?",null,
      "SELECT e.Name FROM employee e JOIN works w ON e.Emp_ID = w.Emp_ID JOIN company c ON w.C_no = c.C_no WHERE e.city = c.city;","SELECT e.Name FROM employee e JOIN company c ON e.city = c.city;","SELECT Name FROM employee WHERE city = 'company';","SELECT e.Name FROM employee e LEFT JOIN works w ON e.Emp_ID = w.Emp_ID WHERE e.city IS NULL;",
      "Join employee → works → company to pair each employee with their actual employer, then filter WHERE e.city = c.city."],
    [2,2,"[Final 2020] Using student(ID, Name, D_no) and department(D_no, D_name), which query finds names of students starting with 'a' who are in the 'math' department?",null,
      "SELECT s.Name FROM student s JOIN department d ON s.D_no = d.D_no WHERE s.Name LIKE 'a%' AND d.D_name = 'math';","SELECT s.Name FROM student s JOIN department d ON s.ID = d.D_no WHERE s.Name LIKE '%a';","SELECT Name FROM student WHERE Name = 'a%' OR D_no = 'math';","SELECT s.Name FROM student s LEFT JOIN department d ON s.D_no = d.D_no WHERE d.D_name = 'a%';",
      "Join student and department on D_no, then combine LIKE 'a%' and d.D_name = 'math' with AND."],
    [3,2,"[Final 2023] Using employee(Emp_ID, Name, address, city) and works(Emp_ID, d_no, salary), how do you list pairs of distinct employees who work in the SAME department?",
      `-- employee(Emp_ID, Name, address, city)
-- works(Emp_ID, d_no, salary)`,
      "Join works w1 to works w2 ON w1.d_no = w2.d_no AND w1.Emp_ID < w2.Emp_ID (self-join)","Use SELECT * FROM employee LEFT JOIN works ON employee.city = works.d_no","Use TRUNCATE on non-matching departments","Join employee to department without works",
      "A self-join on works matches two rows with the same d_no; w1.Emp_ID < w2.Emp_ID avoids pairing an employee with themselves or duplicating reversed pairs."],
    [2,1,"True or False: Joining two tables requires the foreign key column name to be identical to the primary key column name.",null,
      "False — column names can differ as long as their data types are compatible and the ON clause matches them","True — SQL forbids joining differently named columns","True — only columns named id can be joined","False — JOIN works even if columns are completely unrelated types",
      "For example, ON e.dept_code = d.d_id works cleanly whenever both columns hold compatible values."]
  ],

  // ================= LECTURE 6: Indexes (36 study questions) =================
  [
    [1,0,"[QBank] What is the primary purpose of an index in SQL?",null,
      "To speed up data retrieval (SELECT, WHERE, JOIN, ORDER BY, GROUP BY)","To enforce referential integrity between tables","To compress rows to remove duplicates","To normalize tables into 3NF",
      "An index is a separate sorted lookup structure (like a book's index) that lets the DBMS locate rows quickly instead of scanning every page."],
    [1,1,"Which real-world analogy best explains how a database index works?",null,
      "Looking up a topic in a book's back-of-book index instead of reading every single page","Shredding a book into separate random pages","Locking a book inside a safe","Photocopying the entire book for every reader",
      "An index stores sorted column values plus pointers to the matching rows, avoiding a slow page-by-page full table scan."],
    [1,0,"What is it called when the database reads EVERY row in a table from start to finish because no suitable index exists?",null,
      "Full table scan","Binary lookup","Clustered seek","Index merge",
      "Without an index, the DBMS must inspect every row one by one (full table scan), which is slow on large tables."],
    [1,0,"[QBank] Which SQL statement creates an index?",null,
      "CREATE INDEX idx_last_name ON employees(last_name);","ALTER INDEX employees ADD last_name;","ADD INDEX idx_last_name TO employees(last_name);","INSERT INDEX last_name ON employees;",
      "CREATE INDEX index_name ON table_name(column_name); creates a standard non-unique index."],
    [1,0,"[Final 2020] True or False: Indexes can usually be created for both primary and secondary keys.",null,
      "True","False — indexes are only allowed on primary keys","False — indexes are only allowed on foreign keys","False — SQL forbids more than one index per table",
      "Primary keys receive an automatic index, and you can also create indexes on secondary keys (foreign keys, unique keys, and frequently searched columns)."],
    [1,1,"Which type of index is created AUTOMATICALLY by the DBMS when you define a PRIMARY KEY?",null,
      "Primary Key index","Full-Text index","Composite index on all columns","Temporary cache index",
      "Every RDBMS automatically indexes the PRIMARY KEY so lookups and uniqueness checks stay fast."],
    [2,1,"What two things does CREATE UNIQUE INDEX idx_email ON customers(email); accomplish?",
      `CREATE UNIQUE INDEX idx_email ON customers(email);`,
      "Speeds up email searches AND prevents duplicate email values","Only speeds up searches; duplicates remain allowed","Encrypts all emails on disk","Deletes rows with NULL emails",
      "A UNIQUE index enforces uniqueness while also accelerating queries filtering on that column."],
    [1,1,"In which situation SHOULD you generally create an index?",null,
      "On columns frequently used in WHERE, JOIN, ORDER BY, or GROUP BY on large tables","On a 20-row lookup table of country codes","On a boolean is_active column with only 2 values","On a column updated thousands of times per second and never queried",
      "Indexes shine on large, read-heavy tables and columns heavily used in filtering, joining, sorting, or grouping."],
    [2,1,"When is it usually NOT beneficial to create an index?",null,
      "On very small tables (<1000 rows), low-cardinality columns, or heavily updated rarely queried columns","On foreign key columns in a 1-million-row table","On email columns used in login WHERE queries","On timestamp columns used in ORDER BY DESC",
      "On tiny tables a scan is already instant, low-cardinality indexes rarely filter out enough rows, and write-heavy columns pay maintenance overhead."],
    [2,1,"What is the notable exception in the Hospital case study where a LOW-cardinality column (blood_type, only 8 values) IS still indexed?",null,
      "Critical emergency searches need instant filtering by blood_type","blood_type is automatically a primary key","Indexes are free on text columns","Hospital databases forbid full table scans",
      "Even though blood_type has only 8 distinct values, emergency medical queries justify indexing it for rapid matching."],
    [2,2,"Given this composite index, which query CANNOT efficiently use it according to the leftmost prefix rule?",
      `CREATE INDEX idx_city_age ON customers(city, age);`,
      "SELECT * FROM customers WHERE age = 25;","SELECT * FROM customers WHERE city = 'Cairo';","SELECT * FROM customers WHERE city = 'Cairo' AND age = 25;","SELECT * FROM customers WHERE city = 'Cairo' AND age > 20;",
      "Composite indexes are ordered left-to-right: (city, age) accelerates queries starting with city, NOT queries filtering only on age."],
    [2,1,"What does the 'leftmost prefix rule' mean for a composite index on (col1, col2, col3)?",null,
      "Queries can use the index for (col1), (col1, col2), or (col1, col2, col3) — starting from the leftmost column","Only the rightmost column is indexed","The index can only be used in LEFT JOINs","Column names must be sorted alphabetically",
      "A B-tree composite index sorts first by col1, then col2, then col3, so lookups must include the leading column(s)."],
    [2,2,"For a query filtering WHERE city = 'Cairo' AND gender = 'F', which composite index column order is BETTER?",null,
      "(city, gender) — most selective (high-cardinality) column first","(gender, city) — fewest distinct values first","Both perform identically in every scenario","Create a single index on gender only",
      "Putting the higher-cardinality/more selective column (city) first narrows down rows much faster than gender (only 2–3 values)."],
    [3,2,"For WHERE status = 'Pending' AND order_date > '2024-01-01', which composite index follows the equality-before-range rule?",
      `SELECT * FROM orders
WHERE status = 'Pending' AND order_date > '2024-01-01';`,
      "CREATE INDEX idx_status_date ON orders(status, order_date);","CREATE INDEX idx_date_status ON orders(order_date, status);","CREATE INDEX idx_date ON orders(order_date);","CREATE FULLTEXT INDEX idx_status ON orders(status);",
      "Always place equality predicates (=) before range predicates (>, <, BETWEEN) so the database jumps directly to the matching partition and scans the range."],
    [2,2,"Why does LIKE '%Engineer%' fail to use a standard B-tree index on job_title?",
      `SELECT * FROM job_postings
WHERE job_title LIKE '%Engineer%';`,
      "A leading wildcard (%) means the search does not match from the beginning of the sorted string","Standard indexes only support integers","LIKE is always a syntax error on indexed columns","The word Engineer is too long",
      "B-tree indexes sort from the first character left-to-right; a leading % forces a scan (use a FULLTEXT index with MATCH ... AGAINST instead)."],
    [2,2,"In MySQL, which index type and query syntax efficiently searches keywords inside long text columns like job_title or description?",null,
      "CREATE FULLTEXT INDEX with MATCH(col) AGAINST('keyword')","CREATE UNIQUE INDEX with LIKE '%keyword%'","CREATE PRIMARY INDEX with CONTAINS","CREATE DESC INDEX with BETWEEN",
      "MySQL FULLTEXT indexes tokenize text so MATCH(...) AGAINST(...) searches anywhere inside strings without a full table scan."],
    [2,2,"In the Job Portal case study, which index optimizes active jobs sorted newest-first?",
      `SELECT * FROM job_postings
WHERE is_active = TRUE
ORDER BY post_date DESC;`,
      "CREATE INDEX idx_active_postdate ON job_postings(is_active, post_date DESC);","CREATE INDEX idx_post_active ON job_postings(post_date ASC, is_active);","CREATE UNIQUE INDEX idx_active ON job_postings(is_active);","DROP INDEX idx_active ON job_postings;",
      "Putting the equality filter (is_active) first followed by post_date DESC lets the database read active rows already sorted newest-first."],
    [1,0,"[QBank] Which type of index rearranges the PHYSICAL storage order of rows in a table?",null,
      "Clustered index","Non-clustered index","Full-text index","Composite secondary index",
      "A clustered index defines the physical sort order of the table's rows themselves, unlike non-clustered indexes which store separate pointers."],
    [1,0,"[QBank] How many clustered indexes can a single table have?",null,
      "One","Unlimited","Two","None",
      "Rows in a table can be physically sorted in only ONE order at a time, so a table can have at most one clustered index."],
    [2,1,"How do you drop an index named idx_email on table customers in MySQL/SQL Server vs PostgreSQL/SQLite?",null,
      "MySQL/SQL Server: DROP INDEX idx_email ON customers; — PostgreSQL/SQLite: DROP INDEX idx_email;","Both use: DELETE INDEX idx_email;","Both use: DROP idx_email FROM customers;","Indexes cannot be dropped once created",
      "MySQL and SQL Server require ON table_name; PostgreSQL and SQLite use globally unique index names so DROP INDEX idx_email; suffices."],
    [2,1,"Which command displays all indexes on the customers table in MySQL?",null,
      "SHOW INDEX FROM customers;","SELECT * FROM pg_indexes WHERE tablename = 'customers';","EXEC sp_helpindex 'customers';","LIST INDEXES customers;",
      "MySQL uses SHOW INDEX FROM table_name; PostgreSQL queries pg_indexes; SQL Server runs EXEC sp_helpindex."],
    [2,1,"Which PostgreSQL query lists all indexes defined on the customers table?",null,
      "SELECT * FROM pg_indexes WHERE tablename = 'customers';","SHOW INDEX FROM customers;","EXEC sp_helpindex 'customers';","DESCRIBE INDEX customers;",
      "PostgreSQL exposes index metadata via the pg_indexes system view."],
    [2,1,"Which SQL Server command views indexes on the customers table?",null,
      "EXEC sp_helpindex 'customers';","SHOW INDEX FROM customers;","SELECT * FROM pg_indexes WHERE tablename = 'customers';","SHOW CREATE INDEX customers;",
      "SQL Server provides the stored procedure sp_helpindex to inspect table indexes."],
    [1,1,"What are the main TRADE-OFFS (disadvantages) of adding many indexes to a table?",null,
      "Slower INSERT/UPDATE/DELETE operations and extra disk space and memory (RAM) usage","Slower SELECT queries and lost foreign keys","Tables become read-only immediately","Queries start returning duplicate rows",
      "Every write must also update affected indexes, costing write speed, disk storage, and RAM."],
    [2,1,"An analytics database receives 95% SELECT reads and 5% INSERT writes, whereas a logging table receives 95% INSERT writes and 5% reads. Which benefits more from rich indexing?",null,
      "The read-heavy analytics database","The write-heavy logging table","Both suffer equally","Neither should ever have indexes",
      "Read-heavy workloads gain massive speedups from indexes; write-heavy tables pay index update overhead on almost every row written."],
    [2,2,"In MySQL EXPLAIN output, what does type: ALL tell you about the query?",
      `EXPLAIN SELECT * FROM orders WHERE customer_id = 42;
-- Output shows: type = ALL, key = NULL`,
      "The query performed a full table scan (did not use an index — bad for large tables)","The query used ALL indexes in parallel (optimal)","The query matched ALL columns as unique keys","The query returned all results from RAM cache",
      "type: ALL with key: NULL indicates a full table scan; type: ref or type: const means an index is being used efficiently."],
    [2,2,"In MySQL EXPLAIN output, what do type: ref or type: const indicate?",null,
      "Good — the database is using an index for fast lookup","Bad — a full table scan occurred","Error — the index is corrupted","Warning — the table has no primary key",
      "ref (non-unique index lookup) and const (primary/unique single-row lookup) confirm index usage."],
    [3,3,"Why does this query FAIL to use a normal B-tree index on the email column?",
      `SELECT * FROM customers
WHERE UPPER(email) = 'AHMED@MAIL.COM';`,
      "Wrapping the indexed column in a function like UPPER() prevents using the plain index on email","email strings cannot be uppercase","Indexes ignore VARCHAR columns","= cannot be used with string literals",
      "Applying a function to an indexed column hides the raw sorted values; avoid wrapping indexed columns (or use a functional/case-insensitive collation index)."],
    [2,3,"You already have CREATE INDEX idx_a_b ON orders(customer_id, order_date);. Why is CREATE INDEX idx_a ON orders(customer_id); considered a REDUNDANT index?",null,
      "Because the leftmost prefix of (customer_id, order_date) already serves queries filtering only by customer_id","Because customer_id can never be indexed","Because SQL forbids naming an index idx_a","Because two indexes cannot share the same table",
      "By the leftmost prefix rule, (A, B) handles A lookups automatically, so a separate index on (A) wastes space and slows writes."],
    [2,1,"Which anti-pattern describes creating 20+ indexes on a single table?",null,
      "Over-indexing (best practice is typically ~5–10 well-chosen indexes per table)","Leftmost prefixing","Normalization","Clustered sorting",
      "Over-indexing slows writes and wastes memory/disk; keep only indexes that genuinely serve critical queries."],
    [2,1,"Which MySQL metadata table helps DBAs inspect existing indexes (and spot unused or redundant ones)?",null,
      "information_schema.statistics","information_schema.tables_only","sys.dual_rows","mysql.trash_idx",
      "information_schema.statistics lists every index and column across schemas in MySQL."],
    [2,1,"Which command rebuilds/optimizes fragmented indexes on a table in MySQL?",null,
      "OPTIMIZE TABLE customers;","DROP TABLE customers;","TRUNCATE INDEX customers;","REBUILD ALL customers;",
      "MySQL uses OPTIMIZE TABLE (SQL Server uses ALTER INDEX ALL ON ... REBUILD; PostgreSQL uses REINDEX TABLE)."],
    [2,1,"Which command rebuilds fragmented indexes in PostgreSQL?",null,
      "REINDEX TABLE customers;","OPTIMIZE TABLE customers;","EXEC sp_helpindex 'customers';","SHOW INDEX FROM customers;",
      "PostgreSQL uses REINDEX TABLE to rebuild corrupted or bloated indexes."],
    [2,2,"For a sales table queried with WHERE salesperson_id = ? AND sale_date >= ?, which index is BEST?",null,
      "CREATE INDEX idx_sp_date ON sales(salesperson_id, sale_date);","CREATE INDEX idx_date_sp ON sales(sale_date, salesperson_id);","CREATE INDEX idx_region ON sales(region);","No index is possible on dates",
      "Equality column (salesperson_id) first, range column (sale_date) second."],
    [2,2,"For a sales table queried with WHERE region = ? ORDER BY sale_date DESC, which index avoids an extra sort step?",null,
      "CREATE INDEX idx_region_date ON sales(region, sale_date DESC);","CREATE INDEX idx_date_only ON sales(sale_date ASC);","CREATE UNIQUE INDEX idx_region ON sales(region);","CREATE FULLTEXT INDEX idx_region ON sales(region);",
      "Filtering on region first and sorting sale_date DESC matches the exact access pattern."],
    [2,1,"True or False: Creating an index changes the logical result rows returned by a SELECT query.",null,
      "False — indexes change query speed, not the logical data returned","True — indexes remove duplicate rows automatically","True — indexes hide rows containing NULL","False — indexes only work on INSERT statements",
      "An index is purely a performance optimization structure; it never alters which logical records match a query (except a UNIQUE index preventing invalid inserts)."]
  ],

  // ================= LECTURE 7: Constraints & Views (42 study questions) =================
  [
    [1,0,"[Final 2023] What is an SQL constraint?",null,
      "A rule enforced on table columns to guarantee accurate, valid, and consistent data","A temporary alias used inside SELECT queries","A command that backs up the entire database","A visual chart showing query execution time",
      "Constraints enforce data integrity rules automatically at the database level (NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT)."],
    [1,0,"[QBank] Which SQL keyword introduces a named rule on a column or table?",null,
      "CONSTRAINT","RESTRICT","FORCE","VIEW",
      "CONSTRAINT constraint_name ... lets you define a named rule (making errors readable and dropping/altering easy)."],
    [1,0,"[QBank] Which constraint ensures that a column CANNOT contain NULL values?",null,
      "NOT NULL","UNIQUE","DEFAULT","CHECK",
      "NOT NULL makes a column mandatory so every row must supply a non-NULL value."],
    [1,0,"[QBank/Final 2022] True or False: The UNIQUE constraint ensures that all non-NULL values in a column are distinct.",null,
      "True","False — UNIQUE allows identical duplicate values","False — UNIQUE only checks text length","False — UNIQUE deletes duplicate rows automatically",
      "UNIQUE rejects duplicate values in the constrained column(s) while still allowing NULL in standard SQL."],
    [1,1,"[Final 2020] True or False: A PRIMARY KEY does not allow NULL values, whereas a UNIQUE key allows multiple NULL values in standard SQL (ANSI/MySQL/PostgreSQL).",null,
      "True (note: SQL Server allows only one NULL by default)","False — PRIMARY KEY allows NULLs","False — UNIQUE converts NULLs to 0","False — both forbid every NULL across all DBMSs",
      "PRIMARY KEY combines NOT NULL + UNIQUE; in ANSI SQL, MySQL, and PostgreSQL, UNIQUE allows multiple NULLs (SQL Server limits UNIQUE to a single NULL by default)."],
    [1,1,"[Final 2022] True or False: Primary Key allows NULL values whereas Unique key does not accept NULL values.",null,
      "False — that statement is completely reversed","True — PK accepts NULLs by default","True — UNIQUE forbids NULLs in every database","False — neither allows values to be unique",
      "It is the opposite: PRIMARY KEY forbids NULLs, while UNIQUE accepts NULLs (in ANSI SQL/MySQL/PostgreSQL)."],
    [1,1,"[Final 2022] True or False: By default, each attribute (column) can take NULL values except for the primary key.",null,
      "True — unless NOT NULL is explicitly specified","False — every column is NOT NULL by default","False — only text columns can be NULL","True — even primary keys accept NULL by default",
      "Without a NOT NULL or PRIMARY KEY constraint, columns are nullable by default."],
    [1,0,"[QBank] Which constraint ensures that values in a column satisfy a specific Boolean condition (e.g., price > 0)?",null,
      "CHECK","UNIQUE","DEFAULT","FOREIGN KEY",
      "CHECK evaluates a custom validation rule on every INSERT/UPDATE (e.g., CHECK (price > 0))."],
    [1,0,"[QBank] What is the purpose of the DEFAULT constraint?",null,
      "To supply an automatic fallback value when no value is provided during INSERT","To force every value to be unique","To link two tables together","To prohibit NULL during UPDATE",
      "DEFAULT fills omitted columns automatically (e.g., DEFAULT 'Draft' or DEFAULT CURRENT_TIMESTAMP)."],
    [1,0,"[QBank] Which clause creates a valid FOREIGN KEY reference to another table's primary key?",null,
      "REFERENCES another_table(column_name)","CONNECTS another_table(column_name)","JOINS another_table(column_name)","LINKS another_table(column_name)",
      "FOREIGN KEY (col) REFERENCES parent_table(pk_col) enforces referential integrity."],
    [1,0,"[QBank] What does the FOREIGN KEY constraint do?",null,
      "Links a column in a child table to a primary/unique key in a parent table to maintain referential integrity","Prevents duplicate values in an unrelated column","Sets a fallback value for empty cells","Sorts rows alphabetically on disk",
      "FOREIGN KEY ensures child rows only reference existing parent rows (preventing orphan records)."],
    [2,2,"Which step must you run FIRST before adding NOT NULL to an existing column that already contains NULL values?",
      `-- Column dept_name currently has NULL rows`,
      "UPDATE the NULL rows to a valid non-NULL value, then run ALTER TABLE ... MODIFY COLUMN ... NOT NULL","Run DROP TABLE first","Add UNIQUE before NOT NULL","Run SELECT DISTINCT",
      "Altering a column to NOT NULL fails if existing rows contain NULL; clean them with UPDATE first."],
    [2,2,"Which composite UNIQUE constraint prevents a student from enrolling in the same course twice during the SAME semester?",
      `CREATE TABLE enrollments (
  enroll_id INT PRIMARY KEY,
  student_id INT, course_id INT, semester VARCHAR(20),
  ______
);`,
      "CONSTRAINT uk_enrollment UNIQUE (student_id, course_id, semester)","CONSTRAINT uk_student UNIQUE (student_id)","PRIMARY KEY (semester)","DEFAULT (student_id, course_id)",
      "A composite UNIQUE constraint applies to the combination of columns so the exact triple cannot repeat."],
    [2,2,"What happens when you try to INSERT a row into a child table whose FOREIGN KEY value does NOT exist in the parent table?",null,
      "The INSERT fails with a foreign key constraint violation","The DBMS automatically inserts the missing parent row","The FK column silently becomes 0","The parent table is dropped",
      "Referential integrity blocks orphan child rows pointing to non-existent parent keys."],
    [2,1,"Which table creation order is required when orders has a FOREIGN KEY referencing customers?",null,
      "Create customers (parent) BEFORE orders (child)","Create orders BEFORE customers","Order never matters when foreign keys are inline","Drop both tables after each insert",
      "The referenced parent table must exist before a child table can declare a FOREIGN KEY pointing to it."],
    [2,1,"Which ON DELETE referential action automatically deletes all child rows when a parent row is deleted?",null,
      "ON DELETE CASCADE","ON DELETE RESTRICT","ON DELETE SET NULL","ON DELETE NO ACTION",
      "CASCADE propagates deletions (and updates) from the parent to dependent child rows — use carefully!"],
    [2,1,"Which ON DELETE action is the safe default that BLOCKS deleting a customer who still has existing orders?",null,
      "ON DELETE RESTRICT (or NO ACTION)","ON DELETE CASCADE","ON DELETE SET NULL","ON DELETE DEFAULT",
      "RESTRICT prevents deleting a parent record while child rows still reference it, preserving order history."],
    [2,1,"What does ON DELETE SET NULL do to a child table's foreign key column when the parent row is deleted?",null,
      "Keeps the child row and sets its foreign key value to NULL (requires the FK column to be nullable)","Deletes the entire child row","Blocks deletion of the parent row","Sets the foreign key to 0",
      "SET NULL preserves the child record while clearing the dangling link to the deleted parent."],
    [2,2,"Which CHECK constraint validates that a product's discount percentage is between 0 and 100 inclusive?",null,
      "CHECK (discount_percent >= 0 AND discount_percent <= 100)","CHECK (discount_percent > 0 OR discount_percent < 100)","CHECK (discount_percent BETWEEN 1 AND 99)","UNIQUE (discount_percent)",
      "Both lower (0) and upper (100) bounds must hold simultaneously via AND."],
    [2,2,"Which CHECK constraint guarantees that an employee's hire date is AFTER their birth date?",null,
      "CHECK (hire_date > birth_date)","CHECK (hire_date = birth_date)","CHECK (birth_date > hire_date)","DEFAULT hire_date",
      "Table-level CHECK constraints can compare two columns in the same row (hire_date > birth_date)."],
    [2,2,"Which CHECK constraint limits order status to 'Pending', 'Shipped', or 'Delivered'?",null,
      "CHECK (status IN ('Pending', 'Shipped', 'Delivered'))","CHECK (status LIKE 'Pending')","DEFAULT 'Pending' ONLY","UNIQUE (status)",
      "Combining CHECK with IN restricts the column to an allowed list of values."],
    [2,3,"What is wrong with adding CHECK (current_price = original_price) on an e-commerce products table?",null,
      "It is overly restrictive and blocks valid discounts — use CHECK (current_price <= original_price) instead","CHECK cannot compare two decimal columns","Equality (=) is banned in SQL","original_price must be a string",
      "Prices should be allowed to go down for sales; = forbids every discount!" ],
    [2,2,"A table has status VARCHAR(20) DEFAULT 'Draft'. You run: INSERT INTO posts (title, status) VALUES ('Intro', 'Published');. What value is stored in status?",
      `INSERT INTO posts (title, status) VALUES ('Intro', 'Published');`,
      "'Published' (explicit value overrides DEFAULT)","'Draft' (DEFAULT always wins)","NULL","Syntax error",
      "DEFAULT only kicks in when the column is omitted from the INSERT statement; an explicit value always overrides it."],
    [2,2,"[Final 2023] Using works(Emp_ID, d_no, salary), which statement adds a constraint ensuring every salary is strictly positive?",null,
      "ALTER TABLE works ADD CONSTRAINT chk_salary CHECK (salary > 0);","UPDATE works SET salary > 0;","ALTER TABLE works DROP CONSTRAINT salary;","CREATE INDEX chk_salary ON works(salary > 0);",
      "ALTER TABLE ... ADD CONSTRAINT name CHECK (condition); enforces positive salaries (> 0) on existing tables."],
    [2,1,"Which naming prefix convention is commonly used for Check, Foreign Key, Unique, Primary Key, and Default constraints?",null,
      "chk_, fk_, uk_, pk_, df_","ck_, ref_, un_, key_, def_","c_, f_, u_, p_, d_ only","idx_ for every constraint type",
      "Clear prefixes like pk_, fk_, chk_, uk_, and df_ make schema definitions and error messages easy to maintain."],
    [2,1,"How do you drop a UNIQUE constraint named unique_phone in MySQL?",null,
      "ALTER TABLE users DROP INDEX unique_phone;","ALTER TABLE users DROP UNIQUE unique_phone;","DROP CONSTRAINT unique_phone;","DELETE UNIQUE unique_phone FROM users;",
      "In MySQL, UNIQUE constraints are backed by an index, so dropping them uses DROP INDEX name (while FK uses DROP FOREIGN KEY)."],
    [2,1,"How do you drop a FOREIGN KEY constraint named fk_customer in MySQL?",null,
      "ALTER TABLE orders DROP FOREIGN KEY fk_customer;","ALTER TABLE orders DROP PRIMARY KEY fk_customer;","DROP INDEX fk_customer;","DELETE FOREIGN KEY fk_customer;",
      "MySQL specifically requires ALTER TABLE ... DROP FOREIGN KEY constraint_name;."],
    [2,1,"Which view/command shows table constraints across standard SQL (MySQL/PostgreSQL/SQL Server)?",null,
      "information_schema.TABLE_CONSTRAINTS (plus SHOW CREATE TABLE in MySQL / sp_helpconstraint in SQL Server)","SELECT * FROM sys_locks;","EXPLAIN CONSTRAINTS;","SHOW INDEX FROM TABLE;",
      "information_schema.TABLE_CONSTRAINTS exposes constraint metadata in standard SQL."],
    [3,3,"Two tables have circular foreign keys (Table A references Table B, AND Table B references Table A). How do you solve this when creating them?",null,
      "Create both tables first (with nullable FK) and add the second FK afterward using ALTER TABLE ... ADD FOREIGN KEY","Use TRUNCATE before CREATE TABLE","Rename both primary keys to id","Circular references are impossible to ever fix",
      "Creating the tables first and adding the back-reference with ALTER TABLE breaks the chicken-and-egg creation order problem."],
    [2,1,"What is a common mistake when declaring a child foreign key like order_id INT REFERENCES orders(order_id) without NOT NULL?",null,
      "NULL values are allowed in the FK, allowing orphan child rows that don't belong to any order","The foreign key automatically becomes a PRIMARY KEY","The table cannot store more than 10 rows","SQL drops the parent table",
      "Unless an optional relationship is intended (like SET NULL), omitting NOT NULL lets rows slip in with a NULL foreign key."],
    [1,0,"What is a SQL VIEW?",null,
      "A saved SQL query that behaves like a virtual table without storing data of its own","A physical copy of a table saved on a separate hard drive","A constraint that validates column ranges","An index that physically sorts rows",
      "A view stores only the SELECT definition and dynamically runs it whenever you query the view."],
    [1,0,"[Final 2020] True or False: A view does not have data of its own.",null,
      "True — a view is virtual and pulls live data from its base tables","False — a view always duplicates all rows physically","False — a view only stores deleted rows","True — a view can never be queried with SELECT",
      "Standard views do not hold stored rows; querying a view runs its underlying SELECT statement against the base tables."],
    [1,0,"[Final 2023] True or False: A table has its own data.",null,
      "True — base tables physically store rows on disk","False — tables are only virtual queries","False — only views store data physically","True — but tables cannot have primary keys",
      "A base table physically stores data rows; a view only stores a saved query."],
    [1,0,"[QBank] True or False: A table doesn't have data of its own.",null,
      "False — a VIEW doesn't have data of its own; a TABLE physically stores its own data","True — tables are virtual aliases","True — neither tables nor views store data","False — views store data and tables don't",
      "Watch out for this reversed exam trap! A base TABLE physically stores data; a VIEW is the virtual table without data of its own."],
    [2,1,"[Final 2021/2022] What is the main difference between a View and a Table?",null,
      "A table physically stores data rows; a view is a virtual table defined by a saved SELECT query that runs dynamically","A view stores data physically; a table stores only a query","A table cannot use WHERE; a view cannot use SELECT","There is no difference between them",
      "Tables hold actual records on disk, while views present live filtered/joined results from underlying tables without duplicating storage."],
    [1,2,"What is the basic SQL syntax to create a view?",null,
      "CREATE VIEW view_name AS SELECT columns FROM table WHERE condition;","NEW VIEW view_name FROM SELECT *;","INSERT VIEW view_name VALUES (SELECT *);","ALTER TABLE VIEW view_name AS SELECT *;",
      "CREATE VIEW name AS followed by a valid SELECT statement defines a reusable virtual table."],
    [2,1,"Why would a company create vw_Employees_Public omitting the Salary column and grant analysts access only to the view?",null,
      "Security and privacy — hiding sensitive columns while exposing safe data","To double the disk storage of employees","To bypass primary key constraints","To permanently delete the Salary column",
      "Views enforce row- and column-level security by letting users query permitted columns without direct access to sensitive base table fields."],
    [2,1,"Which of these is TRUE about querying a view built on top of another view (stacking views) or aggregating over a view with GROUP BY?",null,
      "Views can act as reusable building blocks queried just like tables (e.g., SELECT customer, SUM(total) FROM vw_CustomerOrders GROUP BY customer;)","Views can never appear in a FROM clause","You cannot use GROUP BY on a view","SQL allows only one view per database",
      "Stacking views simplifies complex reporting logic cleanly while keeping the underlying query reusable."],
    [2,1,"Which type of view is generally UPDATABLE (allows INSERT/UPDATE/DELETE) vs READ-ONLY?",null,
      "Simple single-table views (no GROUP BY/aggregates) are often updatable; complex views with GROUP BY, aggregates, or multi-table joins are typically read-only","Views with GROUP BY are updatable; single-table views are read-only","Every view in SQL is always updatable","No view can ever be read by SELECT",
      "The DBMS can map changes cleanly back to a single row in a simple 1-table view, whereas aggregated or joined rows have no unique 1-to-1 base row."],
    [2,2,"[Final 2020] Using student(ID, Name, D_no) and department(D_no, D_name), which query creates the view std_data displaying ID, Name, and D_name?",null,
      "CREATE VIEW std_data AS SELECT s.ID, s.Name, d.D_name FROM student s JOIN department d ON s.D_no = d.D_no;","CREATE TABLE std_data AS SELECT ID, Name FROM student;","SELECT VIEW std_data FROM student JOIN department;","INSERT INTO VIEW std_data VALUES (ID, Name, D_name);",
      "Join student and department inside CREATE VIEW std_data AS SELECT ... to expose ID, Name, and D_name."],
    [3,2,"[Final 2020] How do you modify the existing std_data view DEFINITION so it only shows students with grade > 60 (joining course_student)?",null,
      "Use CREATE OR REPLACE VIEW std_data AS SELECT s.ID, s.Name, d.D_name FROM student s JOIN department d ON s.D_no = d.D_no JOIN course_student cs ON s.ID = cs.ID WHERE cs.grade > 60;","Run UPDATE std_data SET grade > 60;","Run INSERT INTO std_data WHERE grade > 60;","Run ALTER TABLE std_data DELETE grade <= 60;",
      "To change the query behind an existing view (especially a multi-table read-only view), redefine it with CREATE OR REPLACE VIEW — not DML UPDATE."],
    [3,2,"[Final 2020] Using product(Pro_no, Pro_name) and Bill(No, ID, Pro_no, price), which creates product_view displaying products NOT mentioned in Bill?",null,
      "CREATE VIEW product_view AS SELECT p.Pro_no, p.Pro_name FROM product p LEFT JOIN Bill b ON p.Pro_no = b.Pro_no WHERE b.Pro_no IS NULL;","CREATE VIEW product_view AS SELECT * FROM product p JOIN Bill b ON p.Pro_no = b.Pro_no;","CREATE VIEW product_view AS SELECT * FROM Bill WHERE Pro_no IS NULL;","DELETE FROM product WHERE Pro_no IN (SELECT Pro_no FROM Bill);",
      "LEFT JOIN product to Bill and keep WHERE b.Pro_no IS NULL (or use NOT IN / NOT EXISTS) to list unsold products."]
  ]
];
NEW_CH567.forEach(list => BANK.push(list.map(r => [r[0], r[2], r[4], r[5], r[6], r[7], r[8], r[3], r[1]])));
