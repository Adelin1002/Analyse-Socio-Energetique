import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">Clustering AFD</Link>
        <div className="space-x-4">
          <Link to="/" className="hover:underline">Accueil</Link>
          <Link to="/countries" className="hover:underline">Pays</Link>
          <Link to="/indicators" className="hover:underline">Indicateurs</Link>
          <Link to="/cluster-results" className="hover:underline">Résultats</Link>
          <Link to="/country-clusters" className="hover:underline">Affectations</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
