import {notices,leaves,tickets} from '../data/portalData';
export const portalService={
 getNotices:()=>Promise.resolve(notices),
 getLeaveApplications:ward=>Promise.resolve(leaves.filter(x=>x.ward===ward)),
 getTickets:()=>Promise.resolve(tickets)
};
