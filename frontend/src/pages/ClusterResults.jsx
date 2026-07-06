import { useAppContext } from '../context/AppContext';

const ClusterResults = () => {
  const { clusterResults } = useAppContext();
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Résultats de clustering</h1>
      {clusterResults.map(cr => (
        <div key={cr.id} className="bg-white p-4 rounded shadow mb-2">
          <p>Algorithme : {cr.algorithm}</p>
          <p>Nombre de clusters : {cr.n_clusters}</p>
          <p>Paramètres : {JSON.stringify(cr.parameters)}</p>
          <p>Score silhouette : {cr.silhouette_score}</p>
        </div>
      ))}
    </div>
  );
};

export default ClusterResults;
