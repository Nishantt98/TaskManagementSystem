import React, { useContext, useEffect, useState } from 'react'
import Login from './component/Auth/Login'
import EmployeeDashboard from './component/Dashboard/EmployeeDashboard'
import AdminDashboard from './component/Dashboard/AdminDashboard'
import { getlocalStorage, setlocalStorage } from './utlis/LocalStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  
  const [user,setuser]= useState(null);
  const [loginInUserdate,setloginInUserData] = useState(null)
  const [userData,setuserData] = useContext(AuthContext)

  useEffect(()=>{
   const loginInUser = localStorage.getItem('loginInUser')
   
   if(loginInUser){
      const UserData = JSON.parse(loginInUser)
      setuser(UserData.role)
      setloginInUserData(UserData.data)
   }
  },[])

  const hangleLogin = (email,password)=>{
        if(  email == 'admin@gmail.com' && password == '123'){
          setuser('admin');
          localStorage.setItem('loginInUser',JSON.stringify({role :'admin'}))
          
        }else if(userData){
        const employee = userData.find((e)=>email == e.email && e.password == password)
        if(employee){
          setuser('employee')
          setloginInUserData(employee)
          localStorage.setItem('loginInUser',JSON.stringify({role :'employee',data:employee}))
        }
        }
        else{
          alert("Invalid Details")
        }
  }


  
  return (
    <>
      {!user? <Login  hangleLogin={hangleLogin}/>: ''}
      {user == 'admin'? <AdminDashboard changeUser={setuser}/> : (user == 'employee'?<EmployeeDashboard changeUser={setuser} data={loginInUserdate}/>:null)}
    </>
  )
}

export default App
