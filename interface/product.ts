import { Status } from "@/enums/status";

export interface Product {
  id: number;
  name: string;
  status?: Status;
  price: number;
}