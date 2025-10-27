import React, { FC } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, width } from '@/theme/theme';
import {useTranslation} from "react-i18next";

interface SocialLinksProps {
    contacts: any[];
    disabled: boolean;
    setContactModalOpen: (open: boolean) => void;
    setContactModalData: (data: any) => void;
    socialNavigationHandler: (url: string, type: string) => Promise<void>;
}

const SocialLinks: FC<SocialLinksProps> = ({
                                               contacts,
                                               disabled,
                                               setContactModalOpen,
                                               setContactModalData,
                                               socialNavigationHandler,
                                           }) => {
    const { t } = useTranslation();

    return (
        <View style={styles.social}>
            {contacts.map((social: any) => (
                <Pressable
                    key={`socialPress${social.id}`}
                    onPress={async () => {
                        if (disabled) {
                            setContactModalData(social);
                            setContactModalOpen(true);
                        } else {
                            await socialNavigationHandler(social.link, social.contact_type);
                        }
                    }}>
                    <Image source={{ uri: social.logo }} style={{ width: 40, aspectRatio: 1 }} />
                </Pressable>
            ))}
            {disabled && (
                <Pressable
                    key={`socialPress_new`}
                    onPress={() => {
                        setContactModalData(null);
                        setContactModalOpen(true);
                    }}
                    style={{
                        width: 40,
                        aspectRatio: 1,
                        borderRadius: 20,
                        backgroundColor: COLORS.redColor,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}>
                    <Text style={{ fontSize: 22, color: COLORS.mainColor, textAlign: 'center' }}>+</Text>
                </Pressable>
            )}
        </View>
    );
};

export default SocialLinks;

const styles = StyleSheet.create({
    social: {
        flexDirection: 'row',
        columnGap: 10,
        position: 'absolute',
        bottom: 15,
        right: width / 40,
    },
});