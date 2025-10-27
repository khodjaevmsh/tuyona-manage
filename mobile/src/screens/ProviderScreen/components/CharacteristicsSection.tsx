import React, { FC } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import Charactiristick from '@/components/Charactiristick/Characteristic';
import { SVGs } from '@shared/SVGs';
import { COLORS } from '@/theme/theme';
import {useTranslation} from "react-i18next";

interface CharacteristicsSectionProps {
    serviceProvider: any;
    disabled: boolean;
    setCharacteristicModalOpen: (open: boolean) => void;
    setCharacteristicModalData: (data: any) => void;
}

const CharacteristicsSection: FC<CharacteristicsSectionProps> = ({
                                                                     serviceProvider,
                                                                     disabled,
                                                                     setCharacteristicModalOpen,
                                                                     setCharacteristicModalData,
                                                                 }) => {
    const { t } = useTranslation();

    return (
        <>
            {serviceProvider?.categories.map((category: any) => (
                <View key={`characteristic_category_${category.id}`} style={styles.characteristic}>
                    <Text style={{ marginBottom: 10, fontSize: 16 }}>{category.title}</Text>
                    {serviceProvider?.characteristics
                        ?.filter((item: any) => item.category_ids.indexOf(category.id) > -1)
                        .map((c: any, index: number) => (
                            <View style={{ paddingEnd: 5 }} key={`characteristick-${c.id}`}>
                                <Charactiristick
                                    serviceProvider={c}
                                    index={index}
                                    length={10}
                                    isShortInfo
                                    disabled={disabled}
                                    onPress={() => {
                                        if (disabled) {
                                            setCharacteristicModalData(c);
                                            setCharacteristicModalOpen(true);
                                        }
                                    }}
                                />
                                {disabled && (
                                    <Pressable
                                        onPress={() => {
                                            setCharacteristicModalData(c);
                                            setCharacteristicModalOpen(true);
                                        }}
                                        style={{
                                            position: 'absolute',
                                            right: 1,
                                            aspectRatio: 1,
                                            width: 20,
                                            backgroundColor: COLORS.redColor,
                                            padding: 4,
                                            borderRadius: 20,
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                        }}>
                                        <SVGs.PenIcon width={10} height={10} />
                                    </Pressable>
                                )}
                            </View>
                        ))
                        .slice(0, 6)}
                </View>
            ))}
        </>
    );
};

export default CharacteristicsSection;

const styles = StyleSheet.create({
    characteristic: {
        marginVertical: 8,
        paddingHorizontal: 8,
    },
});
