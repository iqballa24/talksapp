import { MenuProfileTypes, securityContentTypes, aboutPage } from '@/lib/types';
import {
  HiOutlineChatAlt2,
  HiOutlinePhone,
  HiPaperClip,
  HiOutlineLocationMarker,
  HiOutlineStatusOnline,
} from 'react-icons/hi';
import { AiOutlineGoogle, AiFillLinkedin, AiFillGithub } from 'react-icons/ai';
import Logo from '@/images/logo.svg';

const menuProfile: MenuProfileTypes[] = [
  {
    id: 1,
    name: { en: 'Settings', id: 'Pengaturan' },
    path: '/settings',
  },
  {
    id: 2,
    name: { en: 'Profile', id: 'Profil' },
    path: '/profile',
  },
  {
    id: 3,
    name: { en: 'Log out', id: 'Keluar' },
    path: '/logout',
  },
];

const securityPageContent: securityContentTypes = {
  en: {
    title: "Your chats aren't private",
    description:
      'End-to-end encryption keeps your personal messages and calls between you and the people you choose. Not even WhatsApp can read or listen to them. This includes your:',
    featured: [
      {
        id: 1,
        icon: HiOutlineChatAlt2,
        text: 'Text and voice messages',
      },
      {
        id: 2,
        icon: HiOutlinePhone,
        text: 'Audio and video calls',
      },
      {
        id: 3,
        icon: HiPaperClip,
        text: 'Photos, videos and documents',
      },
      {
        id: 4,
        icon: HiOutlineLocationMarker,
        text: 'Location sharing',
      },
      {
        id: 5,
        icon: HiOutlineStatusOnline,
        text: 'Status updates',
      },
    ],
    content: `<p>Yup, those are the benefits you get when using WhatsApp Web &#128513;. TalksApp Web does not secure your chats and does not use end-to-end encryption to protect your personal messages. TalksApp Web is a personal project and is not used for commercial purposes.</p>`,
  },
  id: {
    title: 'Obrolan Anda tidak bersifat pribadi',
    description:
      'Enkripsi end-to-end menyimpan pesan dan panggilan pribadi Anda antara Anda dan orang yang Anda pilih. Bahkan WhatsApp tidak dapat membaca atau mendengarkannya. Ini termasuk:',
    featured: [
      {
        id: 1,
        icon: HiOutlineChatAlt2,
        text: 'Pesan teks dan suara',
      },
      {
        id: 2,
        icon: HiOutlinePhone,
        text: 'Panggilan audio dan video',
      },
      {
        id: 3,
        icon: HiPaperClip,
        text: 'Foto, video, dan dokumen',
      },
      {
        id: 4,
        icon: HiOutlineLocationMarker,
        text: 'Berbagi lokasi',
      },
      {
        id: 5,
        icon: HiOutlineStatusOnline,
        text: 'Pembaruan status',
      },
    ],
    content: `<p>Yup, itulah keuntungan yang Anda dapatkan saat menggunakan WhatsApp Web &#128513;. TalksApp Web tidak mengamankan obrolan Anda dan tidak menggunakan enkripsi end-to-end untuk melindungi pesan pribadi Anda. TalksApp Web adalah proyek pribadi dan tidak digunakan untuk tujuan komersial.</p>`,
  },
};

const aboutPageContent: aboutPage = {
  en: {
    logo: Logo,
    version: 'Version 1.0',
    content: `<p>TalksApp is a web app for sending messages and stay in touch with friends and family, anytime and anywhere. TalksApp's interface is similar to WhatsApp, but not every WhatsApp feature is available. It is a personal project and not for commercial use.</p><br/><p>If you have any questions or are interested in working with me, you can reach me through the contacts below:</p>`,
    contactList: [
      {
        id: 'email',
        icon: AiOutlineGoogle,
        contact: 'iqbalnugraha347@gmail.com',
        tooltip: 'Send email',
        link: 'mailto:iqbalnugraha347@gmail.com',
      },
      {
        id: 'linkedin',
        icon: AiFillLinkedin,
        contact: 'tiqbalnugraha',
        tooltip: 'Open Linkedin',
        link: 'https://www.linkedin.com/in/tiqbalnugraha/',
      },
      {
        id: 'github',
        icon: AiFillGithub,
        contact: 'iqballa24',
        tooltip: 'Open github',
        link: 'https://github.com/iqballa24',
      },
    ],
  },
  id: {
    logo: Logo,
    version: 'Versi 1.0',
    content: `<p>TalksApp adalah aplikasi web untuk mengirim pesan dan tetap terhubung dengan teman dan keluarga, kapan pun dan di mana pun. Antarmuka pengguna TalksApp mirip dengan WhatsApp, tetapi tidak semua fitur WhatsApp ada di TalksApp. Ini adalah proyek pribadi dan tidak untuk tujuan komersial.</p><br/><p>Jika Anda memiliki pertanyaan atau minat untuk bekerja sama dengan saya, Anda dapat menghubungi saya di bawah ini:</p>`,
    contactList: [
      {
        id: 'email',
        icon: AiOutlineGoogle,
        contact: 'iqbalnugraha347@gmail.com',
        tooltip: 'Kirim email',
        link: 'mailto:iqbalnugraha347@gmail.com',
      },
      {
        id: 'linkedin',
        icon: AiFillLinkedin,
        contact: 'tiqbalnugraha',
        tooltip: 'Buka Linkedin',
        link: 'https://www.linkedin.com/in/tiqbalnugraha/',
      },
      {
        id: 'github',
        icon: AiFillGithub,
        contact: 'iqballa24',
        tooltip: 'Buka github',
        link: 'https://github.com/iqballa24',
      },
    ],
  },
};

const notificationPrivacy = {
  en: 'Messages to self are not end-to-end encrypted. Do not send private conversations or confidential information (e.g. ID cards, passwords).',
  id: 'Pesan ke diri sendiri tidak dienkripsi end-to-end. Jangan mengirim percakapan pribadi atau informasi rahasia (contoh: KTP, kata sandi).',
};

const colors: string[] = [
  '#008069',
  '#FF6900',
  '#FCB900',
  '#ffeb3b',
  '#8ED1FC',
  '#0693E3',
  '#EB144C',
  '#F78DA7',
  '#9900EF',
  '#795548',
];

export {
  menuProfile,
  securityPageContent,
  colors,
  aboutPageContent,
  notificationPrivacy,
};
