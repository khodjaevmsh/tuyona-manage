import {COLORS} from '@/theme/theme';
import { useTranslation } from 'react-i18next';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { EditNavigationProp } from '@/navigation/types';

export interface ProfileItem {
    icon: JSX.Element;
    text: string;
    onPress: () => void;
    isIcon?: boolean;
}

export interface ProfileConfigProps {
    navigation: EditNavigationProp;
    t: ReturnType<typeof useTranslation>['t'];
    logoutHandler: () => void;
    askPermissionToDelete: () => void;
}

export const getProfileConfig = ({navigation, t, logoutHandler, askPermissionToDelete}: ProfileConfigProps): { profileSettings: ProfileItem[]; profileFooter: ProfileItem[] } => {
        const profileSettings: ProfileItem[] = [
            {
                icon: <Ionicons name="person" size={26} color={COLORS.blueColor} />,
                text: t('personalData'),
                onPress: () => navigation.navigate('Edit'),
            },
            {
                icon: <Ionicons name="card" size={26} color={COLORS.blueColor} />,
                text: t('bankCards'),
                onPress: () => navigation.navigate('Cards'),
            }
        ];

        const profileFooter: ProfileItem[] = [
            {
                icon: <Ionicons name="exit-outline" size={26} color={COLORS.blueColor} />,
                text: t('logoutText'),
                isIcon: false,
                onPress: logoutHandler,
            },
            {
                icon: <Ionicons name="close-circle" size={26} color={COLORS.redColor} />,
                text: t('deleteText'),
                isIcon: false,
                onPress: askPermissionToDelete,
            },
        ];

        return { profileSettings, profileFooter };
};