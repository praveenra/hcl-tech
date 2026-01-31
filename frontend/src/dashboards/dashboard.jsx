// const Dashboard

import { useEffect, useState } from "react";
import axios from "axios";
import  './dashboard.css'

function Dashboard() {
    const [users, setUsers] = useState([]);

  useEffect(() => {
    try {
      axios.get("http://localhost:5000/getusers", { withCredentials: true})
      .then((res) => {
        setUsers(res.data); 
      })
    } catch (err) {
      console.error(
        "Error fetching dashboard:",
        err.response?.data || err.message
      );
    }
  }, []);

  return (
    <div>
      <h2>User List</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.userid}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
