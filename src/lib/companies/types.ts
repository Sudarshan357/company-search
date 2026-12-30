/** Every state in the data, with the code used inside its company numbers. */
export const STATE_CODES = {
  Delhi: "DL",
  Gujarat: "GJ",
  Karnataka: "KA",
  Kerala: "KL",
  Maharashtra: "MH",
  Rajasthan: "RJ",
  "Tamil Nadu": "TN",
  Telangana: "TG",
  "Uttar Pradesh": "UP",
  "West Bengal": "WB",
} as const;

export const STATUSES = ["Active", "Amalgamated", "Strike Off", "Under Liquidation"] as const;

export type State = keyof typeof STATE_CODES;
export type Status = (typeof STATUSES)[number];

export interface Company {
  companyNumber: string;
  name: string;
  oldName: string | null;
  state: State;
  /** YYYY-MM-DD */
  incorporated: string;
  status: Status;
  paidUpCapitalInr: number;
}
