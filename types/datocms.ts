import type { ItemTypeDefinition } from '@datocms/cma-client';

type EnvironmentSettings = {
  locales: 'sv';
};

export type About = ItemTypeDefinition<
  EnvironmentSettings,
  'Tk_kqzU2Q5OwRoMx9kC44Q',
  {
    title: {
      type: 'string';
    };
    intro: {
      type: 'structured_text';
    };
    content: {
      type: 'structured_text';
      blocks: PeopleCollectionBlock | ButtonBlock;
    };
    slug: {
      type: 'slug';
    };
    position: {
      type: 'integer';
    };
  }
>;
export const About = {
  ID: 'Tk_kqzU2Q5OwRoMx9kC44Q',
  REF: { type: 'item_type', id: 'Tk_kqzU2Q5OwRoMx9kC44Q' },
} as const;

export type ButtonBlock = ItemTypeDefinition<
  EnvironmentSettings,
  'bgXu9EBhTP-qMCvIplUqLQ',
  {
    text: {
      type: 'string';
    };
    url: {
      type: 'string';
    };
  }
>;
export const ButtonBlock = {
  ID: 'bgXu9EBhTP-qMCvIplUqLQ',
  REF: { type: 'item_type', id: 'bgXu9EBhTP-qMCvIplUqLQ' },
} as const;

export type ContactPage = ItemTypeDefinition<
  EnvironmentSettings,
  'nuBbyAoJT7eOY6M3Rah5lQ',
  {
    title: {
      type: 'string';
    };
    intro: {
      type: 'structured_text';
    };
    staff: {
      type: 'links';
    };
    slug: {
      type: 'slug';
    };
  }
>;
export const ContactPage = {
  ID: 'nuBbyAoJT7eOY6M3Rah5lQ',
  REF: { type: 'item_type', id: 'nuBbyAoJT7eOY6M3Rah5lQ' },
} as const;

export type ExternalLink = ItemTypeDefinition<
  EnvironmentSettings,
  'LQg2HUgCS3qwZa7GrkkBCw',
  {
    title: {
      type: 'string';
    };
    url: {
      type: 'string';
    };
  }
>;
export const ExternalLink = {
  ID: 'LQg2HUgCS3qwZa7GrkkBCw',
  REF: { type: 'item_type', id: 'LQg2HUgCS3qwZa7GrkkBCw' },
} as const;

export type ImageBlock = ItemTypeDefinition<
  EnvironmentSettings,
  'GRlp447QSxCZIjFd7fH7Eg',
  {
    image: {
      type: 'file';
    };
    layout: {
      type: 'string';
    };
  }
>;
export const ImageBlock = {
  ID: 'GRlp447QSxCZIjFd7fH7Eg',
  REF: { type: 'item_type', id: 'GRlp447QSxCZIjFd7fH7Eg' },
} as const;

export type InternalLink = ItemTypeDefinition<
  EnvironmentSettings,
  'DVAbGdKkTw6vW4RurwDXdA',
  {
    title: {
      type: 'string';
    };
    link: {
      type: 'link';
    };
  }
>;
export const InternalLink = {
  ID: 'DVAbGdKkTw6vW4RurwDXdA',
  REF: { type: 'item_type', id: 'DVAbGdKkTw6vW4RurwDXdA' },
} as const;

export type Mail = ItemTypeDefinition<
  EnvironmentSettings,
  'RNxONsCuS0Ku0bG_ciakkw',
  {
    confirmation: {
      type: 'text';
    };
    welcome: {
      type: 'text';
    };
  }
>;
export const Mail = {
  ID: 'RNxONsCuS0Ku0bG_ciakkw',
  REF: { type: 'item_type', id: 'RNxONsCuS0Ku0bG_ciakkw' },
} as const;

export type Member = ItemTypeDefinition<
  EnvironmentSettings,
  'oXoE2rZMR_StFhd-ndttrg',
  {
    organization: {
      type: 'string';
    };
    organization_no: {
      type: 'string';
    };
    contact: {
      type: 'string';
    };
    email: {
      type: 'string';
    };
    invoice_address: {
      type: 'text';
    };
    level: {
      type: 'link';
    };
    approved: {
      type: 'boolean';
    };
  }
>;
export const Member = {
  ID: 'oXoE2rZMR_StFhd-ndttrg',
  REF: { type: 'item_type', id: 'oXoE2rZMR_StFhd-ndttrg' },
} as const;

export type MemberLevel = ItemTypeDefinition<
  EnvironmentSettings,
  'tmCU3efsQU6PTd2P0Z24DQ',
  {
    level: {
      type: 'string';
    };
    turnover_min: {
      type: 'integer';
    };
    turnover_max: {
      type: 'integer';
    };
  }
>;
export const MemberLevel = {
  ID: 'tmCU3efsQU6PTd2P0Z24DQ',
  REF: { type: 'item_type', id: 'tmCU3efsQU6PTd2P0Z24DQ' },
} as const;

