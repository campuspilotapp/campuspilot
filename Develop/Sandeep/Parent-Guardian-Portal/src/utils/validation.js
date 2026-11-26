export const required=value=>String(value??'').trim().length>0;
export const validEmail=value=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
export const validOtp=value=>/^\d{4,6}$/.test(value);
