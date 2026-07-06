const IndicatorTable = ({ indicators, countries }) => {
  const getCountryName = (code) => {
    const c = countries.find(c => c.code === code);
    return c ? c.name : code;
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Pays</th>
            <th className="p-2">Année</th>
            <th className="p-2">Accès électricité (%)</th>
            <th className="p-2">CO₂ (t/pers)</th>
            <th className="p-2">PIB/hab ($)</th>
            <th className="p-2">Intensité énergétique</th>
            <th className="p-2">Renouvelable (%)</th>
            <th className="p-2">Population</th>
          </tr>
        </thead>
        <tbody>
          {indicators.map(ind => (
            <tr key={ind.id} className="border-t hover:bg-gray-50">
              <td className="p-2">{getCountryName(ind.country)}</td>
              <td className="p-2">{ind.year}</td>
              <td className="p-2">{ind.electricity_access}</td>
              <td className="p-2">{ind.co2_emissions}</td>
              <td className="p-2">{ind.gdp_per_capita}</td>
              <td className="p-2">{ind.energy_intensity}</td>
              <td className="p-2">{ind.renewable_share}</td>
              <td className="p-2">{ind.population}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IndicatorTable;
