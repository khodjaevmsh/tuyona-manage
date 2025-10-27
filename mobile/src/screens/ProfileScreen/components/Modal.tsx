import {StyleSheet, Text, View} from 'react-native';
import {COLORS} from '@/theme/theme';
import Button from '@/components/Button/Button';
import {Dispatch, FC, SetStateAction} from 'react';
import {TouchableWithoutFeedback} from 'react-native';
import {TouchableOpacity} from 'react-native';
import {useTranslation} from "react-i18next";

interface Props {
  deleteAcc: () => void;
  cancel: Dispatch<SetStateAction<boolean>>;
}

const dissmis = () => {};

const Modal: FC<Props> = ({deleteAcc, cancel}) => {
  const {t} = useTranslation()
  return (
    <TouchableOpacity style={styles.modal} onPress={() => cancel(false)}>
      <View style={styles.wrapper}>
        <Text style={styles.modatText}>
          {t('areUSureWantDeleteAcc')}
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
              {t('calcel')}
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

export default Modal;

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
