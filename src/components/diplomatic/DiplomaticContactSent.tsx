'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';

export default function DiplomaticContactSent({ message }: { message: string }) {
  const searchParams = useSearchParams();
  const isSent = searchParams?.get('sent') === 'success';

  if (!isSent) return null;

  return <p className="form-policy-note">{message}</p>;
}
