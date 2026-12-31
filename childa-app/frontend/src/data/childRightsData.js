export const childRightsData = {
  education: {
    id: 'education',
    title: 'Right to Education',
    accent: '#0284c7',
    bg: '#e0f2fe',
    article: 'UNCRC Articles 28 & 29',
    definition:
      'Every child has the right to go to school and learn. Primary education should be free and open to all children, and schools should respect every child’s dignity and help them grow their talents.',
    importance: [
      'Helps children read, write, think clearly, and solve problems.',
      'Prepares young people for future jobs and independent life.',
      'Reduces inequality and gives every child a fair chance to succeed.',
      'Builds kindness, respect, and understanding for others.',
    ],
    examples: [
      'Free and compulsory primary school for every child.',
      'Safe classrooms with books, trained teachers, and clean water.',
      'Equal school access for girls, boys, and children with disabilities.',
      'Time to play, read stories, and explore art, music, and science.',
    ],
    sources: [
      {
        label: 'UNICEF — Convention on the Rights of the Child',
        url: 'https://www.unicef.org/child-rights-convention',
      },
      {
        label: 'OHCHR — UNCRC Articles 28 & 29',
        url: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-child',
      },
    ],
  },
  health: {
    id: 'health',
    title: 'Right to Health',
    accent: '#0d9488',
    bg: '#ccfbf1',
    article: 'UNCRC Article 24',
    definition:
      'Every child has the right to the best possible health. This includes good medical care, safe drinking water, healthy food, a clean environment, and information about how to stay well.',
    importance: [
      'Prevents serious illnesses through timely vaccines and checkups.',
      'Supports strong physical and brain growth during early childhood.',
      'Reduces preventable sickness caused by unsafe water or poor nutrition.',
      'Helps children feel energetic, happy, and ready to learn.',
    ],
    examples: [
      'Regular vaccinations and wellness visits with a doctor or nurse.',
      'Balanced daily meals with fruits, vegetables, grains, and protein.',
      'Clean drinking water and safe sanitation at home and school.',
      'Support for both physical health and emotional well-being.',
    ],
    sources: [
      {
        label: 'WHO — Child Health',
        url: 'https://www.who.int/health-topics/child-health',
      },
      {
        label: 'OHCHR — UNCRC Article 24',
        url: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-child',
      },
    ],
  },
  protection: {
    id: 'protection',
    title: 'Right to Protection',
    accent: '#4f46e5',
    bg: '#e0e7ff',
    article: 'UNCRC Articles 19, 32 & 34',
    definition:
      'Every child has the right to be kept safe from all forms of violence, abuse, neglect, harm, and unfair work. Adults and governments must protect children at home, in school, online, and in the community.',
    importance: [
      'Keeps children physically and emotionally safe every day.',
      'Protects childhood so kids can learn and play instead of doing harmful labor.',
      'Helps children trust adults and ask for help when something feels wrong.',
      'Builds safer families, schools, and neighborhoods for everyone.',
    ],
    examples: [
      'Protection from bullying, physical harm, and neglect.',
      'Laws that stop child labor and keep children in school.',
      'Online safety rules to protect children’s privacy and well-being.',
      'Emergency helplines such as Childline 1098 (India) for immediate support.',
    ],
    sources: [
      {
        label: 'UNICEF — Child Protection',
        url: 'https://www.unicef.org/protection',
      },
      {
        label: 'OHCHR — UNCRC Articles 19, 32 & 34',
        url: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-child',
      },
    ],
  },
  participation: {
    id: 'participation',
    title: 'Right to Participation',
    accent: '#d97706',
    bg: '#fef3c7',
    article: 'UNCRC Articles 12 & 13',
    definition:
      'Every child has the right to share their thoughts, feelings, and ideas freely. When adults make decisions that affect a child, they should listen to the child’s views and take them seriously.',
    importance: [
      'Helps children feel valued, respected, and confident.',
      'Teaches communication, teamwork, and responsible decision-making.',
      'Allows adults to better understand what children truly need.',
      'Prepares children to become caring and active members of society.',
    ],
    examples: [
      'Asking children how they feel during family or school discussions.',
      'Student councils, clubs, and classroom feedback boards.',
      'Freedom to express ideas through speaking, writing, or art.',
      'Listening to a child’s concerns safely and kindly.',
    ],
    sources: [
      {
        label: 'UNICEF — Child Participation',
        url: 'https://www.unicef.org/child-rights-convention/what-is-the-convention',
      },
      {
        label: 'OHCHR — UNCRC Articles 12 & 13',
        url: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-child',
      },
    ],
  },
};

export const rightsList = Object.values(childRightsData);
