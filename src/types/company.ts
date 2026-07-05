export type CompanyStat = {
  label: string;
  value: string;
  context?: string;
};

export type TeamMember = {
  name: string;
  role: string;
};

export type Review = {
  name: string;
  role?: string;
  quote: string;
};

export type CompanyProfile = {
  name: string;
  tagline: string;
  positioning: string;
  mission: string;
  values: string[];
  services: string[];
  clients: string[];
  stats: CompanyStat[];
  team: TeamMember[];
  reviews: {
    rating: string;
    reviewers: Review[];
  };
  contact: {
    phone: string;
    email: string;
    website: string;
  };
};
