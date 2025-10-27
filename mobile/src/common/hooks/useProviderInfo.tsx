import {useEffect, useState} from 'react';
import {Providers, Service} from '@/types/types';
import {getMethodApi} from '@/store/apis/getMethodApi.ts';
import {useAppContext} from '@/providers/context/context';
import {BASE_URL} from '@/config';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {useTranslation} from "react-i18next";
import {editProviderHandler} from "@/store/apis/provider/PUT";

const useProviderInfo = (id: string | null) => {
  const {t} = useTranslation();
  const [loading, setLoading] = useState(false);
  const [serviceProvider, setServiceProvider] = useState<Providers | null>(
    null,
  );
  const [services, setServices] = useState<Service[] | null>(null);
  const {language, accessToken, providerId} = useAppContext();

  const editProvider = async (name: string, description: string) => {
    if (!accessToken) {
      return;
    }

    const response = await editProviderHandler({providerId, accessToken, body: {name, description}})

    if (response!.status !== 200) {
      Toast.show({
        type: 'error',
        text1: t('error'),
        text2: t('throwNewError'),
      });
      return;
    }

    Toast.show({
      type: 'success',
      text1: t('Successfully'),
      text2: t('dataSavedSuccessfully'),
    });
    return;
  };

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const resultInfo = await getMethodApi(
          `/service-providers/${id}/`,
          language,
          accessToken,
        );
        const resultServices = await getMethodApi(
          '/service-providers/' + id + '/services/',
          language,
          accessToken,
        );

        setServiceProvider(resultInfo);
        if (resultServices?.length < 4) {
          const missingElements = 4 - resultServices?.length;
          const filledArray = [...Array(missingElements)];
          setServices([...resultServices, ...filledArray]);
          return;
        }
        setServices(resultServices);
      } catch (error) {
        console.log(error, 'useProviderInfo');
      } finally {
        setLoading(false);
      }
    })();
  }, [accessToken, id, language]);

  return {loading, serviceProvider, services, editProvider};
};

export default useProviderInfo;
