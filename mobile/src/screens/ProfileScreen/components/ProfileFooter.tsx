import React, { FC } from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS } from '@/theme/theme';
import LoginSettings from "@/components/LoginSettings/LoginSettings.tsx";
import { ProfileItem } from '../logic/getProfileConfig';

interface ProfileFooterProps {
    profileFooter: ProfileItem[];
}

const ProfileFooter: FC<ProfileFooterProps> = ({ profileFooter }) => {
    return (
        <View style={styles.footer}>
            {profileFooter.map((item, index) => (
                <LoginSettings
                    key={index}
                    item={item}
                    index={index}
                    length={profileFooter.length}
                    isIcon={item.isIcon}
                />
            ))}
        </View>
    );
};

export default ProfileFooter;

const styles = StyleSheet.create({
    footer: {
        height: '100%',
        backgroundColor: COLORS.mainColor,
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
});