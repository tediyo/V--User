import axios from 'axios';

const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY';

export async function getRoutePoints(start, end) {
  const { latitude: startLat, longitude: startLng } = start;
  const { latitude: endLat, longitude: endLng } = end;

  const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${startLat},${startLng}&destination=${endLat},${endLng}&key=${GOOGLE_MAPS_API_KEY}`;

  try {
    const response = await axios.get(url);
    const points = [];

    if (response.data.routes.length) {
      const route = response.data.routes[0];
      const steps = route.legs[0].steps;

      // Extract points from each step in the route
      steps.forEach((step) => {
        const path = decodePolyline(step.polyline.points);
        points.push(...path);
      });
    }
    return points;
  } catch (error) {
    console.error('Error fetching route:', error);
    return [];
  }
}