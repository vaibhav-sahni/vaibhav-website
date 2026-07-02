import {ChevronUpIcon} from '@heroicons/react/24/solid';
import {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import Socials from '../Socials';

const Footer: FC = memo(() => (
  <footer className="relative bg-neutral-900 px-4 pb-8 pt-14 sm:px-8">
    {/* Back-to-top button */}
    <div className="absolute inset-x-0 -top-5 flex justify-center">
      <a
        aria-label="Back to top"
        className="group rounded-full bg-neutral-800 p-2 shadow-md ring-1 ring-white/10 transition-all duration-200 hover:bg-orange-500 hover:ring-orange-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
        href={`/#${SectionId.Hero}`}>
        <ChevronUpIcon className="h-5 w-5 text-neutral-400 transition-colors group-hover:text-white sm:h-6 sm:w-6" />
      </a>
    </div>

    <div className="flex flex-col items-center gap-y-5">
      {/* Social icons */}
      <div className="flex gap-x-2 text-neutral-500">
        <Socials />
      </div>

      {/* Divider */}
      <div className="h-px w-32 rounded-full bg-neutral-800" />

      {/* Credits */}
      <span className="text-xs text-neutral-600">
        Built by <span className="text-neutral-400">Vaibhav Sahni</span> &mdash; 2025
      </span>
    </div>
  </footer>
));

Footer.displayName = 'Footer';
export default Footer;
