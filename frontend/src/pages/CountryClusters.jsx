import { useAppContext } from '../context/AppContext';
import ClusterChart from '../components/ClusterChart';

const CountryClusters = () => {
  const { countryClusters, countries, clusterResults } = useAppContext();

  const getCountryName = (code) => {
    const c = countries.find(c => c.code === code);
    return c ? c.name : code;
  };

  const getAlgorithm = (resultId) => {
    const r = clusterResults.find(cr => cr.id === resultId);
    return r ? r.algorithm : 'Inconnu';
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Affectations des pays aux clusters</h1>
      {countryClusters.length === 0 ? (
        <p>Aucune affectation enregistrée.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow rounded">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2">Pays</th>
                <th className="p-2">Cluster</th>
                <th className="p-2">Algorithme</th>
                <th className="p-2">Distance au centre</th>
              </tr>
            </thead>
            <tbody>
              {countryClusters.map(cc => (
                <tr key={cc.id} className="border-t">
                  <td className="p-2">{getCountryName(cc.country)}</td>
                  <td className="p-2">{cc.cluster_label}</td>
                  <td className="p-2">{getAlgorithm(cc.cluster_result)}</td>
                  <td className="p-2">{cc.distance_to_centroid?.toFixed(3) || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        <ClusterChart
            clusterData={countryClusters}
            getCountryName={getCountryName}
          />
        </div>
      )}
    </div>
  );
};

export default CountryClusters;
