'use client';

import dynamic from 'next/dynamic';
import { useLayoutEffect, useRef, useState } from 'react';
import { ChevronRight } from '../action-icons.ts';
import DialogPanel from './dialog-panel.tsx';
import type { Details } from './details-body.tsx';

const DetailsBody = dynamic(() => import('./details-body.tsx'), {
  loading: () => <p role="status">正在載入館舍詳情…</p>,
});

export default function CardDetails(props: Details) {
  const { name } = props;
  const dialog = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);

  useLayoutEffect(() => {
    if (loaded) dialog.current?.showModal();
  }, [loaded]);

  return <>
    <button type="button" className="card-details-trigger" aria-label={'查看詳情 ' + name + ' ' + props.space} aria-haspopup="dialog" onClick={(event) => {
      event.currentTarget.focus();
      if (loaded) dialog.current?.showModal();
      else setLoaded(true);
    }}>查看詳情 <ChevronRight size={14} aria-hidden="true" /></button>
    <DialogPanel dialog={dialog} className="library-dialog" title={name}>
      {loaded && <DetailsBody {...props} />}
    </DialogPanel>
  </>;
}
