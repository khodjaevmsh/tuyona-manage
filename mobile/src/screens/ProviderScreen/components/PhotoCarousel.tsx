import React, { FC, useRef } from 'react';
import {Image, Platform, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import SlideDots from '@/components/SlideDots/SlideDots';
import { COLORS, width, height } from '@/theme/theme';
import {useTranslation} from "react-i18next";
import SocialLinks from "@/screens/ProviderScreen/components/SocialLinks.tsx";

interface PhotoCarouselProps {
    photos: any[];
    active: number;
    setActive: (index: number) => void;
    disabled: boolean;
    setPhotoModalOpen: (open: boolean) => void;
    setPhotoModalData: (data: any) => void;
    goBackHandler: any;
    insets: { top: number };
    setSettingsModalOpen: any
    serviceProvider: any;
    setContactModalOpen: any;
    setContactModalData: any;
    socialNavigationHandler: any;
}

const PhotoCarousel: FC<PhotoCarouselProps> = ({
                                                   photos,
                                                   active,
                                                   setActive,
                                                   disabled,
                                                   setPhotoModalOpen,
                                                   setPhotoModalData,
                                                   goBackHandler,
                                                   insets,
                                                   setSettingsModalOpen,
                                                   serviceProvider,
                                                   setContactModalOpen,
                                                   setContactModalData,
                                                   socialNavigationHandler
                                               }) => {
    const { t } = useTranslation();
    const scrollCarouselRef = useRef<ScrollView | null>(null);

    const onScrollEvent = (e: any) => {
        const scrollX = e.nativeEvent.contentOffset.x;
        const currentIndex = Math.round(scrollX / width);
        setActive(currentIndex);
    };

    return (
        <View>
            <ScrollView
                ref={scrollCarouselRef}
                horizontal
                pagingEnabled
                onScroll={onScrollEvent}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                    backgroundColor: COLORS.mainColor,
                    minWidth: width,
                }}
                bounces={false}>
                {photos.length <= 0 && (
                    <Pressable
                        onPress={() => {
                            if (!disabled) return;
                            setPhotoModalOpen(true);
                            setPhotoModalData(null);
                        }}>
                        <LinearGradient
                            colors={[COLORS.redColor, COLORS.greenColor]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={{
                                width: width,
                                justifyContent: 'center',
                                alignItems: 'center',
                                overflow: 'hidden',
                            }}>
                            <LottieView
                                source={require('@/assets/animations/uploadPhotoAnim.json')}
                                autoPlay
                                loop
                                style={styles.animation}
                            />
                        </LinearGradient>
                    </Pressable>
                )}
                {photos.map((image: any, index: number) => (
                    <Image
                        key={`sP-photos-${image.id}`}
                        style={{ width: width, height: height / 3, resizeMode: 'cover' }}
                        source={{ uri: image.photo }}
                    />
                ))}
            </ScrollView>
            <View style={{ position: 'absolute', bottom: 5, zIndex: 200, width: width }}>
                <SlideDots data={photos} activeSlideIndex={active} />
            </View>
            <Pressable
                onPress={goBackHandler}
                style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    width: 50,
                    aspectRatio: 1,
                    borderRadius: 25,
                    position: 'absolute',
                    left: 8,
                    bottom: 60,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}>
                <Ionicons name="arrow-back" color={COLORS.blueColor} size={20} />
            </Pressable>
            <Pressable
                onPress={() => {
                    setSettingsModalOpen(true);
                }}
                style={{
                    backgroundColor: 'rgba(255, 255, 255, 1)',
                    width: 50,
                    aspectRatio: 1,
                    borderRadius: 25,
                    position: 'absolute',
                    left: 70,
                    bottom: 60,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}>
                <Ionicons name="settings" color={COLORS.blueColor} size={20} />
            </Pressable>
            {disabled && (
                <>
                    <Pressable
                        onPress={() => {
                            if (!disabled) return;
                            setPhotoModalOpen(true);
                            setPhotoModalData(null);
                        }}
                        style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.9)',
                            width: 50,
                            aspectRatio: 1,
                            borderRadius: 25,
                            position: 'absolute',
                            right: 68,
                            top: Platform.OS === 'ios' ? insets.top + 70 : 80,
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}>
                        <Text style={{ color: COLORS.blueColor, fontSize: 22 }}>+</Text>
                    </Pressable>
                    <Pressable
                        onPress={() => {
                            if (!disabled) return;
                            setPhotoModalData(photos[active]);
                            setPhotoModalOpen(true);
                        }}
                        style={{
                            backgroundColor: COLORS.greenColor,
                            width: 50,
                            aspectRatio: 1,
                            borderRadius: 25,
                            position: 'absolute',
                            right: 8,
                            top: Platform.OS === 'ios' ? insets.top + 70 : 80,
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}>
                        <Ionicons name="pencil" size={22} color={COLORS.mainColor} />
                    </Pressable>
                </>
            )}
            <SocialLinks
                contacts={serviceProvider?.contacts || []}
                disabled={disabled}
                setContactModalOpen={setContactModalOpen}
                setContactModalData={setContactModalData}
                socialNavigationHandler={socialNavigationHandler}
            />
        </View>
    );
};

export default PhotoCarousel;

const styles = StyleSheet.create({
    animation: {
        width: 250,
        height: 250,
        marginBottom: 20,
        color: COLORS.blackColor,
    },
});