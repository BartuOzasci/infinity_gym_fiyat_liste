/** public/ klasöründeki bir dosyanın, uygulamanın base yoluna göre adresi */
export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;
