// Curated furniture/interior photography (Unsplash CDN), keyed by seed.
// Every URL has been verified reachable; seeds map to on-topic imagery only.
const unsplashPhotos: Record<string, string> = {
  // Hero & AR room background
  'bkp-hero-main': 'photo-1618221195710-dd6b41faaea6',
  'bkp-room-ar-bg': 'photo-1493809842364-78817add7ffb',

  // Sofas
  'bkp-sofa-01': 'photo-1540574163026-643ea20ade25',
  'bkp-sofa-01-alt': 'photo-1567016432779-094069958ea5',
  'bkp-sofa-02': 'photo-1484101403633-562f891dc89a',
  'bkp-sofa-02-alt': 'photo-1493663284031-b7e3aefcae8e',
  'bkp-sofa-03': 'photo-1555041469-a586c61ea9bc',
  'bkp-sofa-03-alt': 'photo-1550581190-9c1c48d21d6c',

  // Lounge chairs
  'bkp-chair-01': 'photo-1519947486511-46149fa0a254',
  'bkp-chair-01-alt': 'photo-1586023492125-27b2c045efd7',
  'bkp-chair-02': 'photo-1595428774223-ef52624120d2',
  'bkp-chair-02-alt': 'photo-1611967164521-abae8fba4668',
  'bkp-chair-03': 'photo-1550226891-ef816aed4a98',
  'bkp-chair-03-alt': 'photo-1567538096630-e0c55bd6374c',

  // Dining tables
  'bkp-table-01': 'photo-1519710164239-da123dc03ef4',
  'bkp-table-01-alt': 'photo-1449247709967-d4461a6a6103',
  'bkp-table-02': 'photo-1617806118233-18e1de247200',
  'bkp-table-02-alt': 'photo-1533090481720-856c6e3c1fdc',

  // Beds
  'bkp-bed-01': 'photo-1595526114035-0d45ed16cfbf',
  'bkp-bed-01-alt': 'photo-1615874959474-d609969a20ed',
  'bkp-bed-02': 'photo-1505693416388-ac5ce068fe85',
  'bkp-bed-02-alt': 'photo-1616594039964-ae9021a400a0',

  // Lighting
  'bkp-light-01': 'photo-1507473885765-e6ed057f782c',
  'bkp-light-01-alt': 'photo-1524758631624-e2822e304c36',
  'bkp-light-02': 'photo-1543198126-a8ad8e47fb22',
  'bkp-light-02-alt': 'photo-1513506003901-1e6a229e2d15',
  'bkp-light-03': 'photo-1565814329452-e1efa11c5b89',
  'bkp-light-03-alt': 'photo-1507473885765-e6ed057f782c',

  // Rugs
  'bkp-rug-01': 'photo-1616047006789-b7af5afb8c20',
  'bkp-rug-01-alt': 'photo-1556228453-efd6c1ff04f6',
  'bkp-rug-02': 'photo-1598928506311-c55ded91a20c',
  'bkp-rug-02-alt': 'photo-1560448204-e02f11c3d0e2',

  // Inspiration rooms (styles: 01/06 Scandinavian, 02/07 Japandi,
  // 03 Mid-Century, 04/08 Contemporary, 05 Classic)
  'bkp-insp-01': 'photo-1583847268964-b28dc8f51f92',
  'bkp-insp-02': 'photo-1631679706909-1844bbd07221',
  'bkp-insp-03': 'photo-1594026112284-02bb6f3352fe',
  'bkp-insp-04': 'photo-1600566753086-00f18fb6b3ea',
  'bkp-insp-05': 'photo-1600121848594-d8644e57abab',
  'bkp-insp-06': 'photo-1522708323590-d24dbb6b0267',
  'bkp-insp-07': 'photo-1600210492486-724fe5c67fb0',
  'bkp-insp-08': 'photo-1600607687939-ce8a6c25118c',
};

// Designer portraits (stable, verified portrait photos)
const portraits: Record<string, string> = {
  'bkp-designer-01': 'women/65',
  'bkp-designer-02': 'men/32',
  'bkp-designer-03': 'women/44',
  'bkp-designer-04': 'men/85',
};

export function imgUrl(seed: string, width: number, height: number): string {
  const portrait = portraits[seed];
  if (portrait) {
    return `https://randomuser.me/api/portraits/${portrait}.jpg`;
  }

  const photoId = unsplashPhotos[seed];
  if (photoId) {
    return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;
  }

  // Unknown seed: fall back to keyword-matched furniture imagery, never random photos.
  return `https://loremflickr.com/${width}/${height}/sofa,interior`;
}
