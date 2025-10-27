import {BASE_URL} from "@/config";

export const editProviderHandler = async ({providerId, accessToken, body}: any) => {
    try {
        return await fetch(
            BASE_URL + `/service-providers/${providerId}/`,
            {
                method: 'PUT',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + accessToken,
                },
                body: JSON.stringify({name_ru: body.name, description_ru: body.description}),
            },
        );
    } catch (error) {
        console.log('editProviderHandler', error);
    }
}