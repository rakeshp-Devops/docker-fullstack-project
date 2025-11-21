import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get(process.env.REACT_APP_API_URL + "/users")
      .then(res => {
        setUsers(res.data);
      })
      .catch(err => console.error("API Error:", err));
  }, []);

  return (
    <div>
      <h2>Users from Database</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

