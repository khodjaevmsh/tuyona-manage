import {
  FlatList,
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useAppContext} from '@/providers/context/context';
import {useEffect, useState} from 'react';
import {BASE_URL} from '@/config';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {COLORS} from '@/theme/theme';
import {Rating} from '@kolking/react-native-rating';
import {SVGs} from "@shared/SVGs.tsx";
import ConfirmModal from "@/components/modal/ConfirmModal.tsx";
import { useTranslation } from 'react-i18next';

const FeedbackScreen = () => {
  const {providerId, accessToken} = useAppContext();
  const [feedbacks, setFeedbacks] = useState([]);
  const [deleteModal, setDeleteModal] = useState(false)
  const [deleteFeedbackId, setDeleteFeedbackId] = useState()
  const {t} = useTranslation();

  const formatDate = (day: any) => {
    const date = new Date(day);

    return date.toLocaleString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const deleteFeedback = async (feedbackId: number | string | null | undefined) => {
    if (!accessToken) {
      return;
    }
    const response = await fetch(
      BASE_URL + `/user-reviews/${feedbackId}/`,
      {
        method: 'DELETE',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + accessToken,
        },
      },
    );
    if (response.status !== 204) {
      Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('throwNewError'),
      });
      return;
    }
    setFeedbacks(feedbacks.filter(item => item.id !== feedbackId))
    Toast.show({
      type: 'success',
      text1: t('Successfully'),
      text2: t('dataSavedSuccessfully'),
    });
    return;
  };

  useEffect(() => {
    (async () => {
      const result = await fetch(
        BASE_URL + `/user-reviews/?service_provider=${providerId}`,
        {
          method: 'GET',
          headers: {
            ContentType: 'application/json',
            Accept: 'application/json',
            Authorization: 'Bearer ' + accessToken,
          },
        },
      );

      if (result.status !== 200) {
        Toast.show({
          type: 'error',
          text1: t('error'),
          text2: t('throwNewError'),
        });
        return;
      }

      const res = await result.json();
      setFeedbacks(res);
    })();
  }, []);

  return (
    <SafeAreaView style={{flex: 1}}>
      <Text style={{color: COLORS.redColor, fontSize: 24, marginLeft: 8}}>
        {t('userComments')}
      </Text>
      <FlatList
        style={{padding: 8}}
        data={feedbacks}
        renderItem={({item}) => {
          return (
            <View
              style={{
                backgroundColor: COLORS.mainColor,
                marginBottom: 30,
                borderRadius: 20,
                padding: 10,
              }}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Image
                  source={{uri: item.created_user.avatar}}
                  style={{
                    width: 30,
                    aspectRatio: 1,
                    borderRadius: 20,
                    marginRight: 10,
                  }}
                />
                <View style={{flexDirection: 'row'}}>
                  <Text
                    style={{
                      color: COLORS.blueColor,
                      fontSize: 16,
                      lineHeight: 16,
                    }}>
                    {item?.created_user.first_name}{' '}
                  </Text>
                  <Text
                    style={{
                      color: COLORS.blueColor,
                      fontSize: 16,
                      lineHeight: 16,
                    }}>
                    {item?.created_user.last_name}
                  </Text>
                </View>
                <View style={{marginLeft: 'auto'}}>
                  <Rating
                    size={16}
                    rating={item.rating}
                    stars-outline
                    fillColor={COLORS.blueColor}
                    style={{
                      alignSelf: 'baseline',
                    }}
                    baseColor={COLORS.lightGray}
                    disabled
                  />
                </View>
              </View>

              <Text
                style={{color: COLORS.blackColor, fontSize: 14, marginTop: 10}}>
                {item?.comment}
              </Text>
              <View style={{marginLeft: 'auto', marginVertical: 20}}>
                <Text style={{color: COLORS.redColor}}>
                  {formatDate(item.created_at)}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => {
                  setDeleteModal(true)
                  setDeleteFeedbackId(item.id)
                }}
                style={{
                  backgroundColor: COLORS.redColor,
                  alignSelf: 'baseline',
                  flexDirection: 'row',
                  paddingHorizontal: 10,
                  paddingVertical: 7,
                  gap: 10,
                  borderRadius: 20,
                  borderBottomRightRadius: 0,
                  alignItems: 'center',
                  position: 'absolute',
                  bottom: -16,
                  left: 20,
                  zIndex: 200,
                }}>
                <SVGs.GarbageIcon/>
                <Text style={{color: COLORS.mainColor, fontSize: 14}}>
                  {t('delete')}
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
        ListEmptyComponent={
          <>
            <Text>{t('emptyFeedbacks')}</Text>
          </>
        }
      />
      <ConfirmModal
        visible={deleteModal}
        text={t('deleteComfirm')}
        onConfirm={() => {
          deleteFeedback(deleteFeedbackId)
          setDeleteModal(false)
        }}
        onCancel={() => {
          setDeleteModal(false)
        }}
      />
    </SafeAreaView>
  );
};

export default FeedbackScreen;
