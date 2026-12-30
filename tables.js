// Renders visual HTML schema + sample data tables for table-based questions.
// Works seamlessly in Study Bank, Exam mode, and Results Review.
const TABLE_DEFS = [
  // ---- Study Bank ----
  {
    match: ['Enrollments(EnrollmentID, StudentID, CourseID)', 'Junction rows are (1001,C101)', 'Rows are (1001,\'C101\')'],
    tables: [{
      name: 'Enrollments', pk: ['EnrollmentID'], fk: ['StudentID', 'CourseID'],
      cols: ['EnrollmentID', 'StudentID', 'CourseID'],
      rows: [[1, 1001, 'C101'], [2, 1002, 'C101'], [3, 1001, 'C102']]
    }]
  },
  {
    match: ['Employees: Laila (HR, 9000)'],
    tables: [{
      name: 'Employees', pk: ['EmpID'],
      cols: ['EmpID', 'Name', 'Department', 'Salary'],
      rows: [[1, 'Laila', 'HR', 9000], [2, 'Mohamed', 'IT', 12000], [3, 'Sara', 'Sales', 8000]]
    }]
  },
  {
    match: ['Students (age, GPA): Ahmed (20, 3.75)'],
    tables: [{
      name: 'Students', pk: ['ID'],
      cols: ['ID', 'Name', 'Age', 'GPA'],
      rows: [[1, 'Ahmed', 20, '3.75'], [2, 'Fatima', 19, '3.90'], [3, 'Khaled', 21, '3.50'], [4, 'Sara', 22, '3.85']]
    }]
  },
  {
    match: ['Bill(No, ID, Pro_no, price)'],
    tables: [{
      name: 'Bill', pk: ['No'], fk: ['ID', 'Pro_no'],
      cols: ['No', 'ID', 'Pro_no', 'price'],
      rows: [[101, 11, 'P1', 450], [102, 12, 'P2', 800], [103, 11, 'P3', 250]]
    }]
  },
  {
    match: ['Student(StudentID, DeptName, DeptLocation)'],
    tables: [{
      name: 'Student', pk: ['StudentID'],
      cols: ['StudentID', 'DeptName', 'DeptLocation'],
      rows: [[1, 'CS', 'Building A'], [2, 'CS', 'Building A'], [3, 'Math', 'Building B']]
    }]
  },
  {
    match: ['Orders(OrderID, CustomerID, CustomerCity)'],
    tables: [{
      name: 'Orders', pk: ['OrderID'],
      cols: ['OrderID', 'CustomerID', 'CustomerCity'],
      rows: [[501, 10, 'Cairo'], [502, 10, 'Cairo'], [503, 11, 'Alex']]
    }]
  },
  {
    match: ['R(StudentID, CourseID, Grade, CourseName)'],
    tables: [{
      name: 'R', pk: ['StudentID', 'CourseID'],
      cols: ['StudentID', 'CourseID', 'Grade', 'CourseName'],
      rows: [[1, 'C101', 'A', 'Database'], [1, 'C102', 'B+', 'Python'], [2, 'C101', 'B', 'Database']]
    }]
  },
  {
    match: ['(StudentID, Course, Instructor, InstructorPhone)'],
    tables: [{
      name: 'Student_Course', pk: ['StudentID', 'Course'],
      cols: ['StudentID', 'Course', 'Instructor', 'InstructorPhone'],
      rows: [[1, 'Math', 'Dr. Smith', '123-456'], [2, 'Physics', 'Dr. Jones', '124-457'], [3, 'Math', 'Dr. Smith', '123-456']]
    }]
  },
  {
    match: ['(Emp_name, Age, Address, Dep_name)'],
    tables: [{
      name: 'Employee_Raw',
      cols: ['Emp_name', 'Age', 'Address', 'Dep_name'],
      rows: [['Ahmed,Ali', 20, 'Cairo', 'IT'], ['Ahmed,Saeed', 40, 'Giza', 'HR'], ['Hussam,Mohamed', 30, 'Alex', 'IT']]
    }]
  },
  {
    match: ['(Name, Age, Address, orders)'],
    tables: [{
      name: 'Customer_Orders_Raw',
      cols: ['Name', 'Age', 'Address', 'orders'],
      rows: [['Ahmed,saeed', 30, 'Alex', 'camera 2300'], ['Ahmed,saeed', 30, 'Alex', 'Battery X1100'], ['Hussam,Mohamed', 25, 'Cairo', 'Laser printer']]
    }]
  },
  {
    match: ['(Name, department, Course, Grade)'],
    tables: [{
      name: 'Student_Grades_Raw',
      cols: ['Name', 'department', 'Course', 'Grade'],
      rows: [['Ahmed,saeed', 'IT', 'CS110', 90], ['Ahmed,saeed', 'IT', 'CS111', 80], ['Hussam,Mohamed', 'CS', 'M101', 75]]
    }]
  },
  {
    match: ['employees(id, dept_id, dept_name)'],
    tables: [{
      name: 'employees', pk: ['id'],
      cols: ['id', 'dept_id', 'dept_name'],
      rows: [[1, 10, 'IT'], [2, 10, 'IT'], [3, 20, 'HR']]
    }]
  },

  // ---- Practice Exam Bank ----
  {
    match: ['Authors(AuthorID, Name) and Books(BookID, Title, AuthorID)'],
    tables: [
      {
        name: 'Authors', pk: ['AuthorID'],
        cols: ['AuthorID', 'Name'],
        rows: [[1, 'Naguib Mahfouz'], [2, 'Taha Hussein']]
      },
      {
        name: 'Books', pk: ['BookID'], fk: ['AuthorID'],
        cols: ['BookID', 'Title', 'AuthorID'],
        rows: [[101, 'Palace Walk', 1], [102, 'Miramar', 1], [103, 'The Days', 2]]
      }
    ]
  },
  {
    match: ['Flights(FlightNo, Origin, Destination) and Passengers(PassID, FullName)'],
    tables: [
      {
        name: 'Flights', pk: ['FlightNo'],
        cols: ['FlightNo', 'Origin', 'Destination'],
        rows: [['MS101', 'Cairo', 'London'], ['MS202', 'Cairo', 'Dubai']]
      },
      {
        name: 'Passengers', pk: ['PassID'],
        cols: ['PassID', 'FullName'],
        rows: [[1, 'Omar Ali'], [2, 'Salma Nour']]
      }
    ]
  },
  {
    match: ['Orders(OrderID, OrderDate, CustID) and OrderItems(OrderID, ProdID, Qty)'],
    tables: [
      {
        name: 'Orders', pk: ['OrderID'], fk: ['CustID'],
        cols: ['OrderID', 'OrderDate', 'CustID'],
        rows: [[500, '2026-04-01', 11], [501, '2026-04-02', 12]]
      },
      {
        name: 'OrderItems', pk: ['OrderID', 'ProdID'], fk: ['OrderID', 'ProdID'],
        cols: ['OrderID', 'ProdID', 'Qty'],
        rows: [[500, 'P1', 2], [500, 'P2', 1], [501, 'P1', 4]]
      }
    ]
  },
  {
    match: ['Enroll(StudID, CourseCode): (1,\'DB101\')'],
    tables: [{
      name: 'Enroll', pk: ['StudID', 'CourseCode'],
      cols: ['StudID', 'CourseCode'],
      rows: [[1, 'DB101'], [2, 'DB101'], [1, 'AI202'], [3, 'AI202']]
    }]
  },
  {
    match: ['Products(ProdID, Name, Price, Category)'],
    tables: [{
      name: 'Products', pk: ['ProdID'],
      cols: ['ProdID', 'Name', 'Price', 'Category'],
      rows: [[1, 'Monitor', 1800, 'Electronics'], [2, 'Mouse', 300, 'Electronics'], [3, 'Tablet', 1500, 'Electronics'], [4, 'Desk', 1200, 'Furniture']]
    }]
  },
  {
    match: ['Scores: (1, 80), (2, NULL)'],
    tables: [{
      name: 'Scores', pk: ['ID'],
      cols: ['ID', 'Mark'],
      rows: [[1, 80], [2, 'NULL'], [3, 95], [4, 'NULL'], [5, 70]]
    }]
  },
  {
    match: ['Students(Name, City, GPA): (\'Ali\',\'Cairo\',3.2)'],
    tables: [{
      name: 'Students',
      cols: ['Name', 'City', 'GPA'],
      rows: [['Ali', 'Cairo', '3.2'], ['Mona', 'Giza', '3.8'], ['Omar', 'Cairo', '2.9'], ['Sara', 'Alex', '3.9']]
    }]
  },
  {
    match: ['Orders(OrderID, ProdID, ProdName, Qty)'],
    tables: [{
      name: 'Orders', pk: ['OrderID', 'ProdID'],
      cols: ['OrderID', 'ProdID', 'ProdName', 'Qty'],
      rows: [[10, 'P1', 'Keyboard', 2], [10, 'P2', 'Mouse', 1], [11, 'P1', 'Keyboard', 3]]
    }]
  },
  {
    match: ['Patients(PatientID, DoctorID, DoctorSpecialty)'],
    tables: [{
      name: 'Patients', pk: ['PatientID'],
      cols: ['PatientID', 'DoctorID', 'DoctorSpecialty'],
      rows: [[101, 'D1', 'Cardiology'], [102, 'D1', 'Cardiology'], [103, 'D2', 'Neurology']]
    }]
  },
  {
    match: ['R(EmpID, DeptID, DeptLocation)'],
    tables: [{
      name: 'R', pk: ['EmpID'],
      cols: ['EmpID', 'DeptID', 'DeptLocation'],
      rows: [[1, 10, 'Cairo HQ'], [2, 10, 'Cairo HQ'], [3, 20, 'Alex Branch']]
    }]
  },
  {
    match: ['Stores(StoreID, ManagerName, PhoneNumbers)'],
    tables: [{
      name: 'Stores', pk: ['StoreID'],
      cols: ['StoreID', 'ManagerName', 'PhoneNumbers'],
      rows: [[1, 'Tarek', '0101234, 0115678'], [2, 'Huda', '0129988']]
    }]
  },
  {
    match: ['Invoice(InvNo, Date, ItemID, ItemDesc, UnitPrice, Qty)'],
    tables: [{
      name: 'Invoice', pk: ['InvNo', 'ItemID'],
      cols: ['InvNo', 'Date', 'ItemID', 'ItemDesc', 'UnitPrice', 'Qty'],
      rows: [[1001, '2026-03-01', 'I1', 'USB Drive', 150, 2], [1001, '2026-03-01', 'I2', 'Cable', 50, 4], [1002, '2026-03-02', 'I1', 'USB Drive', 150, 1]]
    }]
  },
  {
    match: ['ContactList'],
    tables: [{
      name: 'ContactList', pk: ['MemberID'],
      cols: ['MemberID', 'FullName', 'Email1', 'Email2', 'Email3'],
      rows: [[1, 'Yara Adel', 'yara@a.com', 'yara@b.com', 'NULL'], [2, 'Ziad Amer', 'ziad@a.com', 'NULL', 'NULL']]
    }]
  },
  {
    match: ['R(BookID, AuthorID, AuthorCountry, PublisherID, PublisherCity)'],
    tables: [{
      name: 'R', pk: ['BookID'],
      cols: ['BookID', 'AuthorID', 'AuthorCountry', 'PublisherID', 'PublisherCity'],
      rows: [[1, 'A1', 'Egypt', 'PB1', 'Cairo'], [2, 'A1', 'Egypt', 'PB2', 'Alex'], [3, 'A2', 'UK', 'PB1', 'Cairo']]
    }]
  },
  {
    match: ['Students(ID, Name, Skills)'],
    tables: [{
      name: 'Students', pk: ['ID'],
      cols: ['ID', 'Name', 'Skills'],
      rows: [[1, 'Nadia', 'SQL, Python'], [2, 'Rami', 'Java']]
    }]
  },
  {
    match: ['Products(ID, Price) containing (1,100), (2,200), (3,300)'],
    tables: [{
      name: 'Products', pk: ['ID'],
      cols: ['ID', 'Price'],
      rows: [[1, 100], [2, 200], [3, 300]]
    }]
  },
  {
    match: ['Users(UserID, Name, Email)'],
    tables: [{
      name: 'Users', pk: ['UserID'],
      cols: ['UserID', 'Name', 'Email'],
      rows: [[10, 'Ali', 'ali@mail.com'], [11, 'Mona', 'mona@mail.com']]
    }]
  },
  {
    match: ['Students(ID PK, Name, City): (1,\'Ali\',\'Cairo\')'],
    tables: [{
      name: 'Students', pk: ['ID'],
      cols: ['ID', 'Name', 'City'],
      rows: [[1, 'Ali', 'Cairo']]
    }]
  },

  // ---- Lectures 5–7 Study Bank Tables ----
  {
    match: ['Using the Online Store tables (customers & orders)'],
    tables: [
      {
        name: 'customers', pk: ['customer_id'],
        cols: ['customer_id', 'customer_name', 'city'],
        rows: [
          [1, 'Ahmed Ali', 'Cairo'],
          [2, 'Fatima Hassan', 'Alexandria'],
          [3, 'Omar Khalil', 'Riyadh'],
          [4, 'Sara Mohamed', 'Dubai'],
          [5, 'Laila Samir', 'Doha']
        ]
      },
      {
        name: 'orders', pk: ['order_id'], fk: ['customer_id'],
        cols: ['order_id', 'customer_id', 'product_name', 'amount'],
        rows: [
          [101, 1, 'Laptop', 1200],
          [102, 1, 'Mouse', 25],
          [103, 2, 'Keyboard', 75],
          [104, 3, 'Monitor', 350],
          [105, 3, 'USB Cable', 15]
        ]
      }
    ]
  },
  {
    match: ['Using the School tables (students & grades)'],
    tables: [
      {
        name: 'students', pk: ['student_id'],
        cols: ['student_id', 'student_name'],
        rows: [
          [1, 'Nour Hassan'],
          [2, 'Karim Ahmed'],
          [3, 'Salma Ali'],
          [4, 'Ziad Omar'],
          [5, 'Mona Khalil']
        ]
      },
      {
        name: 'grades', pk: ['grade_id'], fk: ['student_id'],
        cols: ['grade_id', 'student_id', 'subject', 'score'],
        rows: [
          [1, 1, 'Math', 92],
          [2, 1, 'DB', 88],
          [3, 2, 'Math', 79],
          [4, 2, 'OS', 85],
          [5, 3, 'DB', 95]
        ]
      }
    ]
  },
  {
    match: ['Using the HR tables (departments & employees)'],
    tables: [
      {
        name: 'departments', pk: ['dept_id'],
        cols: ['dept_id', 'dept_name'],
        rows: [
          [1, 'IT'],
          [2, 'HR'],
          [3, 'Sales'],
          [4, 'Marketing'],
          [5, 'Finance']
        ]
      },
      {
        name: 'employees', pk: ['emp_id'], fk: ['dept_id'],
        cols: ['emp_id', 'emp_name', 'dept_id'],
        rows: [
          [10, 'Ali', 1],
          [11, 'Mona', 1],
          [12, 'Omar', 3],
          [13, 'Hana', 2],
          [14, 'Youssef', 5]
        ]
      }
    ]
  },
  {
    match: ['Using employee(Emp_ID, Name, Street, city), works(Emp_ID, C_no, salary), and company(C_no, C_name)'],
    tables: [
      {
        name: 'employee', pk: ['Emp_ID'],
        cols: ['Emp_ID', 'Name', 'Street', 'city'],
        rows: [[1, 'Ahmed', 'Tahrir', 'Cairo'], [2, 'Mona', 'Corniche', 'Alex']]
      },
      {
        name: 'works', pk: ['Emp_ID', 'C_no'], fk: ['Emp_ID', 'C_no'],
        cols: ['Emp_ID', 'C_no', 'salary'],
        rows: [[1, 'C1', 8000], [2, 'C2', 9500]]
      },
      {
        name: 'company', pk: ['C_no'],
        cols: ['C_no', 'C_name'],
        rows: [['C1', 'TechCorp'], ['C2', 'NileSoft']]
      }
    ]
  },
  {
    match: ['Given employee(Emp_ID, Name, city), works(Emp_ID, C_no, salary), and company(C_no, C_name, city)'],
    tables: [
      {
        name: 'employee', pk: ['Emp_ID'],
        cols: ['Emp_ID', 'Name', 'city'],
        rows: [[1, 'Ali', 'Cairo'], [2, 'Sara', 'Alex']]
      },
      {
        name: 'works', pk: ['Emp_ID', 'C_no'], fk: ['Emp_ID', 'C_no'],
        cols: ['Emp_ID', 'C_no', 'salary'],
        rows: [[1, 'C1', 7000], [2, 'C1', 9000]]
      },
      {
        name: 'company', pk: ['C_no'],
        cols: ['C_no', 'C_name', 'city'],
        rows: [['C1', 'UrCairo', 'Cairo']]
      }
    ]
  },
  {
    match: ['Using student(ID, Name, D_no) and department(D_no, D_name)'],
    tables: [
      {
        name: 'student', pk: ['ID'], fk: ['D_no'],
        cols: ['ID', 'Name', 'D_no'],
        rows: [[1, 'Ali', 10], [2, 'Amira', 10], [3, 'Omar', 20]]
      },
      {
        name: 'department', pk: ['D_no'],
        cols: ['D_no', 'D_name'],
        rows: [[10, 'math'], [20, 'physics']]
      }
    ]
  },
  {
    match: ['Using employee(Emp_ID, Name, address, city) and works(Emp_ID, d_no, salary)'],
    tables: [
      {
        name: 'employee', pk: ['Emp_ID'],
        cols: ['Emp_ID', 'Name', 'address', 'city'],
        rows: [[1, 'Ali', 'St 1', 'Cairo'], [2, 'Nour', 'St 5', 'Cairo'], [3, 'Hany', 'St 9', 'Giza']]
      },
      {
        name: 'works', pk: ['Emp_ID'], fk: ['Emp_ID', 'd_no'],
        cols: ['Emp_ID', 'd_no', 'salary'],
        rows: [[1, 10, 6000], [2, 10, 7500], [3, 20, 8200]]
      }
    ]
  },
  {
    match: ['Using works(Emp_ID, d_no, salary), which statement'],
    tables: [{
      name: 'works', pk: ['Emp_ID'], fk: ['d_no'],
      cols: ['Emp_ID', 'd_no', 'salary'],
      rows: [[1, 10, 6000], [2, 20, 7500]]
    }]
  },
  {
    match: ['Using product(Pro_no, Pro_name) and Bill(No, ID, Pro_no, price)'],
    tables: [
      {
        name: 'product', pk: ['Pro_no'],
        cols: ['Pro_no', 'Pro_name'],
        rows: [['P1', 'Laptop'], ['P2', 'Mouse'], ['P3', 'Webcam']]
      },
      {
        name: 'Bill', pk: ['No'], fk: ['ID', 'Pro_no'],
        cols: ['No', 'ID', 'Pro_no', 'price'],
        rows: [[101, 11, 'P1', 1200], [102, 12, 'P2', 30]]
      }
    ]
  },

  // ---- Lectures 5–7 Practice Exam Tables ----
  {
    match: ['Using Publishers and Books below'],
    tables: [
      {
        name: 'Publishers', pk: ['PubID'],
        cols: ['PubID', 'PubName'],
        rows: [['P1', 'Atlas Press'], ['P2', 'Nile Books'], ['P3', 'Dar Al-Ilm']]
      },
      {
        name: 'Books', pk: ['BookID'], fk: ['PubID'],
        cols: ['BookID', 'Title', 'PubID'],
        rows: [[1, 'SQL Guide', 'P1'], [2, 'Networks', 'P1'], [3, 'Algorithms', 'P2'], [4, 'Databases', 'P2']]
      }
    ]
  },
  {
    match: ['Using Accounts and Transactions below'],
    tables: [
      {
        name: 'Accounts', pk: ['AccID'],
        cols: ['AccID', 'Holder'],
        rows: [[1, 'Tarek'], [2, 'Heba']]
      },
      {
        name: 'Transactions', pk: ['TxID'], fk: ['AccID'],
        cols: ['TxID', 'AccID', 'Amount'],
        rows: [[501, 1, 600], [502, 1, 350]]
      }
    ]
  },
  {
    match: ['Using Warehouses and Inventory below'],
    tables: [
      {
        name: 'Warehouses', pk: ['WHID'],
        cols: ['WHID', 'City'],
        rows: [['W1', 'Cairo'], ['W2', 'Alex'], ['W3', 'Giza']]
      },
      {
        name: 'Inventory', pk: ['InvID'], fk: ['WHID'],
        cols: ['InvID', 'WHID', 'Qty'],
        rows: [[1, 'W1', 120], [2, 'W1', 80], [3, 'W2', 45]]
      }
    ]
  },
  {
    match: ['Look at BankAccounts below'],
    tables: [{
      name: 'BankAccounts', pk: ['AccNo'],
      cols: ['AccNo', 'Email', 'Balance', 'Status'],
      rows: [[1, 'a@bank.io', 250, 'Active']]
    }]
  },
  {
    match: ['Look at HotelBookings below'],
    tables: [
      {
        name: 'Rooms', pk: ['RoomNo'],
        cols: ['RoomNo', 'Type'],
        rows: [[301, 'Single'], [302, 'Double']]
      },
      {
        name: 'Bookings', pk: ['BookingID'], fk: ['RoomNo'],
        cols: ['BookingID', 'RoomNo', 'Guest'],
        rows: [[1, 302, 'Karim']]
      }
    ]
  }
];

function renderTables(q) {
  if (q.subj && q.subj !== 'db') return '';
  const hay = q.q + ' ' + (q.code || '');
  const def = TABLE_DEFS.find(d => d.match.some(m => hay.includes(m)));
  if (!def) return '';
  return `<div class="q-tables">${def.tables.map(t => {
    const pk = new Set(t.pk || []), fk = new Set(t.fk || []);
    return `<div class="q-tbl-wrap"><div class="q-tbl-title">Table: <span>${esc(t.name)}</span></div><table class="q-tbl"><thead><tr>${t.cols.map(c => `<th>${esc(c)}${pk.has(c) ? ' <em class="k-pk">PK</em>' : ''}${fk.has(c) ? ' <em class="k-fk">FK</em>' : ''}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(v => `<td class="${v === 'NULL' ? 'is-null' : ''}">${esc(String(v))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }).join('')}</div>`;
}
