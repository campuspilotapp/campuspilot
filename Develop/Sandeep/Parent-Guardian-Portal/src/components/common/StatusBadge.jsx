import React from 'react';
import {statusTone} from '../../utils/format';
export default function StatusBadge({children,tone}) {return <span className={`tg ${tone||statusTone(String(children))}`}>{children}</span>}
