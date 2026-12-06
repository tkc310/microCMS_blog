export const SEASONS = ['spring', 'summer', 'autumn', 'winter'] as const;
export type TSeason = typeof SEASONS[number];

const isSeason = (value: string | null): value is TSeason =>
  SEASONS.some((season) => season === value);

// 日本の季節区分: 3〜5月 春 / 6〜8月 夏 / 9〜11月 秋 / 12〜2月 冬
export const getSeason = (date: Date): TSeason => {
  const month = date.getMonth() + 1;
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'autumn';
  return 'winter';
};

// ?season=spring のように指定すると確認用にその季節で表示する
export const getSeasonFromLocation = (search: string, date: Date) => {
  const requested = new URLSearchParams(search).get('season');
  return isSeason(requested) ? requested : getSeason(date);
};

export default getSeason;
