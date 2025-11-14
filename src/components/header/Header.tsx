'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <div className="w-full min-h-[30px] border relative flex items-center justify-between bg-white p-[20px] py-3">
      <Image src="https://i.imgur.com/kdJ1aRN.png" width={200} height={200} className="w-[104px] h-[36px]" alt="logo" />
      <Link href="/" className="">
        Sign In
      </Link>
    </div>
  );
}
