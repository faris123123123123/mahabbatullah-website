export interface NavItem {
  id: string
  label: string
}

export const navigation: NavItem[] = [
  { id: 'home', label: 'Beranda' },
  { id: 'about', label: 'Tentang' },
  { id: 'philosophy', label: 'Filosofi' },
  { id: 'approach', label: 'Pendekatan' },
  { id: 'leadership', label: 'Kepemimpinan' },
  { id: 'activities', label: 'Kegiatan' },
  { id: 'insights', label: 'Wawasan' },
  { id: 'contact', label: 'Kontak' },
]
