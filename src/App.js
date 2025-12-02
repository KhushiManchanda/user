import React, { useEffect, useState } from "react";

const App = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true); // Start loading
      try {
        const response = await fetch(`https://dummyjson.com/users?skip=${page * 10}`);
        const data = await response.json();
        setUsers(data.users);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false); // Stop loading
      }
    };

    fetchUsers();
  }, [page]);

  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User List</h2>

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {users && users.length > 0 ? (
            users.map((user) => (
              <div
                key={user.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  padding: "10px",
                  width: "200px",
                }}
              >
                <h3>
                  {user.firstName} {user.lastName}
                </h3>
                <p>Email: {user.email}</p>
                <button onClick={() => handleDelete(user.id)}>Delete</button>
              </div>
            ))
          ) : (
            <p>No users found</p>
          )}
        </div>
      )}

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}>
          Previous
        </button>
        <span style={{ margin: "0 10px" }}>Page {page + 1}</span>
        <button onClick={() => setPage((p) => p + 1)} disabled={users?.length < 10}>
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
