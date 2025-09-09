import { useFiles } from "../context/FileContext";

export default function AdminDashboard() {
  const { files } = useFiles();

  // Mock user data (you can expand later)
  const users = [
    { id: "user1@example.com", files: 3 },
    { id: "user2@example.com", files: 5 },
  ];

  const totalStorage = files.reduce((sum, file) => sum + file.size, 0);

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-4xl">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-100 p-4 rounded-xl text-center">
            <p className="text-lg font-bold">{users.length}</p>
            <p className="text-gray-700">Total Users</p>
          </div>
          <div className="bg-green-100 p-4 rounded-xl text-center">
            <p className="text-lg font-bold">{files.length}</p>
            <p className="text-gray-700">Total Files</p>
          </div>
          <div className="bg-purple-100 p-4 rounded-xl text-center">
            <p className="text-lg font-bold">{(totalStorage / 1024).toFixed(2)} KB</p>
            <p className="text-gray-700">Storage Used</p>
          </div>
        </div>

        {/* User File Table */}
        <h2 className="text-xl font-semibold mb-3">User File Overview</h2>
        <table className="w-full border border-gray-200 rounded-lg">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2 border">User</th>
              <th className="p-2 border">Files Uploaded</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td className="p-2 border">{u.id}</td>
                <td className="p-2 border">{u.files}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
