// Detailed step-by-step explanations for Study & Practice Exam questions.
// Shown after answering ANY question (whether Correct or Incorrect).
const DETAILED_WHY = {
  // ===== STUDY BANK: LECTURE 1 (Database basics) =====
  "What is a database?":
    "A database is an organized, structured collection of related data managed by software (a DBMS) so users and applications can store, search, retrieve, and update information efficiently.\n• Example: A university stores students, courses, and enrollments in a database instead of scattered paper files.",
  "How many tables does a flat database have?":
    "A flat database consists of a single standalone table — just like one Excel sheet or CSV file.\n• Because there are no internal links to other tables, repeated information (like a student's name and age for every course) wastes space and risks inconsistencies.",
  "What is the main problem when a flat table stores a student taking two courses?":
    "In a single flat table, every course a student enrolls in requires a new row that repeats the student's personal details (Name, Age, etc.).\n• This causes data redundancy (wasted storage) and anomalies — e.g. updating the student's name in one row but forgetting the other creates conflicting records.",
  "A department has many courses; each course has one department. This is…":
    "One row in Departments can match many rows in Courses, while each row in Courses belongs to exactly one Department.\n• That is the definition of a One-to-Many (1:N) relationship — the most common relationship in relational databases.",
  "In that department and course design, where does the foreign key DeptID go?":
    "In a One-to-Many (1:N) relationship, the foreign key always goes on the 'MANY' side.\n• Putting DeptID inside Courses lets each course point to its single department without repeating rows or storing lists inside Departments.",
  "Each faculty member has exactly one office of their own. This is…":
    "Because one faculty member links to at most one office and each office belongs to only one faculty member, this is a One-to-One (1:1) relationship.",
  "In Enrollments(EnrollmentID, StudentID, CourseID), which are foreign keys?":
    "• EnrollmentID is the PRIMARY KEY (uniquely identifies each enrollment row).\n• StudentID is a FOREIGN KEY referencing Students(StudentID).\n• CourseID is a FOREIGN KEY referencing Courses(CourseID).",
  "Junction rows are (1001,C101), (1002,C101), (1001,C102). What is true?":
    "Read the pairs carefully:\n• Student 1001 appears with BOTH C101 and C102 → 1 student takes 2 courses.\n• Course C101 appears with BOTH 1001 and 1002 → 1 course has 2 students.\n• Course C102 appears only once (with 1001). So the relationship is Many-to-Many (M:N).",
  "If a student can enroll in a course only once, which composite key fits the junction table?":
    "A composite primary key combines two columns so the pair cannot repeat.\n• (StudentID, CourseID) allows student 1001 to take C101 and C102, and allows 1002 to take C101, but blocks duplicate (1001, C101) rows.\n• Name and Age are not unique identifiers.",
  "An enrollment points to StudentID 9999, which does not exist. What is broken?":
    "Referential integrity guarantees that every foreign key value in a child table (Enrollments) matches an existing primary key value in the parent table (Students).\n• Pointing to a non-existent StudentID 9999 creates an orphan record and violates referential integrity.",
  "Only student 1001 exists and foreign keys are enforced. What happens?":
    "The INSERT tries to save student_id = 2000 in Enrollments, which does not exist in Students.\n• Because foreign key enforcement is enabled, the DBMS immediately rejects the INSERT with a foreign key (referential integrity) error rather than creating a fake student or silently inserting NULL.",
  "What relationship do faculty and office have?":
    "Look closely at the constraint: office_id INT UNIQUE REFERENCES office(office_id).\n• REFERENCES links each faculty member to one office.\n• UNIQUE prevents two faculty members from sharing the same office.\n• Together, those enforce a One-to-One (1:1) relationship.",
  "What relationship runs from departments to courses?":
    "Look at dept_id in Courses: it has REFERENCES departments(dept_id) WITHOUT a UNIQUE constraint.\n• That means many courses can store the same dept_id, while each course points to one department → One-to-Many (1:N).",
  "[Final 2020/2022] What is the main difference between a record (row) and a field (column)?":
    "• A record (row/tuple) is one complete horizontal entry describing one entity — e.g. (1003, 'Lina Sheikh', 22).\n• A field (column/attribute) is one vertical category holding the same type of data across all rows — e.g. Name or Age.",
  "[Final 2020/2023] True or False: A primary key can be made up of multiple columns.":
    "True! A primary key made of two or more columns is called a composite primary key.\n• Example: PRIMARY KEY (StudentID, CourseID) in an Enrollments table uniquely identifies each enrollment pair even though each column alone can repeat.",
  "[Final 2022] True or False: Each table can contain more than one primary key.":
    "False! Every table may have AT MOST ONE primary key.\n• Note the common exam trap: that single primary key can be composite (built from multiple columns), which is different from having two separate primary keys.",
  "[Final 2022] True or False: A relation (table) may have multiple foreign keys.":
    "True! Unlike primary keys (only one per table), a table can have as many foreign keys as it needs.\n• Example: Enrollments has StudentID (FK → Students) AND CourseID (FK → Courses).",

  // ===== STUDY BANK: LECTURE 2 (SQL: DDL and SELECT) =====
  "What is the largest value DECIMAL(3,2) can hold?":
    "In DECIMAL(p, s):\n• p = total number of digits (precision) = 3.\n• s = digits after the decimal point (scale) = 2.\n• Digits before the decimal point = p - s = 3 - 2 = 1 digit.\n• Therefore the largest positive value is 9.99 (values like 10.00 or 99.9 overflow!).",
  "What happens when 'Cat' is stored in CHAR(10)?":
    "CHAR(n) is fixed-length: it ALWAYS reserves space for all n characters, padding shorter strings like 'Cat' (3 chars) with 7 trailing spaces.\n• By contrast, VARCHAR(10) is variable-length and stores only the 3 characters actually used.",
  "age BETWEEN 19 AND 21 equals…":
    "In SQL, BETWEEN is INCLUSIVE of both boundary values.\n• So age BETWEEN 19 AND 21 matches 19, 20, and 21 — identical to age >= 19 AND age <= 21.\n• Using > and < would wrongly exclude 19 and 21.",
  "LIKE 'S%' finds values that…":
    "In SQL LIKE pattern matching:\n• '%' matches any sequence of 0 or more characters.\n• '_' matches exactly 1 single character.\n• So 'S%' matches any string starting with S (e.g. 'S', 'Sara', 'Samir').",
  "What does LIKE '_a%' match?":
    "Break the pattern left to right:\n• '_' = exactly 1 character (first character can be anything).\n• 'a' = the second character must be 'a'.\n• '%' = any sequence of 0 or more characters after it.\n• Examples that match: 'Sam', 'Laila', 'Cairo'. Examples that don't: 'Ali' (a is 1st), 'Sara' (matches!).",
  "How do you find students with no email?":
    "NULL represents a missing or unknown value, so normal comparisons like = NULL or != NULL evaluate to UNKNOWN (never TRUE).\n• Always test for missing values using IS NULL (or IS NOT NULL).",
  "ORDER BY gpa DESC LIMIT 3 returns…":
    "SQL sorts the rows FIRST using ORDER BY gpa DESC (highest GPA at the top), and THEN LIMIT 3 keeps only the top 3 rows from that sorted result.",
  "Employees: Laila (HR, 9000), Mohamed (IT, 12000), Sara (Sales, 8000). With ORDER BY department ASC, salary DESC, who is first?":
    "ORDER BY sorts columns from left to right:\n1. First sort by department ASC alphabetically: HR → IT → Sales.\n2. salary DESC only breaks ties when two employees share the SAME department.\n• Since 'HR' comes before 'IT' and 'Sales', Laila is first even though Mohamed has a higher salary.",
  "Students (age, GPA): Ahmed (20, 3.75), Fatima (19, 3.90), Khaled (21, 3.50), Sara (22, 3.85). Who matches age >= 20 AND gpa > 3.60?":
    "With AND, BOTH conditions must be true:\n• Ahmed (20, 3.75): 20 >= 20 (TRUE) AND 3.75 > 3.60 (TRUE) → MATCH ✓\n• Fatima (19, 3.90): 19 >= 20 (FALSE) → excluded ✗\n• Khaled (21, 3.50): 3.50 > 3.60 (FALSE) → excluded ✗\n• Sara (22, 3.85): 22 >= 20 (TRUE) AND 3.85 > 3.60 (TRUE) → MATCH ✓\nResult: Ahmed and Sara.",
  "Prices are 15000, 150, 800, 5000, 25. What is COUNT(*) where price BETWEEN 100 AND 1000?":
    "Check each price against 100 <= price <= 1000:\n• 15000 → NO\n• 150 → YES ✓\n• 800 → YES ✓\n• 5000 → NO\n• 25 → NO\nOnly 2 values fall inside the range, so COUNT(*) returns 2.",
  "Ahmed (Cairo, 3.75), Sara (Dubai, 3.85). Who matches city='Cairo' OR city='Dubai' AND gpa>3.8?":
    "Classic SQL operator precedence rule: AND is ALWAYS evaluated before OR (just like multiplication before addition in math).\nSQL reads the condition as:\n  city = 'Cairo' OR (city = 'Dubai' AND gpa > 3.8)\n\nCheck each student:\n• Ahmed (Cairo, 3.75): TRUE OR (FALSE AND FALSE) → TRUE OR FALSE = TRUE ✓\n• Sara (Dubai, 3.85): FALSE OR (TRUE AND TRUE) → FALSE OR TRUE = TRUE ✓\n\nResult: Both Ahmed and Sara match! ('Sara only' would only be right if there were parentheses around the OR.)",
  "Why does this query fail?":
    "SQL enforces a strict clause order:\n  SELECT → FROM → WHERE → GROUP BY → ORDER BY → LIMIT\n• Here, ORDER BY gpa appears BEFORE WHERE age > 20, which causes a syntax error.",
  "Departments are Sales, IT, HR, IT, Sales. How many rows return?":
    "GROUP BY department merges rows that share the same department name into one summary row per distinct value:\n• Group 1: Sales (count 2)\n• Group 2: IT (count 2)\n• Group 3: HR (count 1)\nTotal rows returned = 3.",
  "Scores are 10, NULL, 30. What is returned?":
    "In SQL, COUNT(column_name) counts ONLY non-NULL values in that column:\n• 10 → counted\n• NULL → ignored\n• 30 → counted\nResult: 2. (By contrast, COUNT(*) counts all rows including NULLs and would return 3.)",
  "[Final 2020] What is the main difference between DDL and DML?":
    "• DDL (Data Definition Language: CREATE, ALTER, DROP, TRUNCATE) defines or modifies the database STRUCTURE (schema) and is auto-committed.\n• DML (Data Manipulation Language: INSERT, UPDATE, DELETE, SELECT) manipulates the DATA ROWS inside tables and is transaction-controlled (can be rolled back).",
  "[Final 2020] True or False: The wildcard asterisk (*) is the SQL standard for matching 'any sequence of characters' with LIKE.":
    "False! In standard SQL LIKE patterns:\n• '%' matches any sequence of 0 or more characters.\n• '_' matches any single character.\n• The asterisk '*' is used in SELECT * to mean 'all columns', NOT inside LIKE patterns.",
  "[Final 2023] True or False: The BETWEEN operator searches for values within a discrete set/list of values.":
    "False! Don't confuse BETWEEN and IN:\n• BETWEEN low AND high checks a continuous inclusive RANGE (e.g., age BETWEEN 18 AND 25).\n• IN (v1, v2, v3) checks membership in a discrete LIST/SET of values (e.g., city IN ('Cairo', 'Dubai')).",
  "[Final 2020] What is the difference between GROUP BY and ORDER BY?":
    "• GROUP BY collects rows with identical column values into groups so aggregate functions like COUNT(*) can summarize each group.\n• ORDER BY simply sorts the final result rows in ascending (ASC) or descending (DESC) order without combining them.",
  "[Final 2020/2023] True or False: The result of a SELECT statement can contain duplicate rows.":
    "True! SQL SELECT does NOT automatically remove duplicate rows — if 50 students live in Cairo, SELECT city FROM students returns 'Cairo' 50 times.\n• To remove duplicates, add the DISTINCT keyword: SELECT DISTINCT city FROM students;",
  "[Final 2022] True or False: A NULL value is treated as a blank string or zero.":
    "False! NULL means 'unknown' or 'missing'.\n• It is NOT equal to 0 (numeric), NOT equal to '' (empty string), and NOT even equal to another NULL (= NULL is UNKNOWN; always use IS NULL).",

  // ===== STUDY BANK: LECTURE 3 (Normalization) =====
  "A new course cannot be saved until a student enrolls. This is an…":
    "This is an INSERTION anomaly: you cannot add valid independent data (a new course) because the table requires unrelated data (a student ID) to fill the primary key.",
  "Deleting the last student also erases the course details. This is a…":
    "This is a DELETION anomaly: removing one record (the last student in a course) unintentionally wipes out completely separate information (the course details) stored in the same row.",
  "Data updated in one place but not others is an…":
    "This is an UPDATE anomaly: when the same fact is repeated across multiple rows, updating only some copies leaves the database with contradictory values.",
  "Key is (StudentID, CourseID). Which is a partial dependency?":
    "A partial dependency exists when a non-key attribute depends on ONLY PART of a composite primary key.\n• Since the PK is (StudentID, CourseID), StudentID → StudentName depends only on StudentID (ignoring CourseID), violating 2NF.\n• (StudentID, CourseID) → Grade depends on the FULL key, which is valid.",
  "Orders(OrderID, CustomerID, CustomerCity), key OrderID, city depends on customer. Highest normal form?":
    "Check each normal form in order:\n1. 1NF: Atomic values, PK defined → PASS ✓\n2. 2NF: Single-column PK (OrderID), so NO partial dependencies are possible → PASS ✓\n3. 3NF: OrderID → CustomerID → CustomerCity is a transitive dependency (non-key determines non-key) → FAIL ✗\nTherefore the highest normal form satisfied is 2NF.",
  "R(StudentID, CourseID, Grade, CourseName), key (StudentID, CourseID). Highest normal form?":
    "Check each normal form in order:\n1. 1NF: Atomic values, PK defined → PASS ✓\n2. 2NF: CourseName depends only on CourseID (part of the composite key) → partial dependency → FAIL ✗\nTherefore the highest normal form satisfied is 1NF.",
  "Which normal form does this design violate?":
    "Columns like phone1, phone2, phone3 are a fixed repeating group.\n• Repeating groups violate First Normal Form (1NF). To fix it, move phone numbers into a separate StudentPhones(student_id, phone) table with one phone per row.",
  "Which tables bring employees(id, dept_id, dept_name) to 3NF?":
    "The transitive dependency is id → dept_id → dept_name.\n• Move the dependent attribute and its determinant into a new table: departments(dept_id, dept_name).\n• Keep dept_id in employees(id, dept_id) as a foreign key so the link is preserved.",
  "[Final 2021/2022] What is the key difference between 1NF and 2NF?":
    "• 1NF ensures every cell holds a single atomic value, eliminates repeating groups, and defines a unique row/key.\n• 2NF builds on 1NF and additionally removes partial dependencies (non-key columns must depend on the ENTIRE primary key, not just part of a composite key).",

  // ===== STUDY BANK: LECTURE 4 (INSERT, UPDATE, DELETE, TRUNCATE) =====
  "UPDATE without WHERE affects…":
    "Without a WHERE clause to filter target rows, SQL applies the SET assignment to EVERY single row in the table.\n• Always double-check your WHERE clause (or test it with SELECT first) before running UPDATE or DELETE.",
  "Key difference between DELETE and TRUNCATE?":
    "• DELETE removes specific rows matching a WHERE clause (or all rows if omitted), is usually reversible inside a transaction, and does NOT reset auto-increment.\n• TRUNCATE always removes ALL rows rapidly, keeps the table structure, cannot take a WHERE clause, and typically resets auto-increment counters.",
  "How do you add 500 to a salary?":
    "To increment a column, reference its current value on the right-hand side: SET salary = salary + 500.\n• Writing SET salary = 500 would OVERWRITE everyone's salary to literally 500!",
  "Price is 100. Run price * 0.80, then price * 1.20. Final price?":
    "Apply each UPDATE sequentially:\n1. 100 × 0.80 = 80 (a 20% discount).\n2. 80 × 1.20 = 96 (a 20% increase of 80, NOT of 100!).\nFinal price = 96.",
  "GPAs 2.98, 3.00, 2.50. After gpa = gpa + 0.05 WHERE gpa < 3.00 they are…":
    "Check the strict inequality (< 3.00):\n• 2.98 < 3.00 → TRUE → 2.98 + 0.05 = 3.03\n• 3.00 < 3.00 → FALSE → stays 3.00\n• 2.50 < 3.00 → TRUE → 2.50 + 0.05 = 2.55\nResult: 3.03, 3.00, 2.55.",
  "Which (age, GPA) is removed by DELETE ... WHERE age > 25 AND gpa < 2.50?":
    "Both STRICT conditions must be TRUE at the same time:\n• (26, 2.40): 26 > 25 (TRUE) AND 2.40 < 2.50 (TRUE) → REMOVED ✓\n• (25, 2.00): 25 > 25 is FALSE ✗\n• (30, 2.50): 2.50 < 2.50 is FALSE ✗\n• (22, 1.90): 22 > 25 is FALSE ✗",
  "Salaries: IT 5000, HR 6000. What is returned?":
    "Trace both statements:\n1. UPDATE only affects IT: 5000 × 1.10 = 5500. HR stays 6000.\n2. SELECT SUM(salary) FROM employees sums both rows: 5500 + 6000 = 11500.",
  "GPAs are 1.8, 2.0, 3.1. What is returned?":
    "DELETE removes rows strictly less than 2.00:\n• 1.8 < 2.00 → DELETED\n• 2.0 < 2.00 → FALSE (kept!)\n• 3.1 < 2.00 → FALSE (kept!)\nRemaining count = 2.",
  "[Final 2020] What is the difference between UPDATE and ALTER commands?":
    "• UPDATE (DML) modifies existing DATA VALUES inside table rows.\n• ALTER (DDL) modifies the TABLE STRUCTURE itself (e.g. adding, dropping, or renaming columns).",
  "[Final 2020/2023] True or False: There is no difference between DROP and DELETE commands.":
    "False!\n• DROP TABLE permanently removes the entire table structure AND all its data.\n• DELETE FROM removes rows from the table (optionally filtered with WHERE) while keeping the table structure intact.",
  "[Final 2022] True or False: There is no difference between TRUNCATE and DROP commands.":
    "False!\n• TRUNCATE TABLE removes all rows quickly but KEEPS the empty table structure ready for new inserts.\n• DROP TABLE deletes both the data AND the table definition itself.",
  "[Final 2020/2023] True or False: When inserting new rows into a table, you must always list values in the default order of the columns.":
    "False! You only need to match the default table column order if you OMIT the column names list.\n• When you specify column names explicitly — INSERT INTO students (city, name) VALUES ('Cairo', 'Ali') — values can be in any order matching your list.",

  // ===== PRACTICE EXAM BANK: KEY TRICKY QUESTIONS =====
  "Analyze the query result on Students(Name, City, GPA): ('Ali','Cairo',3.2), ('Mona','Giza',3.8), ('Omar','Cairo',2.9), ('Sara','Alex',3.9).":
    "Because AND has higher precedence than OR, SQL evaluates:\n  City = 'Cairo' OR (City = 'Alex' AND GPA > 3.5)\n\nCheck each row:\n• Ali (Cairo, 3.2): TRUE OR FALSE = TRUE ✓\n• Mona (Giza, 3.8): FALSE OR FALSE = FALSE ✗\n• Omar (Cairo, 2.9): TRUE OR FALSE = TRUE ✓\n• Sara (Alex, 3.9): FALSE OR (TRUE AND TRUE) = TRUE ✓\nResult: Ali, Omar, and Sara.",
  "Given the rows below, what does the query return?":
    "Compare the two COUNT functions:\n• COUNT(*) counts ALL 5 rows regardless of NULL values → 5.\n• COUNT(Mark) ignores rows where Mark is NULL (rows 2 and 4), counting only 80, 95, and 70 → 3.\nResult: 5 and 3.",
  "An exam question asks: 'Find all employees whose last name has exactly 4 letters and ends with n.' Which LIKE pattern matches?":
    "Each underscore '_' matches EXACTLY one character:\n• '___n' = 3 underscores + 'n' = 4 characters total ending in 'n' ✓\n• '%n' matches ANY length ending in 'n' (wrong).\n• '_n%' matches strings whose 2nd character is 'n' (wrong).\n• '____n' has 4 underscores + 'n' = 5 characters (wrong).",
  "Why does the following exam query produce a syntax error?":
    "In SQL, clauses must appear in a fixed order:\n  SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT\n• Here, ORDER BY DeptID was placed before GROUP BY DeptID, which violates SQL syntax.",
  "[Exam Scenario] You run the following SQL on Products(ID, Price) containing (1,100), (2,200), (3,300). What are the resulting prices?":
    "Check WHERE ID >= 2 row by row:\n• ID = 1 (100): does NOT match → stays 100.\n• ID = 2 (200): matches → 200 × 1.10 = 220.\n• ID = 3 (300): matches → 300 × 1.10 = 330.\nResult: 100, 220, 330.",
  "[Exam Table] Study Orders(OrderID, ProdID, ProdName, Qty) with PK (OrderID, ProdID). Which functional dependency violates 2NF?":
    "For 2NF, every non-key attribute must depend on the ENTIRE composite key (OrderID, ProdID):\n• Qty depends on both OrderID and ProdID → valid ✓\n• ProdName depends ONLY on ProdID (part of the key) → partial dependency → violates 2NF ✗.",
  "[Exam Table] Given Patients(PatientID, DoctorID, DoctorSpecialty) with PK PatientID, where DoctorSpecialty depends on DoctorID. What is the highest normal form this table satisfies?":
    "Check step by step:\n1. 1NF: All values are atomic and PK is defined → PASS ✓\n2. 2NF: Single-column PK (PatientID), so partial dependency is impossible → PASS ✓\n3. 3NF: PatientID → DoctorID → DoctorSpecialty (non-key determines non-key) → transitive dependency → FAIL ✗\nHighest normal form: 2NF (not 3NF).",
  "A developer accidentally writes UPDATE Staff SET Bonus = 500 WHERE Dept = 'Sales'; instead of Bonus = Bonus + 500. For a Sales rep who had Bonus = 1200, what is their new Bonus?":
    "Assignment '=' replaces the old value directly.\n• Bonus = 500 discards the previous 1200 and stores 500.\n• To increase by 500, you must write SET Bonus = Bonus + 500 (which would give 1700).",
  "Why can a table with a SINGLE-column primary key (already in 1NF) never violate 2NF?":
    "A partial dependency means a column depends on a proper subset (part) of a composite primary key.\n• When the primary key has only ONE column, there is no smaller non-empty part of the key to depend on — so any 1NF table with a single-column PK is automatically in 2NF.",

  // ===== STUDY BANK: LECTURE 5 (SQL JOINs) =====
  "Using the Online Store tables (customers & orders), how many rows does an INNER JOIN return?":
    "Match customers.customer_id = orders.customer_id:\n• Ahmed Ali (1) matches orders 101 & 102 → 2 rows.\n• Fatima Hassan (2) matches order 103 → 1 row.\n• Omar Khalil (3) matches orders 104 & 105 → 2 rows.\n• Sara Mohamed (4) and Laila Samir (5) have NO orders → excluded by INNER JOIN.\nTotal = 2 + 1 + 2 = 5 rows.",
  "Using the Online Store tables (customers & orders), how many rows does a LEFT JOIN from customers to orders return?":
    "LEFT JOIN returns every matching pair PLUS every unmatched row from the LEFT table (customers):\n• Matched order rows: 5 (Ahmed: 2, Fatima: 1, Omar: 2).\n• Unmatched customers padded with NULL: Sara Mohamed (1 row) + Laila Samir (1 row) = 2 rows.\nTotal = 5 + 2 = 7 rows.",
  "Using the Online Store tables (customers & orders), which customers are returned by this query?":
    "Step 1: LEFT JOIN keeps all 5 customers (unmatched customers get NULL for all o.* columns).\nStep 2: WHERE o.order_id IS NULL keeps ONLY those unmatched rows.\n• Ahmed (101, 102) → excluded.\n• Fatima (103) → excluded.\n• Omar (104, 105) → excluded.\n• Sara (NULL) → MATCH ✓\n• Laila (NULL) → MATCH ✓\nResult: Sara Mohamed and Laila Samir.",
  "Using the Online Store tables (customers & orders), what does COUNT(o.order_id) return for Sara Mohamed vs COUNT(*) in this query?":
    "Classic SQL exam trap!\nAfter LEFT JOIN, Sara Mohamed produces 1 row: (4, 'Sara Mohamed', NULL, NULL, NULL, NULL).\n• COUNT(o.order_id) ignores NULL values → returns 0 (true number of orders).\n• COUNT(*) counts ALL rows in the group regardless of NULLs → returns 1 (wrong if you meant order count!).",
  "Using the Online Store tables (customers & orders), what is Ahmed Ali's total spending returned by this query?":
    "Filter Ahmed Ali (customer_id = 1) and check his matching orders:\n• Order 101: Laptop → 1200\n• Order 102: Mouse → 25\nSUM(o.amount) = 1200 + 25 = 1225.",
  "Using the Online Store tables (customers & orders), what does Omar Khalil's total order amount equal?":
    "Omar Khalil lives in Riyadh (customer_id = 3). His matching orders are:\n• Order 104: Monitor → 350\n• Order 105: USB Cable → 15\nSUM(o.amount) = 350 + 15 = 365.",
  "Using the School tables (students & grades), how many rows does students LEFT JOIN grades return?":
    "Match students to grades:\n• Nour (1): 2 grade rows\n• Karim (2): 2 grade rows\n• Salma (3): 1 grade row\n• Ziad (4): 0 matches → 1 NULL-padded row\n• Mona (5): 0 matches → 1 NULL-padded row\nTotal = 2 + 2 + 1 + 1 + 1 = 7 rows.",
  "Using the HR tables (departments & employees), which department has NO employees?":
    "Check every dept_id against employees:\n• 1 (IT): Ali, Mona ✓\n• 2 (HR): Hana ✓\n• 3 (Sales): Omar ✓\n• 4 (Marketing): NO employee → e.emp_id is NULL ✓\n• 5 (Finance): Youssef ✓\nResult: Marketing.",
  "Why does adding WHERE o.amount > 100 after a LEFT JOIN often behave like an INNER JOIN?":
    "Execution order matters:\n1. LEFT JOIN creates unmatched rows with o.amount = NULL.\n2. WHERE o.amount > 100 runs AFTER the join. For NULL rows, NULL > 100 evaluates to UNKNOWN (not TRUE), so WHERE throws them away!\n• Fix: Put right-table filters inside the ON clause (AND o.amount > 100) if you still want unmatched left rows.",
  "How can you simulate a FULL OUTER JOIN in MySQL (which does not support it natively)?":
    "MySQL does not have a FULL OUTER JOIN keyword.\n• Solution: Run A LEFT JOIN B UNION A RIGHT JOIN B.\n• LEFT JOIN gets all rows from A + matches; RIGHT JOIN gets all rows from B + matches; UNION merges them and automatically removes duplicate matched rows.",
  "In an e-commerce schema with orders and order_items (where one order can have multiple items), why should you use COUNT(DISTINCT o.order_id)?":
    "Suppose Order #500 has 3 items in order_items. Joining orders to order_items duplicates Order #500 into 3 rows.\n• COUNT(o.order_id) or COUNT(*) would wrongly report 3 orders!\n• COUNT(DISTINCT o.order_id) counts Order #500 only once → 1 order.",
  "What happens if you accidentally omit the ON condition when joining two tables of 5 rows each (e.g., CROSS JOIN / Cartesian product)?":
    "Without an ON condition, SQL pairs EVERY row of the first table with EVERY row of the second table (a Cartesian product).\n• 5 rows × 5 rows = 25 rows.\n• On large tables (e.g., 10,000 × 10,000 = 100 million rows), this can freeze or crash queries!",
  "To list every student together with their enrolled course names and instructors (including students with zero enrollments), how should you chain the joins?":
    "When a student has zero enrollments, the LEFT JOIN to enrollments sets e.course_id = NULL.\n• If the NEXT join is an INNER JOIN to courses ON e.course_id = c.course_id, NULL never matches anything — wiping out that student!\n• Therefore every subsequent join in the chain MUST remain a LEFT JOIN.",

  // ===== STUDY BANK: LECTURE 6 (Indexes) =====
  "Given this composite index, which query CANNOT efficiently use it according to the leftmost prefix rule?":
    "Think of a phone book sorted by (LastName, FirstName) — here (city, age):\n• WHERE city = 'Cairo' → jumps straight to Cairo ✓\n• WHERE city = 'Cairo' AND age = 25 → jumps to Cairo, then age 25 ✓\n• WHERE age = 25 alone → ages are scattered across every city, so the DBMS cannot jump directly and falls back to scanning ✗.",
  "For WHERE status = 'Pending' AND order_date > '2024-01-01', which composite index follows the equality-before-range rule?":
    "Rule: Always put EQUALITY (=) columns BEFORE RANGE (>, <, BETWEEN) columns.\n• (status, order_date): jumps directly to the 'Pending' slice, then walks the sorted dates > '2024-01-01' in one contiguous scan ✓.\n• (order_date, status): once a range starts on order_date, matching 'Pending' rows are scattered across all dates ✗.",
  "Why does LIKE '%Engineer%' fail to use a standard B-tree index on job_title?":
    "A B-tree index sorts strings from the FIRST character left-to-right.\n• LIKE 'Engineer%' (trailing wildcard) CAN use the index because the prefix is known.\n• LIKE '%Engineer%' (leading wildcard) has an unknown prefix, forcing a scan — use a MySQL FULLTEXT index with MATCH(...) AGAINST(...) instead.",
  "In MySQL EXPLAIN output, what does type: ALL tell you about the query?":
    "Check the key EXPLAIN access types from worst to best:\n• ALL = full table scan (reads every row — add an index!)\n• range = index range scan (BETWEEN, >, <)\n• ref = non-unique index lookup (good!)\n• const = single-row PK/UNIQUE lookup (fastest!)",
  "Why does this query FAIL to use a normal B-tree index on the email column?":
    "The index stores raw email values (e.g., 'ahmed@mail.com'), NOT UPPER(email).\n• Calling a function on the indexed column forces the DBMS to compute UPPER(email) on every single row (full table scan).\n• Fix: Keep the indexed column bare in WHERE (or create a functional index / case-insensitive collation).",
  "You already have CREATE INDEX idx_a_b ON orders(customer_id, order_date);. Why is CREATE INDEX idx_a ON orders(customer_id); considered a REDUNDANT index?":
    "By the leftmost prefix rule, (customer_id, order_date) ALREADY accelerates queries filtering only on customer_id.\n• Keeping a separate index on (customer_id) wastes disk space, RAM, and slows down every INSERT/UPDATE/DELETE for no gain.",
  "What are the main TRADE-OFFS (disadvantages) of adding many indexes to a table?":
    "Indexes are NOT free:\n• Pros: dramatically faster SELECT, WHERE, JOIN, ORDER BY, GROUP BY.\n• Cons: every INSERT, UPDATE (on indexed columns), and DELETE must also update each index, slowing writes and consuming extra disk space and RAM.",
  "How do you drop an index named idx_email on table customers in MySQL/SQL Server vs PostgreSQL/SQLite?":
    "Syntax difference worth memorizing for exams:\n• MySQL & SQL Server: DROP INDEX idx_email ON customers; (table name required)\n• PostgreSQL & SQLite: DROP INDEX idx_email; (index names are unique per schema/DB).",

  // ===== STUDY BANK: LECTURE 7 (Constraints & Views) =====
  "[Final 2020] True or False: A PRIMARY KEY does not allow NULL values, whereas a UNIQUE key allows multiple NULL values in standard SQL (ANSI/MySQL/PostgreSQL).":
    "True — with an important DBMS nuance!\n• PRIMARY KEY = NOT NULL + UNIQUE (never allows NULL, max 1 per table).\n• UNIQUE enforces distinctness of non-NULL values. In ANSI SQL, MySQL, and PostgreSQL, multiple NULLs are allowed (since NULL ≠ NULL). Note: SQL Server allows only ONE NULL in a UNIQUE column by default.",
  "[Final 2022] True or False: Primary Key allows NULL values whereas Unique key does not accept NULL values.":
    "False! The statement swaps the two rules:\n• PRIMARY KEY strictly FORBIDS NULL values.\n• UNIQUE allows NULL values in standard SQL (ANSI/MySQL/PostgreSQL) while blocking duplicate non-NULL values.",
  "[QBank] True or False: A table doesn't have data of its own.":
    "False! Watch out for this flipped typo from the question bank PDF:\n• A BASE TABLE physically stores its own rows on disk.\n• A VIEW is the virtual table that stores only a saved SELECT query and has NO data of its own.",
  "Which step must you run FIRST before adding NOT NULL to an existing column that already contains NULL values?":
    "If any row currently holds NULL in that column, ALTER TABLE ... MODIFY COLUMN ... NOT NULL fails immediately.\n1. First clean existing rows: UPDATE table SET col = 'Unassigned' WHERE col IS NULL;\n2. Then apply: ALTER TABLE table MODIFY COLUMN col VARCHAR(50) NOT NULL;",
  "Which ON DELETE referential action automatically deletes all child rows when a parent row is deleted?":
    "Compare the 3 key ON DELETE actions:\n• CASCADE: deleting parent ALSO deletes all matching child rows (dangerous on order history!).\n• RESTRICT / NO ACTION (default): BLOCKS deleting parent while children exist.\n• SET NULL: deletes parent and sets the child's nullable FK to NULL.",
  "What is wrong with adding CHECK (current_price = original_price) on an e-commerce products table?":
    "With '=', a product can never be discounted because current_price must always equal original_price!\n• Use CHECK (current_price <= original_price) so discounts are allowed while accidentally pricing above the original price is blocked.",
  "[Final 2023] Using works(Emp_ID, d_no, salary), which statement adds a constraint ensuring every salary is strictly positive?":
    "Use ALTER TABLE to add a CHECK constraint to an existing table:\n  ALTER TABLE works ADD CONSTRAINT chk_salary CHECK (salary > 0);\n• Note: Strictly positive means > 0 (not >= 0, which would permit zero salary).",
  "[Final 2020] How do you modify the existing std_data view DEFINITION so it only shows students with grade > 60 (joining course_student)?":
    "Exam wording trap: 'Update std_data view' means updating the VIEW DEFINITION (its saved query), NOT running DML UPDATE on a multi-table joined view!\n• Use CREATE OR REPLACE VIEW std_data AS SELECT ... WHERE cs.grade > 60;.",
  "Which type of view is generally UPDATABLE (allows INSERT/UPDATE/DELETE) vs READ-ONLY?":
    "• Updatable: simple views built on 1 base table with no GROUP BY, aggregates (SUM/COUNT), or DISTINCT — each view row maps 1-to-1 to a base row.\n• Read-only: complex views using GROUP BY, aggregate functions, UNION, or multi-table joins — the DBMS cannot unambiguously map an edit back to one base row.",

  // ===== PRACTICE EXAM BANK: LECTURES 5–7 KEY QUESTIONS =====
  "[Exam Table] Using Publishers and Books below, how many rows are returned by Publishers LEFT JOIN Books?":
    "Trace each publisher from Publishers (left table):\n• P1 Atlas Press → matches Book 1 & Book 2 (2 rows).\n• P2 Nile Books → matches Book 3 & Book 4 (2 rows).\n• P3 Dar Al-Ilm → NO books → 1 row with NULL Title.\nTotal = 2 + 2 + 1 = 5 rows.",
  "[Exam Table] Using Accounts and Transactions below, what does COUNT(t.TxID) vs COUNT(*) return for account holder 'Heba'?":
    "LEFT JOIN emits 1 unmatched row for Heba: (2, 'Heba', NULL, NULL, NULL).\n• COUNT(t.TxID) skips NULL → returns 0.\n• COUNT(*) counts the row itself → returns 1.\nAlways use COUNT(right_table.pk) when counting child records after a LEFT JOIN!",
  "Why does the query below FAIL to show Airlines that currently have ZERO flights?":
    "Unmatched airlines get f.Status = NULL from the LEFT JOIN. Then WHERE f.Status = 'On Time' checks NULL = 'On Time' (UNKNOWN, not TRUE) and discards them!\n• Fix: Move AND f.Status = 'On Time' into the ON clause.",
  "[Exam Scenario] A Tickets table has 2 million rows and queries frequently run: WHERE status = 'Open' AND priority = 'High' AND created_at >= '2026-01-01'. Which composite index is BEST?":
    "Apply the Equality-Before-Range rule:\n• Equality columns (=): status, priority → put FIRST.\n• Range column (>=): created_at → put LAST.\nIndex: Tickets(status, priority, created_at).",
  "Examine the MySQL EXPLAIN output below. How would you diagnose this query on a 1-million-row Payments table?":
    "• type: ALL means MySQL scanned every row in the table.\n• key: NULL confirms no index was chosen.\n• rows: 1002400 shows ~1M rows examined just to find 'TX991'.\nAdding an index on Payments(ref_code) eliminates the full table scan.",
  "[Exam Table] Look at BankAccounts below. Which INSERT statement is REJECTED by the constraints?":
    "Check every option against the table constraints:\n• (2, 'b@bank.io', -50): -50 >= 0 is FALSE → REJECTED by CHECK ✓\n• (2, 'b@bank.io', 0): 0 >= 0 is TRUE, Status defaults to 'Active' → OK.\n• (3, NULL, 100): UNIQUE permits NULL in ANSI SQL → OK.\n• (4, 'c@bank.io', 500, 'Frozen'): explicit 'Frozen' overrides DEFAULT → OK.",
  "Why does running DELETE FROM vw_DeptPayroll WHERE DeptID = 10; typically FAIL?":
    "Each row in vw_DeptPayroll summarizes multiple employees (GROUP BY DeptID, COUNT(*), SUM(Salary)).\n• Deleting one summary row has no unambiguous mapping to base rows in Employees, so aggregated views are read-only."
};

function renderWhy(q, picked, subj) {
  const s = subj || SUBJECTS[q.subj];
  const isRight = picked === q.a;
  const unitName = s.units[q.lec];
  const raw = s.lookupWhy(q);
  const formatted = s.formatText(raw);
  const show = str => s.formatInline(str);
  const wrongNote = isRight
    ? `<div class="why-sub"><strong>Tip:</strong> Review the other choices to be sure you know why they don't fit this rule in ${esc(unitName)}.</div>`
    : `<div class="why-pick"><strong>Your choice:</strong> ${show(picked || '(No answer selected)')}<br><small>This option is incorrect for this question — compare it with the explanation above.</small></div>`;
  return `<div class="why ${isRight ? 'is-ok' : 'is-no'}" role="status">
    <div class="why-head"><strong>${isRight ? '✓ Correct!' : '✗ Incorrect'}</strong><span>${esc(s.short)} · ${esc(unitName)}</span></div>
    <div class="why-ans"><strong>Correct answer:</strong> ${show(q.a)}</div>
    <div class="why-body"><strong>Detailed explanation:</strong><br>${formatted}</div>
    ${wrongNote}
  </div>`;
}
