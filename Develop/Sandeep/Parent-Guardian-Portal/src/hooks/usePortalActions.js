import {usePortal} from '../context/PortalContext';
export function usePortalActions(){
 const {notify,setDrawer}=usePortal();
 return {toast:notify,openDrawer:(title,content,actions=null)=>setDrawer({title,content,actions}),closeDrawer:()=>setDrawer(null)};
}
