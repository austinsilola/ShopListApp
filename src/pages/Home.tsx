import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div>
      <h1>Welcome to the Shopping List App</h1>
      <p>Your one-stop solution for managing your shopping lists!</p>
      <nav>
        <ul>
          <li>
            <Link to="/login">Login</Link>
          </li>
          <li>
            <Link to="/register">Register</Link>
          </li>
          <li>
            <Link to="/profile">Profile</Link>
          </li>
          <li>
            <Link to="/shopping-list">Shopping List</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Home;