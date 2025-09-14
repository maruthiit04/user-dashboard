import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchUserById } from '../api/userService';

const UserDetailsPage = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUserById(id).then((data) => setUser(data));
  }, [id]);

  if (!user) return <div className="p-4">Loading user details...</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">{user.name}</h1>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
      <p><strong>Company:</strong> {user.company.name}</p>
      <Link to="/" className="mt-4 inline-block text-blue-500 hover:underline">
        ← Back to Dashboard
      </Link>
    </div>
  );
};

export default UserDetailsPage;
