export const getLocalized = (item: any, base: string, lang: string) => {
  const currentLang = lang.startsWith('uz') ? 'uz' : 'ru';
  return (
    item[`${base}_${currentLang}`] ||
    item[`${base}_ru`] ||
    item[`${base}_uz`] ||
    ''
  );
};