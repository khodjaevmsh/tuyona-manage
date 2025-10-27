import {BASE_URL} from "@/config";
import Toast from "react-native-toast-message";
import {t} from "i18next";

export const smsVerificationCode = async (phoneNumber: string | undefined) => {
    try {
        const result = await fetch(BASE_URL + '/users/get-verification-code/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            body: JSON.stringify({phone_number: phoneNumber}),
        });

        if (result.status != 200) {
            Toast.show({
                type: 'error',
                text1: t('error'),
                text2: t('failedSendSMS'),
            })
        }
    } catch (error) {
        console.log(error, 'get verification code');
    }
};