// Contact details shown across the inner pages (taken from the Zoii content footer).
export const SITE = {
  phone: '+974 3110 4888',
  phoneHref: 'tel:+97431104888',
  whatsapp: 'https://wa.me/97431104888',
  email: 'aventra.consultancys@gmail.com',
  address: '301, Building 71, Zone 26, Doha, Qatar',
  hours: 'Sat–Thu, 9am–7pm',
};

export const IMAGE_IDS = {
  travelPrimary: 'photo-1555990538-1e6c0e0f28c5',
  travelSecondary: 'photo-1590080875852-ba44e4bae0b3',
  europePrimary: 'photo-1575286368486-a965fb81669e',
  europeHistoric: 'photo-1569949237615-e1f742dc67a8',
  europeCoast: 'photo-1485738422979-f5c462d49f04',
  travelArchitecture: 'photo-1566834535756-93c6a1cf0485',
  workplace: 'photo-1504307651254-35680f356dfd',
  montenegroFeature: 'photo-1558618666-fcd25c85f82e',
  portraitOne: 'photo-1494790108377-be9c29b29330',
  portraitTwo: 'photo-1507003211169-0a1dd7228f2d',
  portraitThree: 'photo-1438761681033-6461ffad8d80',
  portraitFour: 'photo-1500648767791-00dcc994a43e',
  portraitFive: 'photo-1544005313-94ddf0286df2',
};

export const img = (key, w = 1200) => '/images/site-reference.jpg';

export const portraits = [
  img('portraitOne', 120),
  img('portraitTwo', 120),
  img('portraitThree', 120),
  img('portraitFour', 120),
  img('portraitFive', 120),
];

export const travelImages = [
  img('travelPrimary', 500),
  img('travelArchitecture', 500),
  img('europeCoast', 500),
];
