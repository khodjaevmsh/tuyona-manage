import {BASE_URL} from "@/config";

export const getUsersProviders = async ({user, language, accessToken}: any) => {
    try {
        return await fetch(
            BASE_URL + `/partner-users/${user?.id}/providers/`,
            {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'Accept-language': language,
                    Authorization: 'Bearer ' + accessToken,
                },
            },
        );
    } catch (error) {
        console.log('getUsersProvider', error);
    }
}