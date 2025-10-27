import React, { FC, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useAppSelector } from '@/providers/redux/type';
import { EditNavigationProp } from '@/navigation/types';
import Layout from '@/components/Layout/Layout';
import useUserProfileScreen from '@/common/hooks/useUserProfileScreen';
import { useTranslation } from 'react-i18next';
import Modal from './components/Modal';
import { ConfirmModal } from '@/components/Modals/ConfirmModal.component';
import { Portal } from '@/providers/context/portal';
import { getProfileConfig } from './logic/getProfileConfig';
import ProfileHeader from './components/ProfileHeader';
import ProfileSettingsList from './components/ProfileSettingsList';
import ProfileFooter from './components/ProfileFooter';

const UserProfileScreen: FC = () => {
  const navigation = useNavigation<EditNavigationProp>();
  const { user } = useAppSelector(state => state.user);
  const { base64Url, pickImage, logout, deleteUser } = useUserProfileScreen();
  const { t } = useTranslation();

  const [modal, setModal] = useState(false);
  const [confirmModal, setConfirmModal] = useState(false);

  const logoutHandler = () => {
    setConfirmModal(true);
  };

  const askPermissionToDelete = () => {
    setModal(true);
  };

  const { profileSettings, profileFooter } = getProfileConfig({
    navigation,
    t,
    logoutHandler,
    askPermissionToDelete,
  });

  return (
      <Layout>
        <Portal name={'confirmModals'}>
          {modal && <Modal cancel={setModal} deleteAcc={deleteUser} />}
          {confirmModal && <ConfirmModal deleteAcc={logout} text={t('delAcc')} cancel={setConfirmModal} />}
        </Portal>
        <ProfileHeader user={user} base64Url={base64Url} pickImage={pickImage} />
        <ProfileSettingsList profileSettings={profileSettings} />
        <ProfileFooter profileFooter={profileFooter} />
      </Layout>
  );
};

export default UserProfileScreen;