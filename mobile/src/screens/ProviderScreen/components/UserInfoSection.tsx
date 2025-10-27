import React, { FC } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import LottieView from 'lottie-react-native';
import { SVGs } from '@shared/SVGs';
import { COLORS } from '@/theme/theme';
import {useTranslation} from "react-i18next";

interface UserInfoSectionProps {
    serviceProvider: any;
    disabled: boolean;
    setLogoModalOpen: (open: boolean) => void;
    setNameModalOpen: (open: boolean) => void;
}

const UserInfoSection: FC<UserInfoSectionProps> = ({
                                                       serviceProvider,
                                                       disabled,
                                                       setLogoModalOpen,
                                                       setNameModalOpen,
                                                   }) => {
    const { t } = useTranslation();

    return (
        <View style={styles.userContainer}>
            <View style={styles.userWrapper}>
                <Pressable style={styles.user}>
                    {serviceProvider?.logo ? (
                        <>
                            <Image style={styles.userImage} source={{ uri: serviceProvider?.logo }} />
                            {disabled && (
                                <Pressable
                                    onPress={() => setLogoModalOpen(true)}
                                    style={{
                                        position: 'absolute',
                                        zIndex: 100,
                                        backgroundColor: COLORS.redColor,
                                        padding: 4,
                                        borderRadius: 20,
                                        right: 10,
                                        top: 10,
                                    }}>
                                    <SVGs.PenIcon />
                                </Pressable>
                            )}
                        </>
                    ) : (
                        <Pressable
                            onPress={() => {
                                setLogoModalOpen(true);
                            }}
                            disabled={!disabled}
                            style={[styles.userImage, { backgroundColor: COLORS.redColor }]}>
                            <LottieView
                                source={require('@/assets/animations/uploadPhotoAnim.json')}
                                autoPlay
                                loop
                                style={{ width: '100%', height: '100%' }}
                            />
                        </Pressable>
                    )}
                </Pressable>

                <Pressable
                    onPress={() => {
                        if (disabled) setNameModalOpen(true);
                    }}
                    style={{ flexDirection: 'row', justifyContent: 'space-between', flex: 1 }}>
                    <Text
                        style={[
                            styles.name,
                            { height: 40, width: 200, color: COLORS.blackColor, flex: 1 },
                        ]}>
                        {serviceProvider?.name}
                    </Text>
                    {disabled && (
                        <Pressable
                            onPress={() => {
                                setNameModalOpen(true);
                            }}
                            style={{
                                aspectRatio: 1,
                                backgroundColor: COLORS.redColor,
                                padding: 4,
                                borderRadius: 20,
                            }}>
                            <SVGs.PenIcon />
                        </Pressable>
                    )}
                </Pressable>
            </View>
        </View>
    );
};

export default UserInfoSection;

const styles = StyleSheet.create({
    userContainer: {
        paddingHorizontal: 8,
    },
    userWrapper: {
        position: 'absolute',
        top: -50,
        left: 8,
        flexDirection: 'row',
        alignItems: 'flex-end',
    },
    user: {
        width: 100,
        aspectRatio: 1,
        backgroundColor: COLORS.mainColor,
        borderRadius: 20,
        borderBottomLeftRadius: 0,
        padding: 4,
    },
    userImage: {
        width: '100%',
        height: '100%',
        borderRadius: 20,
        borderBottomLeftRadius: 0,
    },
    name: {
        fontSize: 18,
        fontWeight: '500',
        color: COLORS.blackColor,
        alignItems: 'center',
        justifyContent: 'center',
    },
    short: {
        fontSize: 12,
        fontWeight: '300',
        color: COLORS.blackColor,
        marginBottom: 2,
    },
});
