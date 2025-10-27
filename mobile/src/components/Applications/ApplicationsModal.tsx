import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
} from 'react-native';
import {useAppContext} from '@/providers/context/context.tsx';
import {COLORS} from '@/theme/theme.ts';
import {useGetApplicationQuery} from '@/providers/redux/slices/applicationSlice.ts';
import { useTranslation } from 'react-i18next';

const ApplicationModal = ({application, isModalVisible, setModalVisible}) => {
  const {accessToken, language} = useAppContext();
  const {t} = useTranslation();
  const {data: applicationData} = useGetApplicationQuery({
    token: accessToken,
    language,
    id: 20,
  });
  const closeModal = () => {
    setModalVisible(false);
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isModalVisible}
      onRequestClose={closeModal}>
      <Pressable
        style={styles.modalBackground}
        onPress={closeModal} // Закрытие модального окна
      >
        <ScrollView
          contentContainerStyle={{
            gap: 10,
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 50,
            paddingHorizontal: 30,
          }}>
          <>
            {applicationData ? (
              <Pressable
                onPress={application => {
                  application.stopPropagation();
                }}
                style={styles.modalHeaderContainer}>
                <View style={styles.header}>
                  <Text style={styles.headerText}>
                    {t('reservationRequest')} {' '}
                    {new Date(applicationData.date)
                      .toLocaleString('ru')
                      .slice(0, 10)}
                  </Text>
                </View>

                {/* Услуга */}
                <View style={styles.serviceContainer}>
                  <View
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                    }}>
                    <Image
                      source={{uri: applicationData?.service?.main_photo}}
                      style={{
                        width: '100%',
                        aspectRatio: 1.4,
                      }}
                    />
                  </View>
                  <View style={styles.serviceDetails}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text
                        style={{
                          fontSize: 18,
                          textAlign: 'center',
                          flex: 1,
                        }}>
                        {applicationData?.service_provider?.name}
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={[styles.serviceContainer]}>
                  <View style={styles.serviceDetails}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text
                        style={{fontSize: 18, textAlign: 'center', flex: 1}}>
                        {t('applicationDetail')}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        borderBottomWidth: 1,
                        borderStyle: 'dashed',
                        borderColor: COLORS.greenColor,
                      }}>
                      <Text>{t('service')}:</Text>
                      <Text>{applicationData?.service?.title}</Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        borderBottomWidth: 1,
                        borderStyle: 'dashed',
                        borderColor: COLORS.greenColor,
                      }}>
                      <Text>{t('start')}:</Text>
                      <Text>{applicationData?.start_time}</Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        borderBottomWidth: 1,
                        borderStyle: 'dashed',
                        borderColor: COLORS.greenColor,
                      }}>
                      <Text>{t('end')}:</Text>
                      <Text>{applicationData?.end_time}</Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        borderBottomWidth: 1,
                        borderStyle: 'dashed',
                        borderColor: COLORS.greenColor,
                      }}>
                      <Text>{t('location')}:</Text>
                      <Text>{applicationData?.location}</Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        borderBottomWidth: 1,
                        borderStyle: 'dashed',
                        borderColor: COLORS.greenColor,
                      }}>
                      <Text>{t('comment')}:</Text>
                      <Text>{applicationData?.description || '-'}</Text>
                    </View>
                  </View>
                </View>
              </Pressable>
            ) : (
              ''
            )}
          </>
        </ScrollView>
      </Pressable>
    </Modal>
  );
};

export default ApplicationModal;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  modalContainer: {
    width: '100%',
    minHeight: 330,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
  },
  modalHeaderContainer: {
    width: '100%',
    minHeight: 150,
    backgroundColor: 'white',
    borderRadius: 16,
  },
  header: {
    height: 64,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00AF9E',
    borderTopEndRadius: 16,
    borderTopStartRadius: 16,
  },
  headerText: {
    fontSize: 20,
    textAlign: 'center',
    color: '#fff',
  },
  serviceContainer: {
    flexDirection: 'column',
    marginBottom: 20,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 10,
  },
  serviceDetails: {
    flex: 1,
    paddingBottom: 10,
    paddingHorizontal: 20,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  servicePrice: {
    fontSize: 16,
    color: '#FF0000',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  inputGroup: {
    flex: 1,
    marginRight: 10,
  },
  label: {
    fontSize: 14,
    marginBottom: 5,
    color: COLORS.greenColor,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.greenColor,
    borderRadius: 12,
    padding: 10,
    fontSize: 14,
    backgroundColor: '#FFF',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  commentSection: {
    marginTop: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#00AF9E',
    flex: 1,
    display: 'flex',
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  wrapper: {
    paddingHorizontal: 8,
    marginBottom: 10,
  },
});
