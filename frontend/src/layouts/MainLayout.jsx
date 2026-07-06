import { Link } from 'react-router-dom';
import Navbar from "../components/Navbar";

const MainLayout = ({ children }) => (
  <div className="min-h-screen flex flex-col bg-gray-100">
    <Navbar />
    <main className="flex-1 container mx-auto p-6">
      {children}
    </main>
  </div>
);

export default MainLayout;
