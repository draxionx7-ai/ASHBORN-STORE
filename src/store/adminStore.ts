import { create } from 'zustand';

export interface PaymentRequest {
  id: string;
  userId: string;
  role: string;
  screenshot: string; // base64 or blob URL
  amount: number;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  timestamp: string;
}

export interface Voucher {
  code: string;
  creditValue: number;
  maxUses: number;
  uses: number;
  expiryTime: number; // timestamp
}

interface AdminState {
  paymentRequests: PaymentRequest[];
  vouchers: Voucher[];
  
  addPaymentRequest: (req: Omit<PaymentRequest, 'id' | 'status' | 'timestamp'>) => void;
  acceptPaymentRequest: (id: string) => void;
  rejectPaymentRequest: (id: string) => void;
  
  addVoucher: (voucher: Omit<Voucher, 'uses'>) => void;
  redeemVoucher: (code: string) => { success: boolean; value?: number; message: string };
}

export const useAdminStore = create<AdminState>((set, get) => ({
  paymentRequests: [],
  vouchers: [],
  
  addPaymentRequest: (req) => set((state) => ({
    paymentRequests: [
      {
        ...req,
        id: Date.now().toString(),
        status: 'PENDING',
        timestamp: new Date().toISOString()
      },
      ...state.paymentRequests
    ]
  })),
  
  acceptPaymentRequest: (id) => set((state) => ({
    paymentRequests: state.paymentRequests.map(r => r.id === id ? { ...r, status: 'ACCEPTED' } : r)
  })),
  
  rejectPaymentRequest: (id) => set((state) => ({
    paymentRequests: state.paymentRequests.map(r => r.id === id ? { ...r, status: 'REJECTED' } : r)
  })),
  
  addVoucher: (voucher) => set((state) => ({
    vouchers: [...state.vouchers, { ...voucher, uses: 0 }]
  })),
  
  redeemVoucher: (code) => {
    let result = { success: false, message: 'Invalid Voucher', value: 0 };
    set((state) => {
      const v = state.vouchers.find(v => v.code === code);
      if (!v) {
        result = { success: false, message: 'Voucher Invalid or Expired', value: 0 };
        return state;
      }
      
      if (Date.now() > v.expiryTime) {
        result = { success: false, message: 'Voucher Invalid or Expired', value: 0 };
        return state;
      }
      
      if (v.uses >= v.maxUses) {
        result = { success: false, message: 'Voucher Invalid or Expired', value: 0 };
        return state;
      }
      
      result = { success: true, message: 'Credits Added', value: v.creditValue };
      return {
        vouchers: state.vouchers.map(vo => vo.code === code ? { ...vo, uses: vo.uses + 1 } : vo)
      };
    });
    return result;
  }
}));
