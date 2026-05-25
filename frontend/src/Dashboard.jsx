import React, {useState, useEffect} from 'react'

function Dashboard() {
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem('user');
    if (data) {
      setUserInfo(JSON.parse(data));
    }
  }, []);
  return (
    <>
      <h1>Welcome, {userInfo?.name}! </h1>
      <p>Email: {userInfo?.email}</p>
      <img src={userInfo?.image} alt="Profile" />
      <button onClick={() => {
        localStorage.removeItem('user');
        window.location.href = '/';
      }}>
        Logout
      </button>
    </>
  )
}

export default Dashboard