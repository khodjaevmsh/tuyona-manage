import {BottomSheetModalMethods} from '@gorhom/bottom-sheet/lib/typescript/types';
import {useCallback, useEffect, useState} from 'react';

import {useAppContext} from '@/providers/context/context';
import {BASE_URL} from '@/config';
import {useAppDispatch} from '@/providers/redux/type';
import {setFilterModalSlice} from '@/providers/redux/slices/filterModalSlice';
import {getCategoriesCharacters} from "@/store/apis/categories/GET";

export const useMainCardList = (filterId: string) => {
  const [isModalOpened, setIsModalOpened] = useState(false);
  const {language} = useAppContext();
  const dispatch = useAppDispatch();

  //open Bottom Sheet
  const handlePresentModalPress = useCallback(
    (bottomRef: React.RefObject<BottomSheetModalMethods>) => {
      bottomRef.current?.present();
      setIsModalOpened(true);
    },
    [],
  );
  //Close Bottom Sheet
  const handleCloseModal = useCallback(
    (bottomRef: React.RefObject<BottomSheetModalMethods>) => {
      bottomRef.current?.close();
      setIsModalOpened(false);
    },
    [],
  );
  //get event on presenting bottom sheet
  const handleBottomSheetEvents = (index: number) => {
    if (index === -1) {
      setIsModalOpened(false);
    }
    return;
  };

  useEffect(() => {
    (async () => {
      const response = await getCategoriesCharacters({filterId, language})
      if (!response) {
        return;
      }
      dispatch(setFilterModalSlice(response));
    })();
  }, []);

  return {
    handlePresentModalPress,
    handleCloseModal,
    isModalOpened,
    handleBottomSheetEvents,
  };
};
