export const mockAuth={
 async requestOtp(mobile){if(!mobile)throw new Error('Mobile number is required');return {ok:true,message:'Preview OTP sent'}},
 async verifyOtp(code){return {ok:/^\d{4,6}$/.test(code),message:'Preview authentication'}}
};
