export interface JoinPageData {
  title: string;
  subTitle: string;
  descriptionSection: DescriptionSection;
  joinOptionsSection: JoinOptionsSection;
  joinProcessSection: JoinProcessSection;
  callToActionText: string;
  callToActionButton: string;
  callToActionHref: string;
}

export interface DescriptionSection {
  title: string;
  description: string;
  image: string;
}

export interface JoinOptionsSection {
  title: string;
  infoCards: InfoCards[];
}

export interface InfoCards {
  title: string;
  description: string;
  descriptionBulletlist: string[];
  href?: string;
}

export interface JoinProcessSection {
  title: string;
  steps: JoinProcessSteps[];
}

export interface JoinProcessSteps {
  stepNumber: number;
  title: string;
  description: string;
}
