export interface Client {
  name: string;
  /** Its logo in public/assets/img/clients, with the size it is shown at. Without one, the name is shown. */
  logo?: { file: string; width: number; height: number };
}

/** Organizations where GEETH consultants work, on the About page. The logos belong to their owners. */
export const CLIENTS: readonly Client[] = [
  { name: 'Bank of America', logo: { file: 'bank-of-america.webp', width: 160, height: 16 } },
  { name: 'BCG', logo: { file: 'bcg.webp', width: 160, height: 66 } },
  { name: 'BMO', logo: { file: 'bmo.webp', width: 160, height: 56 } },
  { name: 'Citizens Bank' },
  { name: 'CitiusTech' },
  { name: 'Cognizant', logo: { file: 'cognizant.webp', width: 160, height: 29 } },
  { name: 'Comcast', logo: { file: 'comcast.webp', width: 160, height: 57 } },
  { name: 'Enobleon' },
  { name: 'Epsilon' },
  { name: 'Fidelity' },
  { name: 'HCL', logo: { file: 'hcl.webp', width: 160, height: 30 } },
  { name: 'Insight Global' },
  { name: 'Mayo Clinic', logo: { file: 'mayo-clinic.webp', width: 55, height: 68 } },
  { name: 'McKesson', logo: { file: 'mckesson.webp', width: 160, height: 22 } },
  { name: 'Prudential' },
  { name: 'T-Mobile', logo: { file: 't-mobile.webp', width: 160, height: 33 } },
  { name: 'TCS', logo: { file: 'tcs.webp', width: 160, height: 45 } },
  { name: 'Tech Mahindra', logo: { file: 'tech-mahindra.webp', width: 160, height: 45 } },
  { name: 'UPS', logo: { file: 'ups.webp', width: 58, height: 68 } },
  { name: 'Verizon', logo: { file: 'verizon.webp', width: 160, height: 36 } },
  { name: 'Walmart', logo: { file: 'walmart.webp', width: 160, height: 31 } },
];
