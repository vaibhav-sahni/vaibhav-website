import {ArrowTopRightOnSquareIcon} from '@heroicons/react/24/outline';
import Image from 'next/image';
import {FC, memo} from 'react';

import {portfolioItems, SectionId} from '../../data/data';
import {PortfolioItem} from '../../data/dataDef';
import Section from '../Layout/Section';

const Portfolio: FC = memo(() => {
  return (
    <Section className="bg-neutral-800" sectionId={SectionId.Portfolio}>
      <div className="flex flex-col gap-y-10">
        {/* Section heading */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white">My Projects</h2>
          <span className="mx-auto mt-2 block h-1 w-10 rounded-full bg-orange-500" />
        </div>

        {/* Responsive card grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <PortfolioCard item={item} key={`${item.title}-${index}`} />
          ))}
        </div>
      </div>
    </Section>
  );
});

Portfolio.displayName = 'Portfolio';
export default Portfolio;

const PortfolioCard: FC<{item: PortfolioItem}> = memo(({item: {title, description, url, image}}) => (
  <a
    className="group flex flex-col overflow-hidden rounded-2xl bg-neutral-900 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
    href={url}
    rel="noopener noreferrer"
    target="_blank">
    {/* Card image */}
    <div className="relative h-52 w-full overflow-hidden">
      <Image
        alt={title}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        fill
        placeholder="blur"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        src={image}
      />
    </div>

    {/* Card body */}
    <div className="flex flex-1 flex-col gap-y-3 p-5">
      <h3 className="text-base font-bold text-white">{title}</h3>
      <p className="flex-1 text-sm leading-relaxed text-neutral-400">{description}</p>
      <div className="mt-1 flex items-center gap-x-1 text-sm font-medium text-orange-500 transition-colors group-hover:text-orange-400">
        View Project
        <ArrowTopRightOnSquareIcon className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
      </div>
    </div>
  </a>
));

PortfolioCard.displayName = 'PortfolioCard';
