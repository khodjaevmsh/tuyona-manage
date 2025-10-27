import {BASE_URL} from "@/config";

export const refreshToken = async ({isRefreshToken}: any) => {
    try {
        return await fetch(BASE_URL + '/users/token/refresh/', {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({refresh: isRefreshToken}),
        });
    } catch (error) {
        console.log('refreshToken', error);
    }
}