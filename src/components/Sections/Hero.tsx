import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo} from 'react';

import {heroData, SectionId} from '../../data/data';
import Section from '../Layout/Section';
import Socials from '../Socials';

const Hero: FC = memo(() => {
  const {imageSrc, name, description, actions} = heroData;

  return (
    <Section noPadding sectionId={SectionId.Hero}>
      <div className="relative flex h-screen w-full items-center justify-center">
        {/* Background image */}
        <Image
          alt="hero-background"
          className="absolute inset-0 h-full w-full object-cover"
          placeholder="blur"
          priority
          src={imageSrc}
        />

        {/* Gradient overlay — darkens edges and bottom for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/60 via-neutral-900/50 to-neutral-900/80" />

        {/* Main content */}
        <div className="relative z-10 flex w-full max-w-screen-lg flex-col items-center gap-y-8 px-4 text-center lg:px-0">
          {/* Name / typewriter */}
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl lg:text-8xl">
            {name}
          </h1>

          {/* Description */}
          <div className="flex max-w-xl flex-col gap-y-2 text-base text-stone-200/90 sm:text-lg">
            {description}
          </div>

          {/* Social links */}
          <div className="flex gap-x-2 text-neutral-200">
            <Socials />
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            {actions.map(({href, text, primary, Icon}) => (
              <a
                className={classNames(
                  'group inline-flex items-center gap-x-2 rounded-lg px-6 py-3 text-sm font-semibold shadow-lg transition-all duration-200',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent sm:text-base',
                  primary
                    ? 'bg-orange-500 text-white shadow-orange-500/20 hover:bg-orange-400 focus-visible:ring-orange-500'
                    : 'border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 focus-visible:ring-white',
                )}
                href={href}
                key={text}>
                {text}
                {Icon && (
                  <Icon className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-0.5 sm:h-6 sm:w-6" />
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-y-2">
          <span className="text-xs font-medium uppercase tracking-widest text-white/40">scroll</span>
          <a
            aria-label="Scroll to about section"
            className="group flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/20 p-1.5 transition-colors duration-200 hover:border-orange-500"
            href={`/#${SectionId.About}`}>
            <span className="h-2 w-0.5 animate-bounce rounded-full bg-white/50 group-hover:bg-orange-400" />
          </a>
        </div>
      </div>
    </Section>
  );
});

Hero.displayName = 'Hero';
export default Hero;
