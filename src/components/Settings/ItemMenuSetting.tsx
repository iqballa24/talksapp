import React from 'react';
import { ItemSettingProps } from '@/lib/types/PropTypes';

const ItemMenuSetting: React.FC<ItemSettingProps> = ({
  children,
  onClick,
}) => {
  return (
    <li
      className="flex flex-row items-center space-x-5 px-3 md:px-5 py-5 border-b border-grey text-[17px] text-dark hover:bg-gray-50 cursor-pointer dark:text-grey dark:hover:bg-dark dark:border-dark-secondary"
      onClick={onClick}
    >
      {children}
    </li>
  );
};

export default ItemMenuSetting;
