import {BASE_URL} from "@/config";

export const getCategoriesCharacters = async ({filterId, language}: {filterId: string, language: string}) => {
    try {
        const response = await fetch(
            BASE_URL + `/provider-categories/${filterId}/characteristics`,
            {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'Accept-language': language,
                },
            },
        );
        return await response.json();
    } catch (error) {
        console.log(error, 'getCategoriesCharacters');
    }
}