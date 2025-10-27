import Toast from 'react-native-toast-message';
import {useAppContext} from '@/providers/context/context';
import {addToWishList} from '@/providers/redux/actions/wishListAction';
import {useAppDispatch, useAppSelector} from '@/providers/redux/type';
import {useState} from 'react';

import {setCategoryListItems} from '@/providers/redux/slices/categoryLIstSlice';
import { t } from 'i18next';

const useCard = () => {
  const dispatch = useAppDispatch();
  const {categoryListItems} = useAppSelector(state => state.categoryListItems);
  const {accessToken, language} = useAppContext();
  const [loading, setLoading] = useState(false);

  const addToWishListItems = async (id: string) => {
    if (loading) {
      return;
    }

    const toggleFavorite = categoryListItems.map((item: any) => {
      if (Number(item.id) === Number(id)) {
        return {
          ...item,
          in_wishlist: !item.in_wishlist,
        };
      }
      return item;
    });

    dispatch(setCategoryListItems(toggleFavorite));
    try {
      setLoading(true);
      if (!accessToken) {
        Toast.show({
          type: 'info',
          text1: t('registrate'),
        });
        setLoading(false);
        return;
      }

      const response = await dispatch(
        addToWishList({data: id, token: accessToken}),
      );

      if (!response) {
        throw new Error(t('throwNewError'));
      }
    } catch (error) {
      console.log(error, 'add to wishlist');
    } finally {
      setLoading(false);
    }
  };

  return {addToWishListItems};
};

export default useCard;
