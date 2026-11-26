import React from 'react';
import {Inbox} from 'lucide-react';
export default function EmptyState({title='Nothing to show',description='There are no records available.'}) {
 return <div className="emp"><Inbox size={26}/><b>{title}</b><small>{description}</small></div>;
}
