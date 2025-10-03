

export const makePostRequest = async (url: string, data: object) => {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
  
      const result = await response.json();
  
      if (response.ok) {
        return { success: true, result };
      } else {
        return { success: false, message: result.message || 'Request failed.' };
      }
    } catch (error) {
      console.error('Error:', error);
      return { success: false, message: 'An error occurred while making the request.' };
    }
  };
  