import messaging from "@react-native-firebase/messaging";
import {BASE_URL} from "@/config";

export const deleteFCMDevice = async ({accessToken}: any) => {
    try {
        const token = await messaging().getToken();
        const response = await fetch(BASE_URL + `/partner-users/users/devices/${token}/`, {
            method: 'DELETE',
            headers: {
                Authorization: 'Bearer ' + accessToken,
            },
        });
        if (response.status > 199 && response.status < 300 ) await messaging().deleteToken();
    } catch (error) {
        console.log('postMethodApi', error);
    }
}