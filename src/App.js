import React, { useState, useEffect } from 'react';

const UserListingPage = () => {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 4; // Adjusted to match the visual density in your image [cite: 56]

  // 1. Fetch Data
  useEffect(() => {
    fetch('https://dummyjson.com/users?skip=0&limit=10') // [cite: 47]
      .then(res => res.json())
      .then(data => setUsers(data.users));
  }, []);

  // 2. Delete Logic
  const handleDelete = (userId) => {
    setUsers(users.filter(user => user.id !== userId)); // [cite: 54]
  };

  // 3. Pagination Logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1); // [cite: 56]
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1); // [cite: 56]
  };

  return (
    <div style={styles.pageContainer}>
      {/* Title */}
      <h1 style={styles.title}>Users Listing Page</h1>

      {/* User List */}
      <div style={styles.listContainer}>
        {currentUsers.map((user) => (
          <div key={user.id} style={styles.card}>
            
            {/* Left Side: Image & Text */}
            <div style={styles.userInfo}>
              <img 
                src={user.image} 
                alt={user.firstName} 
                style={styles.avatar}
              />
              <div style={styles.textContainer}>
                <h3 style={styles.name}>{user.firstName}</h3> {/* [cite: 50] */}
                <p style={styles.email}>{user.email}</p> {/* [cite: 50] */}
              </div>
            </div>

            {/* Right Side: Delete Button */}
            <button 
              onClick={() => handleDelete(user.id)}
              style={styles.deleteBtn}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#FEE2E2';
                e.currentTarget.style.color = '#EF4444';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#9CA3AF';
              }}
            >
              <TrashIcon />
            </button>
          </div>
        ))}
      </div>

      {/* Pagination Footer */}
      <div style={styles.paginationContainer}>
        <button 
          onClick={handlePrev} 
          disabled={currentPage === 1}
          style={{...styles.navBtn, opacity: currentPage === 1 ? 0.5 : 1}}
        >
          &lt; Previous
        </button>
        
        <span style={styles.pageInfo}>
          Page {currentPage} of {totalPages}
        </span>
        
        <button 
          onClick={handleNext} 
          disabled={currentPage === totalPages}
          style={{...styles.navBtn, opacity: currentPage === totalPages ? 0.5 : 1}}
        >
          Next &gt;
        </button>
      </div>
    </div>
  );
};

// SVG Icon for the Trash Can to match the grey outline style
const TrashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

// Styles Object
const styles = {
  pageContainer: {
    backgroundColor: '#EEF2FF', // Light blue background like the image
    minHeight: '100vh',
    padding: '40px',
    fontFamily: '"Inter", sans-serif',
  },
  title: {
    color: '#111827',
    fontSize: '32px',
    fontWeight: '800',
    marginBottom: '30px',
  },
  listContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px', // Spacing between cards
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px', // Rounded corners like the image
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  avatar: {
    width: '64px',
    height: '64px',
    borderRadius: '50%', // Circular image [cite: 52]
    objectFit: 'cover',
    border: '2px solid #F3F4F6',
  },
  textContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  name: {
    margin: 0,
    fontSize: '18px',
    fontWeight: '700',
    color: '#1F2937',
  },
  email: {
    margin: 0,
    fontSize: '14px',
    color: '#6B7280', // Grey text for email
  },
  deleteBtn: {
    background: 'transparent',
    border: 'none',
    borderRadius: '12px',
    width: '44px',
    height: '44px',
    cursor: 'pointer',
    color: '#9CA3AF', // Default grey color
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
  },
  paginationContainer: {
    marginTop: '30px',
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '20px 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
  },
  navBtn: {
    border: 'none',
    background: 'transparent',
    color: '#4B5563',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px',
  },
  pageInfo: {
    color: '#111827',
    fontWeight: '600',
    fontSize: '14px',
  }
};

export default UserListingPage;