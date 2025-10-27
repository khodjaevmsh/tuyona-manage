import {COLORS} from "@/theme/theme.ts";
import {Platform, View} from "react-native";
import {Switch} from "react-native-switch";
import React from "react";

export const LanguageSwitcherButton = ({
                                        insets,
                                        langBoolean,
                                        setLangBoolean
                                       }: any) => {
    return (
        <View
            style={{
                position: 'absolute',
                backgroundColor: COLORS.mainColor,
                top: Platform.OS === 'ios' ? insets.top + 20 : 30,
                right: 18,
                borderRadius: 20,
                zIndex: 10,
                flexDirection: 'row',
                alignItems: 'center',
            }}>
            <Switch
                value={langBoolean}
                onValueChange={val => setLangBoolean(val)}
                // disabled={false}
                activeText={'RU'}
                inActiveText={'UZ'}
                activeTextStyle={{
                    color: COLORS.mainColor,
                }}
                inactiveTextStyle={{
                    color: COLORS.redColor,
                }}
                circleSize={35}
                barHeight={20}
                containerStyle={{
                    borderWidth: 1,
                    borderColor: COLORS.redColor,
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
                switchBorderRadius={30}
            />
        </View>
    )
}