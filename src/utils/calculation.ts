import {useEffect} from 'react';
import api from '../api/axiosAPI';

const fareCalculation = async (vehicleCategory: any, zone?: any) => {
  const withZone = `/fare/${vehicleCategory}/${zone}`;
  const withoutZone = `/fare/${vehicleCategory}}`;
  try {
    const response = await api.get(zone ? withZone : withoutZone);
    const data = response.data;
    return data;
  } catch (e) {
    //console.log(e)
  }
};

export default fareCalculation;
