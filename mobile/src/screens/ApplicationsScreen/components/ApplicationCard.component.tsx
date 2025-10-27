import {Image, Pressable, StyleSheet, Text, View} from "react-native";
import {COLORS, height, width} from "@/theme/theme.ts";
import {useGetNotificationsQuery} from "@/services/slices/notificationSlice.ts";
import {useAppSelector} from "@/providers/redux/type.ts";
import {useCancelApplicationMutation} from "@/services/slices/servicePorvider.ts";
import {useAppContext} from "@/providers/context/context.tsx";
import {useTranslation} from "react-i18next";
import {getLocalized} from "@/locales/getNameByLang.tsx";
import {log} from "react-native-reanimated-carousel/lib/typescript/utils/log";

export const ApplicationCard = ({item, setAcceptApplicationModal,  setAcceptApplicationData, }: any) => {

    const {providerId, accessToken} = useAppContext();
    const {t, i18n} = useTranslation();


    const [cancelApplication, {}] = useCancelApplicationMutation();
    const {user} = useAppSelector(state => state.user);
    const {data: applicationNotifications} = useGetNotificationsQuery({
        id: user?.id,
        data_type: 'application',
        notification_type: 'main',
        viewed: false
    }, {skip: !user?.id});

    const rejectHandler = (id: number) => {
        cancelApplication({id, token: accessToken, partnerId: providerId});
    };
    const acceptHandler = (application: any) => {
        setAcceptApplicationModal(true);
        setAcceptApplicationData(application);
    };


    return (
        <View
            style={{
                backgroundColor: COLORS.mainColor,
                marginBottom: 10,
                borderRadius: 20,
                padding: 10,
            }}
            key={`application-${item.id}`}>
            {applicationNotifications?.flatMap(i => i?.data?.id).indexOf(item.id.toString()) > -1 ? (
                <View
                    style={{
                        width: 10,
                        height: 10,
                        backgroundColor: COLORS.redColor,
                        position: 'absolute',
                        borderRadius: 10,
                        right: 10,
                        top: 10,
                    }}
                />
            ) : (
                ''
            )}
            <View style={{display: 'flex', flexDirection: 'row', gap: 10}}>
                <View
                    style={{
                        width: 12,
                        height: 70,
                        borderRadius: 6,
                        backgroundColor: item?.service?.color
                            ? item?.service?.color
                            : COLORS.redColor,
                    }}></View>
                <View style={styles.user}>
                    <Image
                        style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: 6,
                        }}
                        source={{uri: item?.service?.main_photo}}
                    />
                </View>
                <View
                    style={{
                        justifyContent: 'space-between',
                    }}>
                    <Text style={styles.name}>{getLocalized(item?.service, 'title', i18n.language)}</Text>
                    <Text style={styles.price}>
                        {(+item?.amount).toLocaleString('ru')}{' '}
                        {item?.currency === 'USD' ? '$' : t('sum')}
                    </Text>
                </View>
            </View>
            <Text>{item?.comment || ''}</Text>
            <View
                style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    paddingVertical: 10,
                }}>
                <Text style={styles.name}>{t('date')}: {item?.date}</Text>
                <View>
                    <Text style={styles.name}>{t('start')}: {item?.start_time}</Text>
                    <Text style={styles.name}>{t('end')}: {item?.end_time}</Text>
                </View>
            </View>
            <View
                style={{
                    flexDirection: 'row',
                    gap: 10,
                }}>
                <Pressable
                    style={{
                        ...styles.submitButton,
                        backgroundColor: COLORS.redColor,
                    }}
                    onPress={() => {
                        rejectHandler(item.id);
                    }}>
                    <Text style={styles.title}>{t('refuse')}</Text>
                </Pressable>
                <Pressable
                    style={{
                        ...styles.submitButton,
                        backgroundColor: COLORS.greenColor,
                    }}
                    onPress={() => {
                        if (
                            applicationNotifications?.flatMap(i => i?.data?.id).indexOf(item.id.toString()) >
                            -1
                        )
                            applicationMarkAsRead(item.id);
                        acceptHandler(item);
                    }}>
                    <Text style={styles.title}>{t('readMore')}</Text>
                </Pressable>
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingVertical: 5,
        gap: 6,
    },
    submitButton: {
        flex: 1,
        backgroundColor: COLORS.redColor,
        paddingHorizontal: 10,
        paddingVertical: 15,
        borderRadius: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.mainColor,
        textAlign: 'center',
    },
    sliderImage: {
        width: width,
        height: height / 3,
        resizeMode: 'cover',
    },
    top: {
        position: 'absolute',
        top: height / 6,
        left: width / 40,
        height: height / 14,
        justifyContent: 'space-between',
    },
    favoriteBlock: {
        position: 'absolute',
        right: 0,
        bottom: 60,
    },
    social: {
        flexDirection: 'row',
        columnGap: 10,
        position: 'absolute',
        bottom: 15,
        right: width / 40,
    },
    characteristic: {marginVertical: 8, paddingHorizontal: 8},
    userContainer: {
        paddingHorizontal: 8,
    },
    user: {
        width: 70,
        aspectRatio: 1,
        backgroundColor: COLORS.mainColor,
        borderRadius: 20,
        borderBottomLeftRadius: 0,
    },
    userImage1: {
        width: '100%',
        height: '100%',
        borderRadius: 6,
    },
    subImg: {
        width: 30,
        height: 30,
        bottom: 0,
        right: 0,
        borderRadius: 5,
        borderBottomLeftRadius: 0,
    },
    name: {
        fontSize: 14,
        fontWeight: '500',
        color: COLORS.blackColor,
    },
    price: {
        fontSize: 16,
        fontWeight: '500',
        color: COLORS.redColor,
    },
    short: {
        fontSize: 12,
        fontWeight: '300',
        color: COLORS.blueColor,
        marginBottom: 2,
    },
    descContainer: {
        marginTop: 60,
        paddingHorizontal: 8,
    },

    ratingContainer: {
        marginTop: 60,
        backgroundColor: COLORS.mainColor,
        borderRadius: 10,
        borderBottomRightRadius: 0,
        marginHorizontal: 8,
        flexDirection: 'row',
        gap: 8,
    },

    btnContainer: {flexDirection: 'row', justifyContent: 'space-between'},
    textBtn: {fontSize: 16, fontWeight: '300', color: COLORS.lightGray},
    desc: {
        fontSize: 16,
        fontWeight: '300',
        color: COLORS.blackColor,
    },
    cardContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
        flexWrap: 'wrap',
    },
});
