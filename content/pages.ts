import type { HomeCopy, PageCopy } from '@/lib/types'

/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  PAGE TEXT
 *
 *  Sentence case throughout. Everything here is PLACEHOLDER copy: rewrite it
 *  in your own voice.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const home: HomeCopy = {
  selectedWorksTitle: 'Selected works',
  story: {
    title: 'My story',
    titleArabic: 'حكايتي',
    // PLACEHOLDER: a few sentences in your own words, one string per paragraph.
    english: [
      'I paint self portraits in oil, stitch with thread on linen and design for the screen. I learned to paint from life, slowly and in layers.',
      'Every piece still begins the same way: in the dark, worked toward the light.',
    ],
    // PLACEHOLDER translation: please check and adjust the Arabic wording.
    arabic: [
      'أرسم بورتريهات ذاتية بالزيت، وأطرّز بالخيط على الكتّان، وأصمّم للشاشة. تعلّمتُ الرسم من الحياة، ببطء، طبقةً فوق طبقة.',
      'وما زال كل عمل يبدأ بالطريقة نفسها: في العتمة، ثم نحو الضوء.',
    ],
    linkLabel: 'Read my story',
  },
  walls: {
    title: 'Three walls',
  },
  studio: {
    title: 'From the studio',
    // The work to feature: any slug from content/artworks.ts
    slug: 'stitch-work-3',
    linkLabel: 'See the work and its process',
  },
  commissions: {
    title: 'Commissions',
    // PLACEHOLDER
    text: 'A portrait in oil, a piece in thread or a design for print or screen. Tell me what you have in mind; I take on a few commissions each season so each one gets the time it needs.',
    primaryLabel: 'Start a conversation',
    secondaryLabel: 'How commissions work',
    talkTitle: 'Let’s talk',
    // PLACEHOLDER
    talkText: 'For commissions, exhibitions and collaborations. I reply to every message within a few days.',
  },
}

export const pages = {
  paintings: {
    title: 'Paintings',
    intro: 'Self portraits and studies in oil.',
    description: 'Oil paintings and self portraits by Yasmine Al Masry.',
  },
  stitch: {
    title: 'Stitch',
    intro: 'Embroidery in thread on linen, shown with the process behind it.',
    description: 'Stitch and embroidery work by Yasmine Al Masry, with process photographs.',
  },
  digital: {
    title: 'Digital',
    intro: 'Illustration and design made for the screen and for print.',
    description: 'Digital illustration and design by Yasmine Al Masry.',
  },
  about: {
    title: 'About',
    intro: 'A painter, embroiderer and designer working in Damascus.',
    description:
      'About Yasmine Al Masry: a painter, embroiderer and designer in Damascus, Syria. Her story and her approach.',
  },
  contact: {
    title: 'Contact',
    intro:
      'For commissions, exhibitions and collaborations. I reply to every message within a few days.',
    description: 'Contact Yasmine Al Masry about commissions, exhibitions or collaborations.',
  },

  // Pages from the earlier plan. They are no longer in the navigation and
  // will be removed or redirected when the remaining pages are built.
  work: {
    title: 'Work',
    intro: 'Paintings, stitch work and digital design.',
    description: 'Paintings, stitch work and digital design by Yasmine Al Masry.',
  },
  projects: {
    title: 'Projects',
    intro: 'Design work told in full, from brief to finish.',
    description: 'Design case studies by Yasmine Al Masry.',
  },
  studies: {
    title: 'Studies and sketches',
    intro: 'The daily practice beneath the finished work.',
    description: 'Sketches and studies by Yasmine Al Masry.',
  },
  cv: {
    title: 'CV',
    intro: 'Education, exhibitions, awards, residencies, publications and teaching.',
    description: 'Curriculum vitae of Yasmine Al Masry.',
  },
  exhibitions: {
    title: 'Exhibitions',
    intro: 'Solo and group exhibitions, with views of the work as it was installed.',
    description: 'Exhibitions by Yasmine Al Masry.',
  },
  services: {
    title: 'Commissions',
    intro: 'Portrait, stitch and design commissions.',
    description: 'Commission Yasmine Al Masry: portraits, stitch work and design.',
  },
} satisfies Record<string, PageCopy>
