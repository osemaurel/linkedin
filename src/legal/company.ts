/**
 * Identité de l'exploitant, telle qu'elle figure sur l'extrait RCCM. Utilisée par le pied de
 * page, les pages légales et la FAQ : une correction ici s'applique partout.
 */
export const COMPANY = {
  name: 'DIGITIPS CONSULTING',
  form: 'Entreprise individuelle',
  operator: 'Osé Maurel Capo-Chichi',
  rccm: 'RB/ABC/22 A 82590',
  registry: 'Greffe du Tribunal de Commerce de Cotonou',
  ifu: '0 2022 1421 5001',
  address: 'RNIE2, Îlot 637, Parcelle T, Maison LUC ABADASSI, Gbodjo, Abomey-Calavi',
  addressLines: ['RNIE2, Îlot 637, Parcelle T, Maison LUC ABADASSI', 'Gbodjo, Abomey-Calavi'],
  country: 'République du Bénin',
  phone: '+229 01 67 74 34 12',
  phoneHref: 'tel:+2290167743412',
  email: 'contact@uptimizz.com',
} as const;

export const BRAND = 'Uptimizz';
