
export enum ACStatus {
  AVAILABLE = 'Available',
  OUT_OF_STOCK = 'Out of Stock'
}

export enum ACType {
  SPLIT = 'Split',
  WINDOW = 'Window'
}

export interface ACListing {
  id: string;
  type: ACType;
  tonnage: number;

  rent9: number;
  rent6: number;
  rent3: number;

  securityDeposit: number;
  status: ACStatus;
  imageUrl: string;
  isForRent: boolean;
}
export interface ACBuyListing {
  id: string;
  type: ACType;
  tonnage: number;
  salePrice: number;
  warrantyMonths:number;
  status: ACStatus;
  imageUrl: string;
  isForRent: boolean;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: 'Rent' | 'Sell' | 'Buy' | 'Repair';
  message: string;
  timestamp: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}
