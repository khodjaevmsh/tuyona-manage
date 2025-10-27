import React, { FC } from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS } from '@/theme/theme';
import LoginSettings from "@/components/LoginSettings/LoginSettings.tsx";
import { ProfileItem } from '../logic/getProfileConfig';

interface ProfileSettingsListProps {
    profileSettings: ProfileItem[];
}

const ProfileSettingsList: FC<ProfileSettingsListProps> = ({ profileSettings }) => {
    return (
        <View style={styles.body}>
            {profileSettings.map((item, index) => (
                <LoginSettings
                    key={index}
                    item={item}
                    index={index}
                    length={profileSettings.length}
                />
            ))}
        </View>
    );
};

export default ProfileSettingsList;

const styles = StyleSheet.create({
    body: {
        backgroundColor: COLORS.mainColor,
        marginVertical: 10,
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
});