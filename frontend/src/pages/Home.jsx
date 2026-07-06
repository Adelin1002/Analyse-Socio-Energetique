import { useAppContext } from '../context/AppContext';

const Home = () => {
  const { countries, indicators, clusterResults, countryClusters, loading } = useAppContext();

  if (loading) return <p className="text-center text-gray-500">Chargement...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Tableau de bord – Analyse Clustering</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold">Pays</h2>
          <p className="text-3xl text-blue-600">{countries.length}</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold">Indicateurs</h2>
          <p className="text-3xl text-green-600">{indicators.length}</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold">Résultats de clustering</h2>
          <p className="text-3xl text-purple-600">{clusterResults.length}</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold">Affectations</h2>
          <p className="text-3xl text-orange-600">{countryClusters.length}</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
