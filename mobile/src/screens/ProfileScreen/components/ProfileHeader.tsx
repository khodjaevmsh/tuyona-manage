import React, { FC } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, SIZES, width } from '@/theme/theme';

interface ProfileHeaderProps {
    user: any;
    base64Url: string | null;
    pickImage: () => void;
}

const ProfileHeader: FC<ProfileHeaderProps> = ({ user, base64Url, pickImage }) => {
    return (
        <View style={styles.headerContainer}>
            <TouchableOpacity style={styles.wrapper} onPress={pickImage}>
                {user?.avatar || base64Url ? (
                    <Image
                        source={{ uri: user?.avatar || base64Url! }}
                        style={styles.image}
                    />
                ) : (
                    <>
                        <Ionicons name="person" size={50} color={COLORS.lightGray} />
                        <View style={styles.plus}>
                            <Text style={styles.plusText}>+</Text>
                        </View>
                    </>
                )}
            </TouchableOpacity>
            <View style={styles.userInfo}>
                <Text style={styles.name}>{user?.first_name}</Text>
                <Text style={styles.name}>{user?.last_name}</Text>
            </View>
        </View>
    );
};

export default ProfileHeader;

const styles = StyleSheet.create({
    headerContainer: {
        paddingHorizontal: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    wrapper: {
        width: width / 6,
        aspectRatio: 1,
        backgroundColor: COLORS.grayColor,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: COLORS.redColor,
    },
    userInfo: {
        flexDirection: 'row',
        columnGap: 10,
    },
    name: {
        fontSize: SIZES.medium,
        fontWeight: '400',
        marginTop: 10,
        color: COLORS.blackColor,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    plus: {
        position: 'absolute',
        width: 25,
        aspectRatio: 1,
        backgroundColor: COLORS.blueColor,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        right: 4,
        bottom: 4,
    },
    plusText: {
        color: COLORS.mainColor,
        fontSize: SIZES.medium,
    },
});