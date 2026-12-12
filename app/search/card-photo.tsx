'use client';

import Image from 'next/image';
import { useState } from 'react';
import { LibraryBig } from '../action-icons.ts';

export function CardPhotoPlaceholder({ state = 'missing' }: { state?: 'loading' | 'failed' | 'missing' }) {
  return <div className="card-photo card-photo-placeholder" aria-hidden={state === 'loading' || undefined}>
    <LibraryBig size={28} aria-hidden="true" />{state === 'loading' ? '照片載入中…' : state === 'failed' ? '照片暫時無法載入' : '暫無館舍照片'}
  </div>;
}

export default function CardPhoto({ id, name }: { id: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  if (failed) return <CardPhotoPlaceholder state="failed" />;

  return <div className="card-photo card-photo-frame" data-ready={ready}>
    <CardPhotoPlaceholder state="loading" />
    <Image src={'/api/library-photos/' + encodeURIComponent(id)} alt={name + '館舍實景'}
      fill unoptimized onLoad={() => setReady(true)} onError={() => setFailed(true)} />
  </div>;
}
