import React, { useEffect, useState } from 'react';
import { getUserProfile, updateUserProfile } from '../api/userApi';
import { User } from '../types';

const UserProfile: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatedData, setUpdatedData] = useState<{ name?: string; email?: string }>({});

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const userId = '1'; // Replace with actual user ID from context or props
        const userProfile = await getUserProfile(userId);
        setUser(userProfile);
      } catch (err) {
        setError('Failed to fetch user profile');
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUpdatedData({ ...updatedData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      try {
        const updatedUser = await updateUserProfile(user.id, updatedData);
        setUser(updatedUser);
      } catch (err) {
        setError('Failed to update user profile');
      }
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h2>User Profile</h2>
      {user && (
        <form onSubmit={handleSubmit}>
          <div>
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={updatedData.name || user.name}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={updatedData.email || user.email}
              onChange={handleInputChange}
            />
          </div>
          <button type="submit">Update Profile</button>
        </form>
      )}
    </div>
  );
};

export default UserProfile;