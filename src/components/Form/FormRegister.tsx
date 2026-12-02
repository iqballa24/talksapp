import React from 'react';
import { useForm } from 'react-hook-form';
import { Buttons, Input } from '@/components/UI';

import { registerTypes, FormValues } from '@/lib/types';
import { t } from '@/lib/i18n';

const FormRegister: React.FC<{
  submitHandler: (data: registerTypes) => void;
}> = ({ submitHandler }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    getValues,
  } = useForm<FormValues>({
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  return (
    <form className="flex flex-col space-y-7">
      <Input
        type="text"
        label={t('Username', 'Nama pengguna')}
        placeholder={t('Your username', 'Nama pengguna Anda')}
        form={{
          control,
          name: 'username',
          rules: {
            required: t('Username is required', 'Nama pengguna wajib diisi'),
          },
        }}
      />
      <Input
        type="email"
        label="Email"
        placeholder={t('Your email address', 'Alamat email Anda')}
        form={{
          control,
          name: 'email',
          rules: {
            required: t('Email is required', 'Email wajib diisi'),
            pattern: {
              value: /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/i,
              message: t('Enter a valid email address', 'Masukkan alamat email yang valid'),
            },
          },
        }}
      />
      <Input
        type="password"
        label={t('Password', 'Kata sandi')}
        placeholder={t('Your password', 'Kata sandi Anda')}
        form={{
          control,
          name: 'password',
          rules: {
            required: t('Password is required', 'Kata sandi wajib diisi'),
            pattern: {
              value: /^(?=.*[A-Z])(?=.*\d)[\w@$!%*?&]{6,}$/g,
              message:
                'Password must be 5 or more character and contain at least one letter and one number',
            },
          },
        }}
      />
      <div className="flex flex-col space-y-3">
        <label className="font-light" htmlFor="confirmPassword">
          {t('Confirm password', 'Konfirmasi kata sandi')}
        </label>
        <input
          id="confirmPassword"
          type="password"
          placeholder={t('Re-enter your password', 'Masukkan ulang kata sandi Anda')}
          className="bg-transparent border py-3 px-4 rounded-md placeholder:text-gray-400 placeholder:text-sm placeholder:font-light"
          {...register('confirmPassword', {
            validate: (value) =>
              value === getValues('password') || t('Passwords do not match', 'Kata sandi tidak cocok'),
          })}
          autoComplete="on"
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-xs">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>
      <Buttons
        type="submit"
        title="register"
        isPrimary
        onClick={handleSubmit(submitHandler)}
      >
        {isSubmitting ? t('Loading...', 'Memuat...') : t('Register', 'Daftar')}
      </Buttons>
    </form>
  );
};

export default React.memo(FormRegister);
