/**
 * sessionStorage için güvenli sarmalayıcı — gizli sekme veya engellenmiş
 * depolama durumunda hata fırlatmak yerine sessizce devam eder.
 */
export const sessionStore = Object.freeze({
  get(key) {
    try {
      return window.sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },

  set(key, value) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch {
      /* depolama kullanılamıyor — önemli değil */
    }
  },
});
