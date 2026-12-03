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
  name: "Roof renovation",
  raised: 39_500_000,
  donors: 14,
  target: 2,
  approvers: 3,
};

export const STAGES: Stage[] = [
  {
    id: "stage-1",
    no: 1,
    name: "Roofing materials",
    amount: 18_500_000,
    status: "cair",
    approvals: [
      { role: "Board chair", status: "setuju", time: "Dec 12, 09:14" },
      { role: "Treasurer", status: "setuju", time: "Dec 12, 10:02" },
      { role: "Secretary", status: "tidak-perlu" },
    ],
    approved: 2,
    objections: 0,
    payout: "Paid to the hardware store's QR code",
    tx: "7c3f…a91e",
    nota: "receipt-roofing-materials.pdf",
  },
  {
    id: "stage-2",
    no: 2,
    name: "Builders' wages",
    amount: 12_000_000,
    status: "menunggu",
    approvals: [
      { role: "Board chair", status: "setuju", time: "Dec 15, 08:40" },
      { role: "Treasurer", status: "menunggu" },
      { role: "Secretary", status: "menunggu" },
    ],
    approved: 1,
    objections: 1,
    payout: "Held in escrow until 2 approvals",
    nota: "budget-builders-wages.pdf",
  },
  {
    id: "stage-3",
    no: 3,
    name: "Ceiling and paint",
    amount: 9_000_000,
    status: "terkunci",
    approvals: [
      { role: "Board chair", status: "menunggu" },
      { role: "Treasurer", status: "menunggu" },
      { role: "Secretary", status: "menunggu" },
    ],
    approved: 0,
    objections: 0,
    payout: "Opens once stage 2 is released",
  },
];

export const STATUS_LABEL: Record<Stage["status"], string> = {
  cair: "Released",
  menunggu: "Pending",
  terkunci: "Locked",
};

export const rupiah = (n: number) => "Rp" + n.toLocaleString("en-US");

export const MAIN_ACTION = {
  label: "Register a house of worship",
  // stand-in until the client's form address exists (copy.md: a mailto on .example)
  href: "mailto:daftar@interelij.example?subject=House%20of%20worship%20registration",
};
