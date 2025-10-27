import {useState} from 'react';
import {useAppContext} from '@/providers/context/context';
import {getMethodApi} from '@/store/apis/getMethodApi.ts';

const useServiceProvider = async () => {
  const [isLoading, setLoading] = useState(false);
  const {language} = useAppContext();

  const serviceProvider = await getMethodApi('/services/', language);
  return;
};

export default useServiceProvider;
