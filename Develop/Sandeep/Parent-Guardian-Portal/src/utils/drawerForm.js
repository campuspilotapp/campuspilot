// Drawer controls are intentionally uncontrolled because the drawer stores its
// content outside the page component. Read the live value only on submission.
export function drawerValue(id){const field=document.querySelector(`#dr #${id}`);return field?.value?.trim?.()??field?.value??'';}
export function drawerChecked(name){return document.querySelector(`#dr input[name="${name}"]:checked`)?.value??'';}
