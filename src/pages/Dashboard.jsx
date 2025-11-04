import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Welcome, {user.name}</h2>
      <p className="text-gray-600">Role: {user.role}</p>
      <p className="mt-3">
        Here will come hostel/room details and reports access.
      </p>
    </div>
  );
}
