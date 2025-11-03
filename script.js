const ADMIN_PASS="2513";

// Data
let employees=JSON.parse(localStorage.getItem('employees'))||[];
let schedule=JSON.parse(localStorage.getItem('schedule'))||[];
let events=JSON.parse(localStorage.getItem('events'))||[];
let reports=JSON.parse(localStorage.getItem('reports'))||[];

// Show/Hide modals
function showAdminLogin(){document.getElementById('adminLogin').style.display='flex'; document.getElementById('empIcon').style.display='none';}
function hideAdminLogin(){document.getElementById('adminLogin').style.display='none'; if(document.getElementById('employeePanel').style.display==='none'){document.getElementById('empIcon').style.display='block';}}
function showEmployeeLogin(){document.getElementById('employeeLogin').style.display='flex'; document.getElementById('adminIcon').style.display='none';}
function hideEmployeeLogin(){document.getElementById('employeeLogin').style.display='none'; if(document.getElementById('adminPanel').style.display==='none'){document.getElementById('adminIcon').style.display='block';}}

// Admin login
function adminLogin(){
    const pass=document.getElementById('adminPassword').value;
    if(pass===ADMIN_PASS){
        hideAdminLogin();
        document.getElementById('adminPanel').style.display='block';
        document.getElementById('empIcon').style.display='none';
        renderAdminPanel();
    } else { alert("Wrong password!"); }
}

// Employee login
function employeeLogin(){
    const name=document.getElementById('empName').value;
    const code=document.getElementById('empCode').value;
    const emp=employees.find(e=>e.name===name&&e.code===code);
    if(emp){
        hideEmployeeLogin();
        document.getElementById('employeePanel').style.display='block';
        document.getElementById('adminIcon').style.display='none';
        document.getElementById('empWelcome').innerText=`Welcome, ${name}`;
        renderEmployeePanel(emp);
    } else { alert("Invalid credentials!"); }
}

// --- Admin panel ---
function renderAdminPanel(){
    const content=document.getElementById('windowContent');
    content.innerHTML=`
    <h3>Employees</h3>
    <ul>${employees.map((e,i)=>`<li>${e.name} (${e.code}) <button onclick="deleteEmployee(${i})">Delete</button></li>`).join('')}</ul>
    <button onclick="addEmployee()">Add Employee</button>
    <h3>Schedule & Events</h3>
    <button onclick="addSchedule()">Add Schedule</button>
    <button onclick="addEvent()">Add Event</button>
    <h3>Reports</h3>
    <ul>${reports.map((r,i)=>`<li>${r.name}: ${r.text} <button onclick="deleteReport(${i})">Delete</button></li>`).join('')}</ul>
    `;
}

// Add employee
function addEmployee(){
    const name=prompt("Employee Name:");
    const code=prompt("Employee Code:");
    if(name&&code){employees.push({name,code}); localStorage.setItem('employees',JSON.stringify(employees)); renderAdminPanel(); alert(`Send this code to employee: ${code}`);}
}
function deleteEmployee(i){employees.splice(i,1); localStorage.setItem('employees',JSON.stringify(employees)); renderAdminPanel();}

// Add schedule
function addSchedule(){
    const text=prompt("Schedule Text:");
    const file=prompt("File URL (optional):");
    if(text){schedule.push({text,file}); localStorage.setItem('schedule',JSON.stringify(schedule)); renderAdminPanel();}
}

// Add event
function addEvent(){
    const text=prompt("Event Text:");
    const date=prompt("Event Date:");
    const file=prompt("File URL (optional):");
    if(text&&date){events.push({text,date,file}); localStorage.setItem('events',JSON.stringify(events)); renderAdminPanel();}
}

// Delete report
function deleteReport(index){reports.splice(index,1); localStorage.setItem('reports',JSON.stringify(reports)); renderAdminPanel();}

// Employee panel render
function renderEmployeePanel(emp){
    const schDiv=document.getElementById('empSchedule');
    schDiv.innerHTML=`<h3>Schedule</h3>`+schedule.map(s=>`<div>${s.text} ${s.file?`<a href="${s.file}" target="_blank">File</a>`:""}</div>`).join('');
    const evDiv=document.getElementById('empEvents');
    evDiv.innerHTML=`<h3>Events</h3>`+events.map(e=>`<div>${e.date}: ${e.text} ${e.file?`<a href="${e.file}" target="_blank">File</a>`:""}</div>`).join('');
}

// Send report
function sendReport(){
    const text=document.getElementById('reportText').value;
    const name=document.getElementById('empWelcome').innerText.replace("Welcome, ","");
    if(text){reports.push({name,text}); localStorage.setItem('reports',JSON.stringify(reports)); document.getElementById('reportText').value=""; alert("Report sent!");}
}