export type MemberPage = ItemTypeDefinition<
  EnvironmentSettings,
  'tHz0DQHDSpGYJuuMog-JKQ',
  {
    title: {
      type: 'string';
    };
    intro: {
      type: 'structured_text';
    };
    content: {
      type: 'structured_text';
    };
    slug: {
      type: 'slug';
    };
  }
>;
export const MemberPage = {
  ID: 'tHz0DQHDSpGYJuuMog-JKQ',
  REF: { type: 'item_type', id: 'tHz0DQHDSpGYJuuMog-JKQ' },
} as const;

export type News = ItemTypeDefinition<
  EnvironmentSettings,
  '1JHmUScxSgWKS4y0XdblxA',
  {
    title: {
      type: 'string';
    };
    category: {
      type: 'link';
    };
    image: {
      type: 'file';
    };
    intro: {
      type: 'structured_text';
    };
    content: {
      type: 'structured_text';
      blocks: ImageBlock | ButtonBlock;
    };
    extended: {
      type: 'boolean';
    };
    two_columns: {
      type: 'boolean';
    };
    external_url: {
      type: 'string';
    };
    link: {
      type: 'link';
    };
    slug: {
      type: 'slug';
    };
    position: {
      type: 'integer';
    };
  }
>;
export const News = {
  ID: '1JHmUScxSgWKS4y0XdblxA',
  REF: { type: 'item_type', id: '1JHmUScxSgWKS4y0XdblxA' },
} as const;

export type NewsCategory = ItemTypeDefinition<
  EnvironmentSettings,
  'W8nj9_giRWKsU3LMlqra8w',
  {
    title: {
      type: 'string';
    };
  }
>;
export const NewsCategory = {
  ID: 'W8nj9_giRWKsU3LMlqra8w',
  REF: { type: 'item_type', id: 'W8nj9_giRWKsU3LMlqra8w' },
} as const;

export type NewsletterBlock = ItemTypeDefinition<
  EnvironmentSettings,
  'vvgegNqSSWC3xbAfAFw-jQ',
  {
    title: {
      type: 'string';
    };
  }
>;
export const NewsletterBlock = {
  ID: 'vvgegNqSSWC3xbAfAFw-jQ',
  REF: { type: 'item_type', id: 'vvgegNqSSWC3xbAfAFw-jQ' },
} as const;

export type NoticeBlock = ItemTypeDefinition<
  EnvironmentSettings,
  'FG2h367aRSaJnRLk2YRadg',
  {
    category: {
      type: 'string';
    };
    date: {
      type: 'date';
    };
    headline: {
      type: 'string';
    };
    text: {
      type: 'string';
    };
    image: {
      type: 'file';
    };
    link: {
      type: 'link';
    };
  }
>;
export const NoticeBlock = {
  ID: 'FG2h367aRSaJnRLk2YRadg',
  REF: { type: 'item_type', id: 'FG2h367aRSaJnRLk2YRadg' },
} as const;

export type PeopleCollectionBlock = ItemTypeDefinition<
  EnvironmentSettings,
  'TSFLYz62Rw6YUGUTRikXLQ',
  {
    people: {
      type: 'links';
    };
  }
>;
export const PeopleCollectionBlock = {
  ID: 'TSFLYz62Rw6YUGUTRikXLQ',
  REF: { type: 'item_type', id: 'TSFLYz62Rw6YUGUTRikXLQ' },
} as const;

export type Politic = ItemTypeDefinition<
  EnvironmentSettings,
  'm_UxXQ8aTHu94Kyq3ypYCg',
  {
    title: {
      type: 'string';
    };
    category: {
      type: 'link';
    };
    image: {
      type: 'file';
    };
    intro: {
      type: 'structured_text';
    };
    content: {
      type: 'structured_text';
      blocks: ImageBlock | VideoBlock | ButtonBlock;
    };
    slug: {
      type: 'slug';
    };
    position: {
      type: 'integer';
    };
  }
>;
export const Politic = {
  ID: 'm_UxXQ8aTHu94Kyq3ypYCg',
  REF: { type: 'item_type', id: 'm_UxXQ8aTHu94Kyq3ypYCg' },
} as const;

export type PoliticCategory = ItemTypeDefinition<
  EnvironmentSettings,
  'OXlYbdIZSLSWJ1kcpf-E5w',
  {
    title: {
      type: 'string';
    };
    title_plural: {
      type: 'string';
    };
    slug: {
      type: 'slug';
    };
    position: {
      type: 'integer';
    };
  }
>;
export const PoliticCategory = {
  ID: 'OXlYbdIZSLSWJ1kcpf-E5w',
  REF: { type: 'item_type', id: 'OXlYbdIZSLSWJ1kcpf-E5w' },
} as const;

export type Resource = ItemTypeDefinition<
  EnvironmentSettings,
  'BL1E_zNnShedNuS05BupCw',
  {
    title: {
      type: 'string';
    };
    subtitle: {
      type: 'string';
    };
    author: {
      type: 'string';
    };
    publisher: {
      type: 'string';
    };
    category: {
      type: 'link';
    };
    theme: {
      type: 'links';
    };
    summary: {
      type: 'structured_text';
    };
    link: {
      type: 'link';
    };
    position: {
      type: 'integer';
    };
  }
