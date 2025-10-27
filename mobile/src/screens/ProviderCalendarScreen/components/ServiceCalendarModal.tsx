import React, {memo, useRef, useState} from 'react';
import {
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  View,
  Dimensions,
  Text, LayoutChangeEvent, Animated,
} from 'react-native';
import {useAppContext} from '@/providers/context/context';
import {useGetEventIdQuery} from '@/services/slices/servicePorvider.ts';
import ProviderCalendarForm from './ServiceCalendarForm.tsx';
import Modal from "react-native-modal";
import {X} from "react-native-feather";
import {COLORS} from "@/theme/theme.ts";

const {height} = Dimensions.get('window')

const ProviderCalendarModal = ({
  providerId,
  services,
  initDate,
  event,
  isModalVisible,
  setModalVisible,
}) => {
  const {accessToken} = useAppContext();
  const [clientPhone, setClientPhone] = useState('');
  const [clientSearchEnd, setClientSearchEnd] = useState(false);
  const {data: eventData, isLoading: eventDataLoading} = useGetEventIdQuery(
      {id: event?.id, token: accessToken, partnerId: providerId}, {skip: !event},
  );
  const heightAnim = useRef(new Animated.Value(0)).current;

  const closeModal = () => {
    setClientSearchEnd(false);
    setClientPhone('');
    setModalVisible(false);
  };

  const onContentLayout = (e: LayoutChangeEvent) => {
    const newHeight = e.nativeEvent.layout.height;

    Animated.timing(heightAnim, {
      toValue: newHeight,
      duration: 200,
      useNativeDriver: false,
    }).start();

};

  if (eventDataLoading) {
    return '';
  }

  return (
      <View>
        <Modal
            isVisible={isModalVisible}
            onBackdropPress={() => setModalVisible(false)}
            onSwipeComplete={() => setModalVisible(false)}
            swipeDirection='down' style={styles.modal}>
          <Animated.View style={[styles.modalContent, { height: heightAnim }]}>
            <View style={styles.inner} onLayout={onContentLayout}>
            <KeyboardAvoidingView>
              <ProviderCalendarForm
                providerId={providerId}
                services={services}
                initDate={initDate}
                eventData={eventData}
                clientPhone={clientPhone}
                setClientPhone={setClientPhone}
                clientSearchEnd={clientSearchEnd}
                setClientSearchEnd={setClientSearchEnd}
                closeModal={closeModal}
              />
            </KeyboardAvoidingView>
            </View>
          </Animated.View>
        </Modal>
      </View>

  );
};

export default memo(ProviderCalendarModal);

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    margin: 0,
    justifyContent: 'flex-end'
  },
  modalContent: {
    // minHeight: height * 0.3,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20
  },
  inner: {
    padding: 20,
    position: 'absolute', // скрываем от layout-а модалки
    top: 0,
    left: 0,
    right: 0,
  },
});
