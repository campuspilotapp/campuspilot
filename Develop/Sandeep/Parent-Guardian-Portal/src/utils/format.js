export const money=n=>'₹'+Number(n||0).toLocaleString('en-IN');
export const percent=(a,b)=>b?Math.round(a/b*1000)/10:0;
export const initials=name=>name.replace(/^(Dr|Prof|Mr|Mrs)\.? /,'').split(' ').map(x=>x[0]).join('').slice(0,2);
export const statusTone=s=>/Approved|Credited|Resolved|Closed|Submitted|Confirmed|Consented|Paid|Success|Cleared|Eligible/.test(s)?'ok':/Overdue|Declined|Shortage|Absent|At risk/.test(s)?'er':/Pending|Due|Requested|progress|Under|Open|Assigned/.test(s)?'wn':'mu';
