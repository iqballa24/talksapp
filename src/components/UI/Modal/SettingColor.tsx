import React, { Fragment, useEffect, useState } from 'react';
import { MdCheck } from 'react-icons/md';
import { Dialog, Transition } from '@headlessui/react';
import { colors } from '@/constant';
import { Buttons } from '@/components/UI';
import { ModalProps } from '@/lib/types/PropTypes';
import { uiActions } from '@/store/ui';
import { useAppDispatch, useAppSelector } from '@/lib/hooks/useRedux';
import namedHexColor from '@/utils/namedHexColor';

const ModalSettingColors: React.FC<ModalProps> = ({ onClose, isShow }) => {
  const dispatch = useAppDispatch();
  const { language, accentColor } = useAppSelector((state) => state.ui);
  const currentHex =
    colors.find((hex) => namedHexColor(hex.toLowerCase()) === accentColor) ??
    colors[0];
  const [selectedHex, setSelectedHex] = useState(currentHex);

  // Start from the saved color every time the modal opens.
  useEffect(() => {
    if (isShow) setSelectedHex(currentHex);
  }, [isShow]);

  // Dark check mark on light swatches (yellow, soft blue), white on the rest.
  const isLight = (hex: string) => {
    const n = parseInt(hex.slice(1), 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    return 0.299 * r + 0.587 * g + 0.114 * b > 186;
  };

  const applyHandler = () => {
    const selectedColor = namedHexColor(selectedHex.toLowerCase());
    if (selectedColor !== accentColor) {
      dispatch(uiActions.changeAccentColor(selectedColor));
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
                  className="text-lg font-medium leading-6 text-dark dark:text-grey pb-5"
                >
                  {language === 'en'
                    ? 'Change accent color'
                    : 'Ganti warna aksen'}
                </Dialog.Title>
                <div
                  role="radiogroup"
                  aria-label={language === 'en' ? 'Accent color' : 'Warna aksen'}
                  className="grid grid-cols-5 gap-5 w-fit"
                >
                  {colors.map((hex) => {
                    const isSelected =
                      hex.toLowerCase() === selectedHex.toLowerCase();
                    return (
                      <button
                        key={hex}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        aria-label={namedHexColor(hex.toLowerCase())}
                        onClick={() => setSelectedHex(hex)}
                        style={{ backgroundColor: hex }}
                        className={`flex items-center justify-center w-[30px] h-[30px] rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 ${
                          isSelected
                            ? 'ring-2 ring-offset-2 ring-gray-500 ring-offset-white dark:ring-grey dark:ring-offset-dark'
                            : ''
                        }`}
                      >
                        {isSelected && (
                          <MdCheck
                            size={18}
                            className={
                              isLight(hex) ? 'text-dark' : 'text-white'
                            }
                          />
                        )}
                      </button>
                    );
                  })}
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

export default ModalSettingColors;
