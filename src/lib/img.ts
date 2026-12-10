export const img = (name: string, w: 640 | 1200 = 1200) => `/images/${name}-${w}.webp`
export const srcSet = (name: string) => `${img(name, 640)} 640w, ${img(name, 1200)} 1200w`
