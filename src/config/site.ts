export const site = {
  name: 'Elshof Installatie Service',
  url: new URL(
    import.meta.env.BASE_URL,
    import.meta.env.SITE || 'https://elshofinstallatieservice.nl',
  ).href.replace(/\/$/, ''),
  phone: '06 8243 2111',
  tel: '+31682432111',
  email: 'info@elshofinstallatieservice.nl',
  street: 'Den Haas 7',
  postal: '5555 AD',
  city: 'Valkenswaard',
  hours: 'Maandag t/m vrijdag, 08:00–17:00 uur',
};
export const navigation = [
  ['Diensten', '/diensten/'],
  ['Projecten', '/projecten/'],
  ['Over ons', '/over-ons/'],
  ['Contact', '/contact/'],
];