>;
export const Resource = {
  ID: 'BL1E_zNnShedNuS05BupCw',
  REF: { type: 'item_type', id: 'BL1E_zNnShedNuS05BupCw' },
} as const;

export type ResourceCategory = ItemTypeDefinition<
  EnvironmentSettings,
  'LfiJ9-hMQ62usrP7gy16Rg',
  {
    title: {
      type: 'string';
    };
  }
>;
export const ResourceCategory = {
  ID: 'LfiJ9-hMQ62usrP7gy16Rg',
  REF: { type: 'item_type', id: 'LfiJ9-hMQ62usrP7gy16Rg' },
} as const;

export type ResourceTheme = ItemTypeDefinition<
  EnvironmentSettings,
  'WHFM5akVRTCk9YK2s8xAKA',
  {
    title: {
      type: 'string';
    };
  }
>;
export const ResourceTheme = {
  ID: 'WHFM5akVRTCk9YK2s8xAKA',
  REF: { type: 'item_type', id: 'WHFM5akVRTCk9YK2s8xAKA' },
} as const;

export type Staff = ItemTypeDefinition<
  EnvironmentSettings,
  'TrJsS0sCQMWF9J85u4JAUA',
  {
    name: {
      type: 'string';
    };
    image: {
      type: 'file';
    };
    description: {
      type: 'string';
    };
    email: {
      type: 'string';
    };
  }
>;
export const Staff = {
  ID: 'TrJsS0sCQMWF9J85u4JAUA',
  REF: { type: 'item_type', id: 'TrJsS0sCQMWF9J85u4JAUA' },
} as const;

export type Start = ItemTypeDefinition<
  EnvironmentSettings,
  'Itd9PjQTSriR7XFATIRCJA',
  {
    content: {
      type: 'rich_text';
      blocks: TextBlock | NewsletterBlock | StartPoliticBlock;
    };
    small_column: {
      type: 'rich_text';
      blocks: NoticeBlock;
    };
  }
>;
export const Start = {
  ID: 'Itd9PjQTSriR7XFATIRCJA',
  REF: { type: 'item_type', id: 'Itd9PjQTSriR7XFATIRCJA' },
} as const;

export type StartPoliticBlock = ItemTypeDefinition<
  EnvironmentSettings,
  '5lnj11HzSeK70PPZyUiXIA',
  {
    record: {
      type: 'link';
    };
    layout: {
      type: 'string';
    };
  }
>;
export const StartPoliticBlock = {
  ID: '5lnj11HzSeK70PPZyUiXIA',
  REF: { type: 'item_type', id: '5lnj11HzSeK70PPZyUiXIA' },
} as const;

export type TextBlock = ItemTypeDefinition<
  EnvironmentSettings,
  'Z2SWf6JGRZK8rqGsaj-Rfg',
  {
    headline: {
      type: 'string';
    };
    text: {
      type: 'string';
    };
    image: {
      type: 'file';
    };
    link: {
      type: 'link';
    };
  }
>;
export const TextBlock = {
  ID: 'Z2SWf6JGRZK8rqGsaj-Rfg',
  REF: { type: 'item_type', id: 'Z2SWf6JGRZK8rqGsaj-Rfg' },
} as const;

export type Toolbox = ItemTypeDefinition<
  EnvironmentSettings,
  'Qo0M1DtvRiiPY1QOIPRKXw',
  {
    title: {
      type: 'string';
    };
    image: {
      type: 'file';
    };
    intro: {
      type: 'structured_text';
    };
    content: {
      type: 'structured_text';
      blocks: ImageBlock | ButtonBlock;
    };
    slug: {
      type: 'slug';
    };
  }
>;
export const Toolbox = {
  ID: 'Qo0M1DtvRiiPY1QOIPRKXw',
  REF: { type: 'item_type', id: 'Qo0M1DtvRiiPY1QOIPRKXw' },
} as const;

export type VideoBlock = ItemTypeDefinition<
  EnvironmentSettings,
  'O82KiFgtR3K2CAeOAWDfWg',
  {
    video: {
      type: 'video';
    };
  }
>;
export const VideoBlock = {
  ID: 'O82KiFgtR3K2CAeOAWDfWg',
  REF: { type: 'item_type', id: 'O82KiFgtR3K2CAeOAWDfWg' },
} as const;

export type AnyBlock =
  | ButtonBlock
  | ImageBlock
  | NewsletterBlock
  | NoticeBlock
  | PeopleCollectionBlock
  | StartPoliticBlock
  | TextBlock
  | VideoBlock;
export type AnyModel =
  | About
  | ContactPage
  | ExternalLink
  | InternalLink
  | Mail
  | Member
  | MemberLevel
  | MemberPage
  | News
  | NewsCategory
  | Politic
  | PoliticCategory
  | Resource
  | ResourceCategory
  | ResourceTheme
  | Staff
  | Start
  | Toolbox;
export type AnyBlockOrModel = AnyBlock | AnyModel;
