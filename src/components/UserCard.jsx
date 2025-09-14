import { Link } from 'react-router-dom';

const UserCard = ({ user }) => (
  <div className="border p-4 rounded shadow hover:bg-gray-100">
    <h2 className="text-lg font-semibold">{user.name}</h2>
    <p>{user.email}</p>
    <Link
      to={`/user/${user.id}`}
      className="mt-2 inline-block text-blue-500 hover:underline"
    >
      View Details
    </Link>
  </div>
);

export default UserCard;
