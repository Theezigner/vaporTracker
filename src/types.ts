export interface DataStream {
  id: number;
  ip: string;
  time: string;
  status: "Active" | "Dormant";
}

export interface NavItem {
  label: string;
  icon: string;
  active: boolean;
}
