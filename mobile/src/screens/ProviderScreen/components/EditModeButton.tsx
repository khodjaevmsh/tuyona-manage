import {Platform, Text, View} from "react-native";
import {COLORS} from "@/theme/theme.ts";
import {Switch} from "react-native-switch";
import React from "react";
import {useTranslation} from "react-i18next";


export const EditModeButton = ({
                                insets,
                                disabled,
                                setDisabled
                               }: any) => {
    const {t} = useTranslation();

    return (
        <>
            <View
                style={{
                    position: 'absolute',
                    backgroundColor: COLORS.mainColor,
                    top: Platform.OS === 'ios' ? insets.top + 10 : 20,
                    left: 8,
                    paddingVertical: 8,
                    paddingHorizontal: 12,
                    borderRadius: 20,
                    zIndex: 10,
                    flexDirection: 'row',
                    alignItems: 'center',
                }}>
                <Text>{t('editMode')}</Text>
                <Switch
                    value={disabled}
                    onValueChange={val => setDisabled(val)}
                    // disabled={false}

                    circleSize={20}
                    barHeight={22}
                    containerStyle={{
                        borderWidth: 1,
                        borderColor: COLORS.redColor,
                        marginLeft: 10,
                    }}
                    circleBorderActiveColor={COLORS.mainColor}
                    circleBorderInactiveColor={COLORS.redColor}
                    backgroundActive={COLORS.redColor}
                    backgroundInactive={COLORS.mainColor}
                    circleActiveColor={COLORS.redColor}
                    circleInActiveColor={COLORS.mainColor}
                    changeValueImmediately={true}
                    innerCircleStyle={{
                        alignItems: 'center',
                    }}
                    outerCircleStyle={{}}
                    renderActiveText={false}
                    renderInActiveText={false}
                    switchBorderRadius={30}
                />
            </View>
        </>
    )
}