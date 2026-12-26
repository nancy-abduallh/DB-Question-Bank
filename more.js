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
