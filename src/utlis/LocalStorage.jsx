import js from "@eslint/js";

const employees = [
    {
        "id":1,
        "fullName": "Nishant singh",
        "email": "emp01@gmail.com",
        "password": "123",
        "taskcounts":{
            "active":2,
            "newtask":1,
            "complete":1,
            "failed":1,
        },
        "tasks": [
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Project Alpha Kickoff Meeting",
                "taskDescription": "Prepare agenda and lead the kickoff meeting for Project Alpha.",
                "taskDate": "2025-10-01",
                "category": "Meetings"
            },
            {
                "active": false,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Draft Q4 Marketing Report",
                "taskDescription": "Analyze marketing data from Q3 and draft the Q4 report.",
                "taskDate": "2025-10-15",
                "category": "Reporting"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Client Onboarding for New Vendor",
                "taskDescription": "Coordinate with the new vendor's team to complete the onboarding process.",
                "taskDate": "2025-10-05",
                "category": "Client Management"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Review and Approve Budget",
                "taskDescription": "Finalize and approve the department's annual budget.",
                "taskDate": "2025-09-25",
                "category": "Financial"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true,
                "taskTitle": "Update CRM with New Leads",
                "taskDescription": "Update customer relationship management system with new lead information.",
                "taskDate": "2025-09-20",
                "category": "Data Entry"
            }
        ]
    },
    {
        
        "id":2,
        "fullName": "Rohan bedi",
        "email": "emp02@gmail.com",
        "password": "123",
        "taskcounts":{
            "active":3,
            "newtask":2,
            "complete":1,
            "failed":0,
        },
         "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Develop UI/UX Wireframes",
                "taskDescription": "Create initial wireframes for the new mobile application interface.",
                "taskDate": "2025-10-08",
                "category": "Design"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Backend API Development",
                "taskDescription": "Write code for the new user authentication API endpoint.",
                "taskDate": "2025-10-10",
                "category": "Development"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Bug Fix on Live System",
                "taskDescription": "Address and fix a critical bug reported on the production server.",
                "taskDate": "2025-09-28",
                "category": "Maintenance"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Prepare Weekly Team Report",
                "taskDescription": "Compile and present the team's weekly progress report.",
                "taskDate": "2025-10-03",
                "category": "Reporting"
            },
            {
                "active": false,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Research New Technology",
                "taskDescription": "Explore and document potential benefits of using new database technologies.",
                "taskDate": "2025-10-20",
                "category": "Research"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Code Review for Peer",
                "taskDescription": "Review and provide feedback on a colleague's recent code submission.",
                "taskDate": "2025-10-04",
                "category": "Development"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Create Technical Documentation",
                "taskDescription": "Write documentation for the new API, including examples and usage instructions.",
                "taskDate": "2025-10-18",
                "category": "Documentation"
            }
        ]
    },
    {
        "id":3,
        "fullName":"himanshu chaudhary",
        "email": "emp03@gmail.com",
        "password": "123",
        "taskcounts":{
            "active":1,
            "newtask":1,
            "complete":1,
            "failed":0,
        },
          "tasks": [
            {
                "active": true,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Schedule Client Demos",
                "taskDescription": "Book and manage client demonstration sessions for the new software.",
                "taskDate": "2025-10-12",
                "category": "Sales"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Follow-up with Potential Leads",
                "taskDescription": "Contact and follow-up with a list of warm leads from the recent conference.",
                "taskDate": "2025-09-29",
                "category": "Sales"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Market Analysis Report",
                "taskDescription": "Conduct a market analysis to identify new business opportunities.",
                "taskDate": "2025-10-25",
                "category": "Research"
            }
        ]
    }
];


const admin = [{
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }]

  export const setlocalStorage=()=>{
    localStorage.setItem('employee',JSON.stringify(employees));
    localStorage.setItem('admin',JSON.stringify(admin));
}

export const getlocalStorage=()=>{
    const employee = JSON.parse(localStorage.getItem('employee'))
    const admin = JSON.parse(localStorage.getItem('admin'))
return{employees,admin}
}

 