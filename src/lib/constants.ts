export const clients = new Array(10).fill(null).map((_, index) => ({
  href: `/${index + 1}.png`,
}));