const clusterColors = [
  'bg-red-200', 'bg-blue-200', 'bg-green-200',
  'bg-yellow-200', 'bg-purple-200', 'bg-pink-200',
  'bg-indigo-200', 'bg-teal-200'
];

const ClusterChart = ({ clusterData, getCountryName }) => {
  // clusterData: tableau d'objets { country, cluster_label }
  if (!clusterData || clusterData.length === 0) {
    return <p>Aucune donnée de cluster.</p>;
  }

  // Grouper par cluster
  const grouped = {};
  clusterData.forEach(item => {
    const label = item.cluster_label;
    if (!grouped[label]) grouped[label] = [];
    grouped[label].push(item.country);
  });

  const clusterLabels = Object.keys(grouped).sort((a,b) => a - b);

  return (
    <div className="space-y-4">
      {clusterLabels.map((label, idx) => (
        <div key={label} className={`p-4 rounded shadow ${clusterColors[idx % clusterColors.length]}`}>
          <h3 className="font-semibold mb-2">Cluster {label} ({grouped[label].length} pays)</h3>
          <div className="flex flex-wrap gap-2">
            {grouped[label].map(countryCode => (
              <span key={countryCode} className="bg-white px-2 py-1 rounded text-sm shadow">
                {getCountryName ? getCountryName(countryCode) : countryCode}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ClusterChart;
