// Set to 'pinnacle-logo' after the 2027 celebration.
const brandName = 'pinnacle-new-year-2027';
const brandLogo = 'assets/images/' + brandName + '.webp';
const brandIcon = 'assets/images/brand/' + brandName;

for (const size of [32, 64]) {
  const link = document.createElement('link');
  link.rel = 'icon';
  link.type = 'image/png';
  link.sizes = size + 'x' + size;
  link.href = brandIcon + '-tab' + size + '.png';
  document.head.append(link);
}
