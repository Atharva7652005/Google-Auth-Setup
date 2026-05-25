import React from 'react'
import { Link } from 'react-router-dom'

function PageNotFound() {
  return (
    <>
      <h1>404</h1>
      <p>Page Not Found</p>
      <Link to="/login">
        <button>Back to Login</button>
      </Link>
    </>
  )
}

export default PageNotFound