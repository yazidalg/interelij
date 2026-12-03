// The one program the page's windows show: a roof renovation in three stages.
export type Approval = { role: string; status: "setuju" | "menunggu" | "tidak-perlu"; time?: string };
export type Stage = {
  id: string;
  no: number;
  name: string;
  amount: number;
  status: "cair" | "menunggu" | "terkunci";
  approvals: Approval[];
  approved: number;
  objections: number;
  payout: string;
  tx?: string;
  nota?: string;
};

export const PROGRAM = {
  name: "Renovasi atap",
  raised: 39_500_000,
  donors: 14,
  target: 2,
  approvers: 3,
};

export const STAGES: Stage[] = [
  {
    id: "tahap-1",
    no: 1,
    name: "Material atap",
    amount: 18_500_000,
    status: "cair",
    approvals: [
      { role: "Ketua pengurus", status: "setuju", time: "12 Des, 09.14" },
      { role: "Bendahara", status: "setuju", time: "12 Des, 10.02" },
      { role: "Sekretaris", status: "tidak-perlu" },
    ],
    approved: 2,
    objections: 0,
    payout: "Dibayar ke QR toko bangunan",
    tx: "7c3f…a91e",
    nota: "nota-material-atap.pdf",
  },
  {
    id: "tahap-2",
    no: 2,
    name: "Upah tukang",
    amount: 12_000_000,
    status: "menunggu",
    approvals: [
      { role: "Ketua pengurus", status: "setuju", time: "15 Des, 08.40" },
      { role: "Bendahara", status: "menunggu" },
      { role: "Sekretaris", status: "menunggu" },
    ],
    approved: 1,
    objections: 1,
    payout: "Tertahan di escrow sampai 2 persetujuan",
    nota: "rab-upah-tukang.pdf",
  },
  {
    id: "tahap-3",
    no: 3,
    name: "Plafon dan cat",
    amount: 9_000_000,
    status: "terkunci",
    approvals: [
      { role: "Ketua pengurus", status: "menunggu" },
      { role: "Bendahara", status: "menunggu" },
      { role: "Sekretaris", status: "menunggu" },
    ],
    approved: 0,
    objections: 0,
    payout: "Terbuka setelah tahap 2 cair",
  },
];

export const STATUS_LABEL: Record<Stage["status"], string> = {
  cair: "Cair",
  menunggu: "Menunggu",
  terkunci: "Terkunci",
};

export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");

export const MAIN_ACTION = {
  label: "Daftarkan rumah ibadah",
  // stand-in until the client's form address exists (copy.md: a mailto on .example)
  href: "mailto:daftar@interelij.example?subject=Pendaftaran%20rumah%20ibadah",
};
