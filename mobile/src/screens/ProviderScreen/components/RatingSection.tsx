import React, { FC } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Rating } from '@kolking/react-native-rating';
import ReviewCount from './ReviewCount';
import { COLORS } from '@/theme/theme';
import { SVGs } from '@shared/SVGs';
import {useTranslation} from "react-i18next";


interface RatingSectionProps {
    serviceProvider: any;
    disabled: boolean;
    navigation: any;
}

const RatingSection: FC<RatingSectionProps> = ({ serviceProvider, disabled, navigation }) => {
    const { t } = useTranslation();

    return (
        <View style={styles.ratingContainer}>
            <View
                style={{
                    flex: 1,
                    justifyContent: 'space-around',
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    backgroundColor: COLORS.mainColor,
                    borderRadius: 20,
                    borderBottomRightRadius: 0,
                    flexDirection: 'row',
                    borderWidth: 1,
                    borderColor: disabled ? COLORS.lightGray : COLORS.redColor,
                }}>
                <View>
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'center',
                            alignItems: 'center',
                            columnGap: 5,
                        }}>
                        <Text
                            style={{
                                fontSize: 28,
                                color: disabled ? COLORS.lightGray : COLORS.redColor,
                            }}>
                            {serviceProvider?.avg_rating}
                        </Text>
                        <Rating
                            size={10}
                            rating={serviceProvider?.avg_rating}
                            stars-outline
                            fillColor={!disabled ? COLORS.redColor : COLORS.lightGray}
                            style={{ alignSelf: 'baseline', marginTop: 14 }}
                            baseColor={COLORS.lightGray}
                            disabled
                        />
                    </View>
                    <View style={{ alignItems: 'center', flexDirection: 'row', gap: 4 }}>
                        <Text
                            style={{
                                color: disabled ? COLORS.lightGray : COLORS.redColor,
                                fontSize: 14,
                            }}>
                            {serviceProvider?.total_reviews}
                        </Text>
                        <Text
                            style={{
                                fontSize: 14,
                                color: disabled ? COLORS.lightGray : COLORS.redColor,
                            }}>
                            {t('reviews')}
                        </Text>
                    </View>
                    <View
                        style={{
                            alignItems: 'center',
                            flexDirection: 'row',
                            gap: 4,
                            marginTop: 6,
                        }}>
                        <Text
                            style={{
                                color: disabled ? COLORS.lightGray : COLORS.redColor,
                                fontSize: 14,
                            }}>
                            {serviceProvider?.views_count}
                        </Text>
                        <Text
                            style={{
                                fontSize: 14,
                                color: disabled ? COLORS.lightGray : COLORS.redColor,
                            }}>
                            {t('views')}
                        </Text>
                    </View>
                </View>
                <View
                    style={{
                        width: 3,
                        backgroundColor: disabled ? COLORS.lightGray : COLORS.redColor,
                        height: '100%',
                        marginHorizontal: 5,
                    }}
                />
                <View style={{ justifyContent: 'space-between' }}>
                    <ReviewCount isDisabled={disabled} count={serviceProvider?.review_count_1} max={5} />
                    <ReviewCount isDisabled={disabled} count={serviceProvider?.review_count_2} max={4} />
                    <ReviewCount isDisabled={disabled} count={serviceProvider?.review_count_3} max={3} />
                    <ReviewCount isDisabled={disabled} count={serviceProvider?.review_count_4} max={2} />
                    <ReviewCount isDisabled={disabled} count={serviceProvider?.review_count_5} max={1} />
                </View>
            </View>
            <TouchableOpacity
                style={{
                    width: 100,
                    height: 100,
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: disabled ? COLORS.lightGray : COLORS.redColor,
                    borderRadius: 20,
                    borderBottomLeftRadius: 0,
                }}
                disabled={disabled}
                activeOpacity={0.7}
                onPress={() =>
                    navigation.navigate('Calendar', {
                        serviceProvider,
                        services: serviceProvider?.services,
                    })
                }>
                <Text style={{ fontSize: 13, color: COLORS.mainColor, marginBottom: 10 }}>{t('calendar')}</Text>
                <SVGs.CalendarIcon />
            </TouchableOpacity>
        </View>
    );
};

export default RatingSection;

const styles = StyleSheet.create({
    ratingContainer: {
        marginTop: 60,
        backgroundColor: COLORS.mainColor,
        borderRadius: 10,
        borderBottomRightRadius: 0,
        marginHorizontal: 8,
        flexDirection: 'row',
        gap: 8,
    },
});