import {BASE_URL} from "@/config";

export const loginRequest = ({phoneNumber, smsCode}: any) => {
    try {
        return fetch(BASE_URL + '/partner-users/login/', {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                phone_number: phoneNumber,
                code: smsCode,
                user_type: 'partner',
            }),
        });
    } catch (error) {
        console.log('loginRequest', error);
    }
}