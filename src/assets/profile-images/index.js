/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : Profile Images Registry
 * Logic  : Exports available employee avatar options and key-to-asset lookup map.
 */

import avatarOne from './profile-1.svg';
import avatarTwo from './profile-2.svg';
import avatarThree from './profile-3.svg';
import avatarFour from './profile-4.svg';

export const PROFILE_OPTIONS = [
  { key: 'profile-1', src: avatarOne, label: 'Avatar 1' },
  { key: 'profile-2', src: avatarTwo, label: 'Avatar 2' },
  { key: 'profile-3', src: avatarThree, label: 'Avatar 3' },
  { key: 'profile-4', src: avatarFour, label: 'Avatar 4' },
];

export const PROFILE_MAP = {
  'profile-1': avatarOne,
  'profile-2': avatarTwo,
  'profile-3': avatarThree,
  'profile-4': avatarFour,
};
