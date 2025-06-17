export interface JoinPageData {
  title: string;
  subTitle: string;
  headerImage: string;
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

interface JoinOptionsSection {
  title: string;
  infoCards: InfoCards[];
}

export interface InfoCards {
  title: string;
  description: string;
  descriptionBulletlist: string[];
  href?: string;
}

interface JoinProcessSection {
  title: string;
  steps: JoinProcessSteps[];
}

export interface JoinProcessSteps {
  stepNumber: number;
  title: string;
  description: string;
}
