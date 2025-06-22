// Define the Subject Option type
export type SubjectOption = {
  id: string;
  display: string;
  emailSubject: string;
};

// Define types for locale-specific subject options
export type LocalizedSubjectOptions = {
  [locale: string]: SubjectOption[];
};

// Define subject options for each supported locale
export const LOCALIZED_SUBJECT_OPTIONS: LocalizedSubjectOptions = {
  // English options
  en: [
    {
      id: "general",
      display: "General Inquiry",
      emailSubject: "General Inquiry about Camp Currie",
    },
    {
      id: "join",
      display: "Join Camp Currie",
      emailSubject: "Request to Join Camp Currie",
    },
    {
      id: "volunteer",
      display: "Volunteer Opportunities",
      emailSubject: "Volunteering at Camp Currie",
    },
    {
      id: "farm",
      display: "Farm Activities",
      emailSubject: "Inquiry about Farm Activities at Camp Currie",
    },
    {
      id: "animals",
      display: "Animal Care",
      emailSubject: "Question about Animal Care at Camp Currie",
    },
    { 
      id: "other", 
      display: "Other", 
      emailSubject: "Other Inquiry for Camp Currie" 
    },
  ],
  
  // German options
  de: [
    {
      id: "general",
      display: "Allgemeine Anfrage",
      emailSubject: "Allgemeine Anfrage zu Camp Currie",
    },
    {
      id: "join",
      display: "Mitglied werden",
      emailSubject: "Mitgliedschaftsanfrage für Camp Currie",
    },
    {
      id: "volunteer",
      display: "Freiwilligenarbeit",
      emailSubject: "Freiwilligenarbeit bei Camp Currie",
    },
    {
      id: "farm",
      display: "Bauernhof Aktivitäten",
      emailSubject: "Anfrage zu Bauernhof Aktivitäten im Camp Currie",
    },
    {
      id: "animals",
      display: "Tierpflege",
      emailSubject: "Anfrage zu Tierpflege im Camp Currie",
    },
    { 
      id: "other", 
      display: "Sonstiges", 
      emailSubject: "Sonstige Anfrage zu Camp Currie" 
    },
  ],
};

// Function to get subject options for a specific locale
export function getSubjectOptions(locale: string): SubjectOption[] {
  // Return options for the specified locale if available, fall back to English if not
  return LOCALIZED_SUBJECT_OPTIONS[locale] || LOCALIZED_SUBJECT_OPTIONS.en;
}

// For backward compatibility, export the English options as the default
export const SUBJECT_OPTIONS = LOCALIZED_SUBJECT_OPTIONS.en;