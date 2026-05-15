// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }
// export default App;
import React, { useEffect, useState } from "react";

function API() {
  const [selectedUser, setSelectedUser] = useState(1);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  // Fetch User Data
  const fetchUserData = async () => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${selectedUser}`
      );

      const data = await response.json();

      setUserName(data.name);
      setUserEmail(data.email);
    } catch (error) {
      console.log("Error fetching user data:", error);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [selectedUser]);

  return (
    <div className="container mt-5">
      <div
        className="card shadow p-4 mx-auto"
        style={{ maxWidth: "500px" }}
      >
        <h2 className="text-primary mb-3">
          Selected User ID: {selectedUser}
        </h2>

        <h4 className="mb-2">User Name: {userName}</h4>

        <h5 className="text-muted">
          Email: {userEmail}
        </h5>

        <div className="mt-4">
          <label className="form-label fw-bold">
            Choose a User
          </label>

          <select
            className="form-select"
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
          >
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
            <option value={5}>5</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default API;