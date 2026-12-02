import React, { Fragment, useEffect, useState } from 'react';
import { useAppSelector, useAppDispatch } from '@/lib/hooks/useRedux';
import { Dialog, Transition } from '@headlessui/react';
import { Buttons } from '@/components/UI';
import { uiActions } from '@/store/ui';
import { ModalProps } from '@/lib/types/PropTypes';

const ModalSettingTheme: React.FC<ModalProps> = ({
  onClose,
  isShow,
}) => {
  const theme = ['Dark', 'Light'];
  const dispatch = useAppDispatch();
  const { isDarkMode, language } = useAppSelector((state) => state.ui);
  const current = isDarkMode ? 'Dark' : 'Light';
  const [selected, setSelected] = useState(current);

  // Start from the saved theme every time the modal opens.
  useEffect(() => {
    if (isShow) setSelected(current);
  }, [isShow]);

  const changeThemeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelected(e.target.value);
  };

  const applyHandler = () => {
    if (selected !== current) {
      dispatch(uiActions.toggleTheme(selected === 'Dark'));
    }
    onClose();
  };

  return (
    <Transition appear show={isShow} as={Fragment}>
      <Dialog as="div" className="relative z-20" onClose={onClose}>
        <Transition.Child
          as={Fragment}
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
            >
              <Dialog.Panel className="w-full max-w-sm transform overflow-hidden rounded bg-white dark:bg-dark p-6 text-left align-middle shadow-xl transition-all">
                <Dialog.Title
                  as="h3"
                  className="text-lg font-medium leading-6 text-dark dark:text-grey"
                >
                  {language ==='en' ? "Change Theme" : "Ganti Tema"}
                </Dialog.Title>
                <div className="flex flex-col space-y-2 mt-4">
                  {theme.map((item, index) => (
                    <div
                      key={index}
                      className="flex space-x-2 text-dark dark:text-grey"
                    >
                      <input
                        type="radio"
                        id={item}
                        name="theme"
                        value={item}
                        onChange={changeThemeHandler}
                        checked={selected === item}
                        className="cursor-pointer"
                      />
                      <label htmlFor={item} className="cursor-pointer">{item}</label>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end space-x-2 mt-4">
                  <Buttons type="button" title="OK" onClick={applyHandler} isPrimary>
                    OK
                  </Buttons>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default ModalSettingTheme;
