import {Toast} from "react-native-toast-message/lib/src/Toast";
import {t} from "i18next";

// Нужны разъяснения по логике
export const deleteFeedback = async (
    feedbackId: number | string | null | undefined,
) => {
    Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('throwNewError'),
    });
    Toast.show({
        type: 'success',
        text1: t('Successfully'),
        text2: t('dataSavedSuccessfully'),
    });
};