import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { NotesWall } from '../NotesWall';

/** The visitor's corner: instead of just looking, they leave something behind. */
export const PlaygroundSection: React.FC = () => (
  <section id="playground" aria-labelledby="playground-title" className="cv-auto mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
    <SectionHeader
      id="playground-title"
      accent="#9B8AF5"
      kicker="Playground"
      title={
        <>
          Leave your <span className="font-serif font-black italic text-lavender-ink">mark</span>
        </>
      }
      subtitle="This corner is yours. Pick a colour and a sticker, write something, and pin it to the wall for every visitor to see."
    />
    <NotesWall />
  </section>
);
