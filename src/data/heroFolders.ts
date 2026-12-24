export interface FolderPalette {
  filter: string
  cavityTop: string
  cavityBottom: string
  tooltipBg: string
  tooltipStroke: string
}

export interface HeroFolderItem {
  id: string
  label: string
  positionClass: string
  palette: FolderPalette
  previewImages?: string[]
}

export const HERO_FOLDERS: HeroFolderItem[] = [
  {
    id: 'folder-1',
    label: 'dewly',
    positionClass: 'hero-folder--1',
    previewImages: [
      '/icon/dewly-package.svg',
      '/icon/dewly-package-2.svg',
    ],
    palette: {
      filter: 'hue-rotate(205deg) saturate(0.8) brightness(1.2)',
      cavityTop: '#D4AC4A',
      cavityBottom: '#E6BF5E',
      tooltipBg: '#FEF2C8',
      tooltipStroke: '#C89B2B',
    },
  },
  {
    id: 'folder-2',
    label: 'MELLOWAY',
    positionClass: 'hero-folder--2',
    previewImages: ['/images/melloway01.png', '/images/melloway02.png'],
    palette: {
      filter: 'hue-rotate(0deg) saturate(0.88) brightness(1.08)',
      cavityTop: '#5E96C5',
      cavityBottom: '#70A8D6',
      tooltipBg: '#DCEEFF',
      tooltipStroke: '#3C7BB5',
    },
  },
  {
    id: 'folder-3',
    label: 'TEMENOS',
    positionClass: 'hero-folder--3',
    previewImages: ['/images/valley-slide-3.jpg', '/images/temenos01.jpg'],
    palette: {
      filter: 'hue-rotate(-115deg) saturate(0.95) brightness(1.14)',
      cavityTop: '#76AF4A',
      cavityBottom: '#89C25C',
      tooltipBg: '#E2F6D2',
      tooltipStroke: '#55912E',
    },
  },
  {
    id: 'folder-4',
    label: 'SIPD',
    positionClass: 'hero-folder--4',
    previewImages: [
      '/images/beer-apple.png',
      '/images/beer-berry.png',
      '/images/beer-lemon.png',
    ],
    palette: {
      filter: 'hue-rotate(135deg) saturate(1.15) brightness(1.02)',
      cavityTop: '#BC2F5A',
      cavityBottom: '#CF3C69',
      tooltipBg: '#FFD6E3',
      tooltipStroke: '#C42D5C',
    },
  },
  {
    id: 'folder-5',
    label: 'RITU',
    positionClass: 'hero-folder--5',
    previewImages: ['/images/probiotics.png', '/images/stick.png'],
    palette: {
      filter: 'hue-rotate(60deg) saturate(1.05) brightness(1.08)',
      cavityTop: '#8C44C6',
      cavityBottom: '#A056DA',
      tooltipBg: '#EED8FF',
      tooltipStroke: '#813AB8',
    },
  },
  {
    id: 'folder-6',
    label: 'FITCALC',
    positionClass: 'hero-folder--6',
    palette: {
      filter: 'grayscale(1) brightness(0.28) contrast(1.25)',
      cavityTop: '#141518',
      cavityBottom: '#23252A',
      tooltipBg: '#E6E8EC',
      tooltipStroke: '#222428',
    },
  },
  {
    id: 'folder-7',
    label: 'Pet Care +',
    positionClass: 'hero-folder--7',
    palette: {
      filter: 'grayscale(1) brightness(0.28) contrast(1.25)',
      cavityTop: '#141518',
      cavityBottom: '#23252A',
      tooltipBg: '#E6E8EC',
      tooltipStroke: '#222428',
    },
  },
]
