import {StyleSheet, Text, View} from 'react-native';
import {COLORS} from '@/theme/theme.ts';
import Button from '../Button/Button.tsx';
import {Dispatch, FC, SetStateAction} from 'react';
import {TouchableWithoutFeedback} from 'react-native';
import {TouchableOpacity} from 'react-native';
import {t} from "i18next";

interface Props {
    deleteAcc: () => void;
    text: string;
    cancel: Dispatch<SetStateAction<boolean>>;
}

const dissmis = () => {};

export const ConfirmModal: FC<Props> = ({deleteAcc, cancel, text}) => {
    return (
        <TouchableOpacity style={styles.modal} onPress={() => cancel(false)}>
            <View style={styles.wrapper}>
                <Text style={styles.modatText}>
                    {text}
                </Text>
                <View style={styles.btnContainer}>
                    <Button
                        onPress={() => cancel(false)}
                        style={{
                            width: 160,
                            borderColor: undefined,
                            borderWidth: 0,
                            backgroundColor: COLORS.blueColor,
                        }}
                        textStyle={{color: COLORS.mainColor}}>
                        {t('cancel')}
                    </Button>
                    <Button
                        onPress={deleteAcc}
                        style={{
                            width: 160,
                            borderColor: undefined,
                            borderWidth: 0,
                            backgroundColor: COLORS.redColor,
                        }}
                        textStyle={{color: COLORS.mainColor}}>
                        {t('yes')}
                    </Button>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    modal: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0, 0.2)',
        zIndex: 2000,
        justifyContent: 'center',
        alignItems: 'center',
    },
    wrapper: {
        paddingHorizontal: 30,
        paddingVertical: 30,
        backgroundColor: COLORS.mainColor,
        borderRadius: 10,
    },
    modatText: {
        fontSize: 16,
        color: COLORS.blackColor,
    },
    btnContainer: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 18,
        justifyContent: 'center',
    },
});
