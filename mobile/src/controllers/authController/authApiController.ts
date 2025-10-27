import {BASE_URL} from '@/config';

//login & registration api
export const authApiController = async (
  endpoint: string,
  method: string,
  data: {
    phoneNumber: string | undefined;
    lastName?: string;
    firstName?: string;
  },
) => {
  try {
    const response = await fetch(BASE_URL + endpoint, {
      method,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        first_name: data.firstName,
        last_name: data.lastName,
        phone_number: data.phoneNumber,
      }),
    });

    // if (!response) {
    //   throw new Error('Регистрация не удалась, попробуйте снова!');
    // }

    return await response.json();
  } catch (error) {
    console.log('authApiController error', error);
    return error;
  }
};
