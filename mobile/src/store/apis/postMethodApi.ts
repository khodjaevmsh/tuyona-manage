import {BASE_URL} from '@/config';

export const postMethodApi = async (
  endpoint: string,
  data: string,
  token: string,
) => {
  try {
    return await fetch(BASE_URL + endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify({service_provider: data}),
    });
  } catch (error) {
    console.log('postMethodApi', error);
  }
};
