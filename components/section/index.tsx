import type { ReactNode } from 'react';
import Image from 'next/image';

type HeadingLevel = 1 | 2;

type Props = {
  title: string;
  img?: string;
  /** Heading level of the section title. Pages use 1 for their first section. */
  level?: HeadingLevel;
  id?: string;
  /** Mark the logo as the page's LCP candidate. */
  priority?: boolean;
  children: ReactNode;
};

const headingClassName = 'text-2xl font-bold mb-4';

export const Section = ({ title, img, level = 2, id, priority, children }: Props) => {
  const Heading = level === 1 ? 'h1' : 'h2';

  return (
    <section className='w-full max-w-6xl mx-auto' id={id}>
      <div className='flex flex-col gap-4 md:flex-row'>
        <div className='w-full md:w-1/3 mb-6 md:mb-0'>
          {img ? (
            // The logo is the visible title, so its alt text names the heading.
            <Heading>
              <Image
                className='rounded-lg object-contain w-full h-auto'
                src={img}
                alt={title}
                width={1600}
                height={1000}
                sizes='(min-width: 1280px) 368px, (min-width: 768px) 30vw, 100vw'
                priority={priority}
              />
            </Heading>
          ) : (
            title && <Heading className={headingClassName}>{title}</Heading>
          )}
        </div>
        <div className='w-full md:w-2/3 space-y-6'>{children}</div>
      </div>
    </section>
  );
};
