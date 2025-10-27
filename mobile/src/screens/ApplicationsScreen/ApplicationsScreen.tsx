import {
  FlatList,
  SafeAreaView,
  Text,
  KeyboardAvoidingView,
} from 'react-native';
import {useAppContext} from '@/providers/context/context';
import React, {useCallback, useEffect, useState} from 'react';
import {COLORS} from '@/theme/theme';
import ConfirmModal from '@/components/modal/ConfirmModal.tsx';
import {
  useGetApplicationsQuery,
} from '@/services/slices/servicePorvider.ts';
import ApplicationAcceptModal from './components/ApplicationAcceptModal.tsx';
import useProviderInfo from '@/common/hooks/useProviderInfo.tsx';
import {useFocusEffect, useRoute} from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import {deleteFeedback} from "@/screens/ApplicationsScreen/logic/deleteFeedback.ts";
import {ApplicationCard} from "@/screens/ApplicationsScreen/components/ApplicationCard.component.tsx";

const ApplicationsScreen = () => {
  const {providerId, accessToken} = useAppContext();
  const {t} = useTranslation();
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteFeedbackId, setDeleteFeedbackId] = useState();

  const {
    data: applications,
    isLoading,
    refetch,
  } = useGetApplicationsQuery({
    token: accessToken,
    partnerId: providerId,
  });

  const [acceptApplicationModal, setAcceptApplicationModal] = useState(false);
  const [acceptApplicationData, setAcceptApplicationData] = useState();
  const route = useRoute();

  const {loading, serviceProvider} = useProviderInfo(providerId);
  useFocusEffect(
    useCallback(() => {
      refetch();
      // Код, который выполняется при каждом фокусе на экран
    }, []),
  );
  useEffect(() => {
    if (isLoading || loading) return;

    if (route.params?.id) {
      setAcceptApplicationData(
        applications?.find(application => {
          if (application?.id.toString() === route.params?.id.toString()) {
            return application;
          }
        }),
      );
      setAcceptApplicationModal(true);
    }
  }, [isLoading, loading]);

  if (loading) {
    return '';
  }

  return (
    <SafeAreaView style={{flex: 1}}>
      <KeyboardAvoidingView behavior="position">
        <Text style={{color: COLORS.redColor, fontSize: 24, marginLeft: 8}}>
          {t('applications')}
        </Text>
        <FlatList
          style={{padding: 8}}
          data={applications}
          contentContainerStyle={{paddingBottom: 140}}
          renderItem={({item}) => <ApplicationCard item={item} setAcceptApplicationModal={setAcceptApplicationModal} setAcceptApplicationData={setAcceptApplicationData} />}
          ListEmptyComponent={
            <>
              <Text>{t('emptyApplication')}</Text>
            </>
          }
        />
        {deleteModal && (
          <ConfirmModal
            visible={deleteModal}
            text={t('deleteComfirm')}
            onConfirm={() => {
              deleteFeedback(deleteFeedbackId);
              setDeleteModal(false);
            }}
            onCancel={() => {
              setDeleteModal(false);
            }}
          />
        )}
          <ApplicationAcceptModal
            setModalVisible={setAcceptApplicationModal}
            isModalVisible={acceptApplicationModal}
            application={acceptApplicationData}
            providerId={providerId}
            services={serviceProvider?.services_by_category}
          />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ApplicationsScreen;