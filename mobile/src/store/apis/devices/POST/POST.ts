import messaging from "@react-native-firebase/messaging";
import {BASE_URL} from "@/config";
import {Platform} from "react-native";

export const getToken = async (accessToken: any) => {
    try {
        const token = await messaging().getToken();
        if (token) {
            const res = await fetch(BASE_URL + '/partner-users/devices/', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + accessToken,
                },
                body: JSON.stringify({
                    name: 'string',
                    registration_id: token,
                    active: true,
                    type: Platform.OS,
                }),
            });
        }
    } catch (error) {
        console.log(error);
    }
};