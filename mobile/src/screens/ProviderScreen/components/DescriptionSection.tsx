import React, { FC } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import MainTitle from '@/components/MainTitle/MainTitle';
import { SVGs } from '@shared/SVGs';
import { COLORS } from '@/theme/theme';
import {useTranslation} from "react-i18next";

interface DescriptionSectionProps {
    serviceProvider: any;
    disabled: boolean;
    setDescriptionModalOpen: (open: boolean) => void;
}

const DescriptionSection: FC<DescriptionSectionProps> = ({
                                                             serviceProvider,
                                                             disabled,
                                                             setDescriptionModalOpen,
                                                         }) => {
    const { t } = useTranslation();

    return (
        <View>
            <View style={{ flexDirection: 'row', flex: 1 }}>
                <MainTitle title={`${t('descriptionProvider')}`} />
                {disabled && (
                    <Pressable
                        onPress={() => setDescriptionModalOpen(true)}
                        style={{
                            aspectRatio: 1,
                            backgroundColor: COLORS.redColor,
                            padding: 4,
                            borderRadius: 20,
                            marginRight: 10,
                        }}>
                        <SVGs.PenIcon />
                    </Pressable>
                )}
            </View>
            <Pressable
                onPress={() => {
                    if (disabled) setDescriptionModalOpen(true);
                }}
                style={{ paddingHorizontal: 8, flex: 1 }}>
                <Text>{serviceProvider?.description}</Text>
                {disabled && (
                    <Pressable
                        onPress={() => setDescriptionModalOpen(true)}
                        style={{
                            aspectRatio: 1,
                            width: 30,
                            justifyContent: 'center',
                            alignItems: 'center',
                            position: 'absolute',
                            right: 1,
                            top: -30,
                            backgroundColor: COLORS.redColor,
                            padding: 4,
                            borderRadius: 20,
                            marginRight: 10,
                        }}>
                        <SVGs.PenIcon />
                    </Pressable>
                )}
            </Pressable>
        </View>
    );
};

export default DescriptionSection;

const styles = StyleSheet.create({});