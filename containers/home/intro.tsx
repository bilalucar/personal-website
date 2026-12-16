import type { ReactNode } from 'react';
import Image from 'next/image';
import { PROFILE } from '@constants/profile';
import type { Locale, Localized } from '@i18n/config';
import { getRoleLine } from '@i18n/metadata';

const content: Localized<ReactNode> = {
  tr: (
    <>
      <p>
        2016&apos;dan beri web uygulamaları geliştiriyorum; şu an Letgo&apos;da Senior Frontend Engineer olarak
        çalışıyorum. Daha önce sahibinden.com&apos;da ödeme akışları ve AngularJS&apos;ten Angular&apos;a geçiş,
        GittiGidiyor&apos;da ise Next.js, React ve GraphQL ile ürün girişi deneyimi üzerinde çalıştım.
      </p>
      <p>
        Angular, React ve TypeScript ile büyük ölçekli ürünlerde sürdürülebilir, kullanıcı dostu arayüzler geliştirmeye
        odaklanıyorum.
      </p>
    </>
  ),
  en: (
    <>
      <p>
        I have been building web applications since 2016 and currently work at Letgo as a Senior Frontend Engineer.
        Before that, I worked on payment flows and the AngularJS to Angular migration at sahibinden.com, and on the
        product listing experience with Next.js, React and GraphQL at GittiGidiyor.
      </p>
      <p>
        I focus on building maintainable, user-friendly interfaces for large-scale products with Angular, React and
        TypeScript.
      </p>
    </>
  )
};

export const Intro = ({ lang }: { lang: Locale }) => {
  return (
    <section className='max-w-6xl mx-auto'>
      <div className='flex flex-col md:flex-row md:items-start gap-6'>
        <div className='w-full md:w-1/3 flex justify-center md:justify-start'>
          <Image
            src={PROFILE.image}
            alt={PROFILE.name}
            width={200}
            height={200}
            priority
            className='w-[200px] h-[200px] object-cover object-top rounded-full'
          />
        </div>

        <div className='w-full md:w-2/3 space-y-4'>
          <div>
            <h1 className='text-3xl font-bold'>{PROFILE.name}</h1>
            <p className='text-lg opacity-80'>{getRoleLine()}</p>
          </div>
          {content[lang]}
        </div>
      </div>
    </section>
  );
};
