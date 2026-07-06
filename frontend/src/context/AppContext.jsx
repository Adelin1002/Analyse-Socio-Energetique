import React, { createContext, useState, useContext, useEffect } from 'react';
import { getCountries, getIndicators, getClusterResults, getCountryClusters } from '../api/endpoints';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [countries, setCountries] = useState([]);
  const [indicators, setIndicators] = useState([]);
  const [clusterResults, setClusterResults] = useState([]);
  const [countryClusters, setCountryClusters] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [c, i, cr, cc] = await Promise.all([
        getCountries(),
        getIndicators(),
        getClusterResults(),
        getCountryClusters(),
      ]);
      setCountries(c.data);
      setIndicators(i.data);
      setClusterResults(cr.data);
      setCountryClusters(cc.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <AppContext.Provider value={{
      countries, setCountries,
      indicators, setIndicators,
      clusterResults, setClusterResults,
      countryClusters, setCountryClusters,
      loading, fetchAll
    }}>
      {children}
    </AppContext.Provider>
  );
};
