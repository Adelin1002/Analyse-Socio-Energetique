import { useState } from 'react';

const CountryForm = ({ onSubmit, initialData = {} }) => {
  const [name, setName] = useState(initialData.name || '');
  const [code, setCode] = useState(initialData.code || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, code });
    setName('');
    setCode('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-4">
      <div className="mb-2">
        <label className="block text-sm font-medium">Nom</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
      </div>
      <div className="mb-2">
        <label className="block text-sm font-medium">Code (ISO)</label>
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Enregistrer
      </button>
    </form>
  );
};

export default CountryForm;
