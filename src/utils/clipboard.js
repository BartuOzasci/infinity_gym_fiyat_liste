/** Eski yöntem: gizli bir textarea seçip "copy" komutu çalıştırır */
const legacyCopy = (text) => {
  const field = Object.assign(document.createElement('textarea'), { value: text, readOnly: true });
  field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  document.body.append(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  if (!copied) throw new Error('Kopyalama desteklenmiyor');
};

/**
 * Metni panoya kopyalar. Clipboard API yoksa ya da izin verilmezse
 * (ör. bazı gömülü tarayıcılar) eski yönteme düşer.
 */
export const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    legacyCopy(text);
  }
};
