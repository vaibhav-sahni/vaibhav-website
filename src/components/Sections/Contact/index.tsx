import {DevicePhoneMobileIcon, EnvelopeIcon, MapPinIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {FC, memo} from 'react';

import {contact, SectionId} from '../../../data/data';
import {ContactType, ContactValue} from '../../../data/dataDef';
import FacebookIcon from '../../Icon/FacebookIcon';
import GithubIcon from '../../Icon/GithubIcon';
import InstagramIcon from '../../Icon/InstagramIcon';
import LinkedInIcon from '../../Icon/LinkedInIcon';
import TwitterIcon from '../../Icon/TwitterIcon';
import Section from '../../Layout/Section';
import ContactForm from './ContactForm';

const ContactValueMap: Record<ContactType, ContactValue> = {
  [ContactType.Email]: {Icon: EnvelopeIcon, srLabel: 'Email'},
  [ContactType.Phone]: {Icon: DevicePhoneMobileIcon, srLabel: 'Phone'},
  [ContactType.Location]: {Icon: MapPinIcon, srLabel: 'Location'},
  [ContactType.Github]: {Icon: GithubIcon, srLabel: 'Github'},
  [ContactType.LinkedIn]: {Icon: LinkedInIcon, srLabel: 'LinkedIn'},
  [ContactType.Facebook]: {Icon: FacebookIcon, srLabel: 'Facebook'},
  [ContactType.Twitter]: {Icon: TwitterIcon, srLabel: 'Twitter'},
  [ContactType.Instagram]: {Icon: InstagramIcon, srLabel: 'Instagram'},
};

const Contact: FC = memo(() => {
  const {headerText, description, items} = contact;
  return (
    <Section className="bg-neutral-800" sectionId={SectionId.Contact}>
      <div className="flex flex-col gap-y-10">
        {/* Section heading — matches About/Portfolio style */}
        <div>
          <h2 className="text-3xl font-bold text-white">{headerText}</h2>
          <span className="mt-2 block h-1 w-10 rounded-full bg-orange-500" />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Contact form */}
          <div className="order-2 col-span-1 md:order-1">
            <ContactForm />
          </div>

          {/* Contact info */}
          <div className="order-1 col-span-1 flex flex-col gap-y-5 md:order-2">
            <p className="text-base leading-relaxed text-neutral-300">{description}</p>
            <dl className="flex flex-col gap-y-3">
              {items.map(({type, text, href}) => {
                const {Icon, srLabel} = ContactValueMap[type];
                return (
                  <div key={srLabel}>
                    <dt className="sr-only">{srLabel}</dt>
                    <dd className="flex items-center">
                      <a
                        className={classNames(
                          'group flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm text-neutral-300 transition-colors duration-200',
                          'hover:bg-neutral-700/40 hover:text-orange-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500',
                        )}
                        href={href}
                        rel="noopener noreferrer"
                        target="_blank">
                        <Icon
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-orange-500 transition-colors group-hover:text-orange-400 sm:h-5 sm:w-5"
                        />
                        <span>{text}</span>
                      </a>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </Section>
  );
});

Contact.displayName = 'Contact';
export default Contact;
