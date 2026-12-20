/** Lower case, Azerbaijani letters folded, so "ibn sina" finds "İbn Sina" and "etika" finds "Ətika". */
export function fold(text: string): string {
  return text
    .toLocaleLowerCase('az')
    .replace(/i̇/g, 'i')
    .replace(/[əä]/g, 'e')
    .replace(/ı/g, 'i')
    .replace(/[öó]/g, 'o')
    .replace(/[üú]/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
}
