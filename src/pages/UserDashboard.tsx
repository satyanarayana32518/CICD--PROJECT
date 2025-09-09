import { useAuth } from "../context/AuthContext";
import { useFiles } from "../context/FileContext";
import { Upload, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const { user } = useAuth();
  const { files } = useFiles();
  const navigate = useNavigate();

  // Mock storage usage
  const totalStorage = files.reduce((sum, file) => sum + file.size, 0);

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">User Dashboard</h1>

      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-3xl">
        <h2 className="text-xl font-semibold mb-2">Welcome, {user}</h2>
        <p className="text-gray-600 mb-4">Here’s an overview of your account:</p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-100 p-4 rounded-xl text-center">
            <p className="text-lg font-bold">{files.length}</p>
            <p className="text-gray-700">Files Uploaded</p>
          </div>
          <div className="bg-green-100 p-4 rounded-xl text-center">
            <p className="text-lg font-bold">{(totalStorage / 1024).toFixed(2)} KB</p>
            <p className="text-gray-700">Storage Used</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate("/upload")}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            <Upload size={18} /> Upload File
          </button>
          <button
            onClick={() => navigate("/my-files")}
            className="flex items-center gap-2 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800"
          >
            <FileText size={18} /> View My Files
          </button>
        </div>
      </div>
    </div>
  );
}
