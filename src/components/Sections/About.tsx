import Image from 'next/image';
import {FC, memo} from 'react';

import {aboutData, SectionId} from '../../data/data';
import Section from '../Layout/Section';

const About: FC = memo(() => {
  const {profileImageSrc, description, aboutItems} = aboutData;
  return (
    <Section className="bg-neutral-800" sectionId={SectionId.About}>
      <div className="flex flex-col gap-y-12 md:flex-row md:items-start md:gap-x-16">
        {/* Profile picture */}
        {!!profileImageSrc && (
          <div className="flex justify-center md:shrink-0 md:justify-start">
            <div className="relative h-44 w-44 overflow-hidden rounded-2xl ring-4 ring-orange-500/20 ring-offset-4 ring-offset-neutral-800 md:h-52 md:w-52">
              <Image
                alt="about-me-image"
                className="h-full w-full object-cover"
                src={profileImageSrc}
              />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex flex-col gap-y-6">
          {/* Heading with orange accent bar */}
          <div>
            <h2 className="text-3xl font-bold text-white">About me</h2>
            <span className="mt-2 block h-1 w-10 rounded-full bg-orange-500" />
          </div>

          {/* Description */}
          <p className="max-w-prose text-base leading-relaxed text-neutral-300">{description}</p>

          {/* Info grid — each item is a subtle card tile */}
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {aboutItems.map(({label, text, Icon}, idx) => (
              <div
                className="flex items-start gap-x-3 rounded-lg bg-neutral-700/40 px-4 py-3"
                key={idx}>
                {Icon && <Icon className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />}
                <div className="min-w-0">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-400">{label}</dt>
                  <dd className="mt-0.5 text-sm text-neutral-200">{text}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
});

About.displayName = 'About';
export default About;
