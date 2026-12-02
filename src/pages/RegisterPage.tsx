import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerTypes } from '@/lib/types';
import { useAppDispatch } from '@/lib/hooks/useRedux';
import { asyncRegisterUser } from '@/store/auth/action';
import { toast } from 'react-hot-toast';

import FormRegister from '@/components/Form/FormRegister';
import { BoxMessage } from '@/components/UI';
import { t } from '@/lib/i18n';

const RegisterPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const submitHandler = async (data: registerTypes) => {
    const { email, password, username } = data;

    try {
      const { error } = await dispatch(
        asyncRegisterUser({ email, password, username })
      );

      if (error) return;

      toast.custom((toastItem) => (
        <BoxMessage
          title={t('Account created successfully', 'Akun berhasil dibuat')}
          text={t('To complete registration, check your email. We\'ve just sent you a verification link.', 'Untuk menyelesaikan pendaftaran, periksa email Anda. Kami baru saja mengirim tautan verifikasi.')}
          visible={toastItem.visible}
          close={() => toast.dismiss()}
        />
      ));

      setTimeout(() => {
        navigate('/');
      }, 8000);
    } catch (err) {
      console.log(err);
      toast.error(t('Something went wrong', 'Terjadi kesalahan'));
    }
  };

  return (
    <div className="flex flex-col gap-8 bg-white dark:bg-dark dark:text-white w-full h-full lg:max-h-[600px] py-[64px] px-[60px] overflow-y-scroll">
      <h2 className="font-light text-2xl" tabIndex={0}>
        {t('Register to use TalksApp on your computer:', 'Daftar untuk menggunakan TalksApp di komputer Anda:')}
      </h2>
      <FormRegister submitHandler={submitHandler} />
      <div className="space-y-5 text-center">
        <hr />
        <p className="text-gray-400 dark:text-white font-light text-sm">
          {t('Already have an account?', 'Sudah punya akun?')}{' '}
          <Link to="/login" className="text-blue-400 hover:underline">
            {t('Log in now.', 'Masuk sekarang.')}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
