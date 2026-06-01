export const MARKETS = {
  GH: {
    code: 'GHS', symbol: '₵', country: 'Ghana', flag: '🇬🇭', dial: '+233',
    providers: [
      { id: 'mtn', name: 'MTN MoMo', tag: 'Mobile Money', mono: 'M', bg: '#FFCC00', fg: '#0A0A0A', ussd: '*170#' },
      { id: 'voda', name: 'Vodafone Cash', tag: 'Mobile Money', mono: 'V', bg: '#E60000', fg: '#fff', ussd: '*110#' },
      { id: 'at', name: 'AirtelTigo Money', tag: 'Mobile Money', mono: 'AT', bg: '#1A2E6E', fg: '#fff', ussd: '*110#' },
    ],
    sampleAmount: 350,
    seller: { name: 'Akosua Mensah', handle: '@akosua.threads', phone: '24 718 0934', provider: 'mtn', biz: 'Akosua Threads', verified: true },
    buyer: { name: 'Kwame Boateng', phone: '20 553 1182', provider: 'mtn' },
    item: { title: 'Ankara two-piece set', desc: 'Custom Ankara top & trouser set, size M. Ready in 3 days.', tag: 'Fashion' },
  },
  TZ: {
    code: 'TZS', symbol: 'TSh', country: 'Tanzania', flag: '🇹🇿', dial: '+255',
    providers: [
      { id: 'mpesa', name: 'M-Pesa', tag: 'Vodacom', mono: 'M', bg: '#E30613', fg: '#fff', ussd: '*150*00#' },
      { id: 'tigo', name: 'Tigo Pesa', tag: 'Mixx by Yas', mono: 'T', bg: '#0A4595', fg: '#fff', ussd: '*150*01#' },
      { id: 'airtel', name: 'Airtel Money', tag: 'Mobile Money', mono: 'A', bg: '#E40000', fg: '#fff', ussd: '*150*60#' },
      { id: 'halo', name: 'Halopesa', tag: 'Halotel', mono: 'H', bg: '#F47B20', fg: '#fff', ussd: '*150*88#' },
    ],
    sampleAmount: 85000,
    seller: { name: 'Amani Mushi', handle: '@amani.kitenge', phone: '754 220 118', provider: 'mpesa', biz: 'Amani Kitenge House', verified: true },
    buyer: { name: 'Juma Hassan', phone: '786 410 552', provider: 'mpesa' },
    item: { title: 'Kitenge dress — custom tailored', desc: 'Hand-tailored kitenge dress with matching headwrap. Made to measure.', tag: 'Fashion' },
  },
};

export const HISTORY = {
  GH: [
    { id: 'TB-GH-7741', title: 'Jollof rice catering deposit', amount: 500, status: 'paid_held', buyer: 'Yaa Asantewaa', when: '2h ago', provider: 'mtn' },
    { id: 'TB-GH-7702', title: 'Shea butter 500g', amount: 80, status: 'released', buyer: 'Kojo Antwi', when: 'Yesterday', provider: 'voda' },
    { id: 'TB-GH-7688', title: 'Beaded waist chain', amount: 120, status: 'released', buyer: 'Ama Serwaa', when: '2 days ago', provider: 'mtn' },
    { id: 'TB-GH-7654', title: 'Adinkra tote bag', amount: 95, status: 'disputed', buyer: 'Kwabena Osei', when: '4 days ago', provider: 'at' },
  ],
  TZ: [
    { id: 'TB-TZ-3391', title: 'Boda boda ride deposit', amount: 12000, status: 'paid_held', buyer: 'Neema Joseph', when: '40m ago', provider: 'mpesa' },
    { id: 'TB-TZ-3360', title: 'Fresh tilapia 2kg', amount: 18000, status: 'released', buyer: 'Zawadi Mbwana', when: 'Yesterday', provider: 'tigo' },
    { id: 'TB-TZ-3344', title: 'Vitenge fabric 6yd', amount: 45000, status: 'released', buyer: 'Baraka Said', when: '3 days ago', provider: 'mpesa' },
    { id: 'TB-TZ-3310', title: 'Maasai sandals — leather', amount: 32000, status: 'disputed', buyer: 'Furaha Daudi', when: '5 days ago', provider: 'airtel' },
  ],
};

export const DISPUTE_REASONS = [
  { id: 'noarrive', label: "It didn't arrive", desc: 'I paid but never received the item' },
  { id: 'notdesc', label: 'Not as described', desc: "Different from what was agreed" },
  { id: 'damaged', label: 'Arrived damaged', desc: 'The item was broken or faulty' },
];

export const FEE_RATE = 0.02;
export const AUTO_RELEASE_DAYS = 7;

export function newTxn(mk) {
  const m = MARKETS[mk];
  return {
    market: mk,
    linkId: mk === 'GH' ? 'TB-GH-7768' : 'TB-TZ-3412',
    seller: { ...m.seller },
    buyer: null,
    amount: m.sampleAmount,
    title: m.item.title,
    desc: m.item.desc,
    photo: true,
    status: 'awaiting',
    createdAt: 'Just now',
    paidProvider: null,
    autoReleaseAt: null,
    dispute: null,
  };
}

export function balances(mk, txn) {
  const items = [...HISTORY[mk]];
  if (txn) items.unshift({ amount: txn.amount, status: txn.status });
  const held = items.filter(i => i.status === 'paid_held').reduce((s, i) => s + i.amount, 0);
  const available = items.filter(i => i.status === 'released').reduce((s, i) => s + i.amount, 0);
  return { held, available };
}

export function providerById(mk, id) {
  return MARKETS[mk].providers.find(p => p.id === id) || MARKETS[mk].providers[0];
}

export function fmtMoney(n) {
  return Number(n).toLocaleString('en-US', {
    maximumFractionDigits: Number.isInteger(Number(n)) ? 0 : 2,
    minimumFractionDigits: 0,
  });
}

export const ESCROW_STEPS = [
  { key: 'paid', label: 'Paid', sub: 'Buyer paid' },
  { key: 'held', label: 'Held in escrow', sub: 'Funds secured' },
  { key: 'confirm', label: 'Confirm receipt', sub: 'Buyer checks item' },
  { key: 'released', label: 'Released', sub: 'Seller paid' },
];
