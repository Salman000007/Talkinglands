import { useEffect, useState } from 'react';
import mockData from '../utils/mapUtils';

const useSpatialData = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setData(mockData);
    }, 500);
  }, []);

  return { data };
};

export default useSpatialData;
