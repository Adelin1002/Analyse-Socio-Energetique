import { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { createCountry, deleteCountry } from '../api/endpoints';
import CountryForm from '../components/CountryForm';

const Countries = () => {
  const { countries, fetchAll } = useAppContext();
  const [showForm, setShowForm] = useState(false);

  const handleCreate = async (data) => {
    await createCountry(data);
    fetchAll();
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer ce pays ?')) {
      await deleteCountry(id);
      fetchAll();
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Pays</h1>
      <button
        onClick={() => setShowForm(!showForm)}
        className="bg-green-500 text-white px-4 py-2 rounded mb-4"
      >
        {showForm ? 'Annuler' : 'Ajouter un pays'}
      </button>
      {showForm && <CountryForm onSubmit={handleCreate} />}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {countries.map(country => (
          <div key={country.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <p className="font-semibold">{country.name}</p>
              <p className="text-sm text-gray-500">{country.code}</p>
            </div>
            <button
              onClick={() => handleDelete(country.id)}
              className="bg-red-500 text-white px-2 py-1 rounded text-sm"
            >
              Supprimer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Countries;
