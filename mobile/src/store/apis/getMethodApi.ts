import {BASE_URL} from '@/config';

export const getMethodApi = async (
  endpoint: string,
  language: string,
  token?: string | undefined | unknown,
  providerId? : string | undefined | unknown,
) => {
  try {
    const response = await fetch(BASE_URL + endpoint, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'Accept-language': language,
        Authorization: token ? 'Bearer ' + token : '',
        providerId: providerId ? providerId : null
      },
    });
    return await response.json();
  } catch (error) {
    console.log(`getMethodApi ${BASE_URL + endpoint}`, error);
  }
};
