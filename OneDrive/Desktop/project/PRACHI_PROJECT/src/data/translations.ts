import { LanguageCode } from '../types';

export interface TranslationBundle {
  brandTitle: string;
  brandSubtitle: string;
  navEligibility: string;
  navSchemes: string;
  navDocuments: string;
  navTracking: string;
  workerLogin: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  checkerTitle: string;
  checkerSubtitle: string;
  updateSchemesBtn: string;
  recommendedTitle: string;
  filterAll: string;
  filterPension: string;
  filterInsurance: string;
  viewDocsApply: string;
  docChecklistTitle: string;
  docChecklistSubtitle: string;
  trackingTitle: string;
  trackingSubtitle: string;
  trackBtn: string;
  needHelpTitle: string;
  footerCopy: string;
  backToSchemes: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    brandTitle: 'Gov Scheme Assistant',
    brandSubtitle: 'Public Welfare Scheme Finder',
    navEligibility: 'Eligibility Checker',
    navSchemes: 'Schemes',
    navDocuments: 'Document Checklist',
    navTracking: 'Track Application',
    workerLogin: 'Worker Login',
    heroBadge: 'For Unorganized-Sector Workers Across India',
    heroTitle: 'Find government insurance and pension schemes you qualify for.',
    heroSubtitle:
      'One simple portal for construction workers, street vendors, daily-wage labourers, agricultural workers, and domestic staff. Check eligibility in seconds, prepare your documents, and apply safely on official portals.',
    heroCtaPrimary: 'Check My Eligibility',
    heroCtaSecondary: 'Prepare Document Checklist',
    step1Title: 'Enter Basic Details',
    step1Desc:
      'Share your age, occupation, monthly income, and state—no complex paperwork needed.',
    step2Title: 'See Matching Schemes',
    step2Desc:
      'Compare pension amounts, insurance cover, and exact monthly contributions in plain language.',
    step3Title: 'Prepare & Apply Safely',
    step3Desc:
      'Check off required documents and follow guided steps to the official government portal.',
    checkerTitle: 'Personalized Eligibility Checker',
    checkerSubtitle:
      'Update your details below to filter government insurance and pension schemes tailored to your profile.',
    updateSchemesBtn: 'Update Eligible Schemes',
    recommendedTitle: 'Recommended Welfare Schemes',
    filterAll: 'All Eligible',
    filterPension: 'Pension',
    filterInsurance: 'Insurance',
    viewDocsApply: 'View Documents & Apply',
    docChecklistTitle: 'Document Preparation Checklist',
    docChecklistSubtitle:
      'Check off the documents you have ready before visiting the portal or CSC centre.',
    trackingTitle: 'Application Guidance & Tracking',
    trackingSubtitle: 'Track an existing enrolment reference or follow official portal steps.',
    trackBtn: 'Track',
    needHelpTitle: 'Need in-person help?',
    footerCopy:
      'Gov Scheme Assistant helps unorganized-sector workers check eligibility and prepare documents. Final enrolment takes place on official Government of India portals.',
    backToSchemes: 'Back to Recommended Schemes',
  },
  kn: {
    brandTitle: 'ಸರ್ಕಾರಿ ಯೋಜನೆ ಸಹಾಯಕ',
    brandSubtitle: 'ಸಾರ್ವಜನಿಕ ಕಲ್ಯಾಣ ಯೋಜನೆ ಹುಡುಕುವಿಕೆ',
    navEligibility: 'ಅರ್ಹತೆ ಪರಿಶೀಲನೆ',
    navSchemes: 'ಯೋಜನೆಗಳು',
    navDocuments: 'ದಾಖಲೆ ಪಟ್ಟಿ',
    navTracking: 'ಅರ್ಜಿ ಟ್ರ್ಯಾಕ್',
    workerLogin: 'ಕಾರ್ಮಿಕ ಲಾಗಿನ್',
    heroBadge: 'ಭಾರತದಾದ್ಯಂತ ಅಸಂಘಟಿತ ವಲಯದ ಕಾರ್ಮಿಕರಿಗಾಗಿ',
    heroTitle: 'ನೀವು ಅರ್ಹರಾಗಿರುವ ಸರ್ಕಾರಿ ವಿಮೆ ಮತ್ತು ಪಿಂಚಣಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ.',
    heroSubtitle:
      'ಕಟ್ಟಡ ಕಾರ್ಮಿಕರು, ಬೀದಿ ವ್ಯಾಪಾರಿಗಳು, ದಿನಗೂಲಿ ನೌಕರರು, ಕೃಷಿ ಮತ್ತು ಗೃಹ ಕಾರ್ಮಿಕರಿಗೆ ಒಂದೇ ಸರಳ ವೇದಿಕೆ. ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ, ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
    heroCtaPrimary: 'ನನ್ನ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
    heroCtaSecondary: 'ದಾಖಲೆ ಪಟ್ಟಿ ನೋಡಿ',
    step1Title: 'ಮೂಲ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ',
    step1Desc:
      'ನಿಮ್ಮ ವಯಸ್ಸು, ವೃತ್ತಿ, ತಿಂಗಳ ಆದಾಯ ಮತ್ತು ರಾಜ್ಯವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ—ಸಂಕೀರ್ಣ ಕಾಗದಪತ್ರ ಬೇಡ.',
    step2Title: 'ಹೊಂದಾಣಿಕೆಯ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ',
    step2Desc:
      'ಪಿಂಚಣಿ ಮೊತ್ತ, ವಿಮಾ ರಕ್ಷಣೆ ಮತ್ತು ನಿಖರ ಮಾಸಿಕ ಪಾವತಿಗಳನ್ನು ಸರಳ ಭಾಷೆಯಲ್ಲಿ ಹೋಲಿಕೆ ಮಾಡಿ.',
    step3Title: 'ಸಿದ್ಧಪಡಿಸಿ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    step3Desc:
      'ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಗುರುತಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ.',
    checkerTitle: 'ವೈಯಕ್ತಿಕ ಅರ್ಹತೆ ಪರಿಶೀಲಕ',
    checkerSubtitle:
      'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಸೂಕ್ತವಾದ ಸರ್ಕಾರಿ ವಿಮೆ ಮತ್ತು ಪಿಂಚಣಿ ಯೋಜನೆಗಳನ್ನು ನೋಡಲು ಕೆಳಗಿನ ವಿವರಗಳನ್ನು ನವೀಕರಿಸಿ.',
    updateSchemesBtn: 'ಅರ್ಹ ಯೋಜನೆಗಳನ್ನು ನವೀಕರಿಸಿ',
    recommendedTitle: 'ಶಿಫಾರಸು ಮಾಡಿದ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು',
    filterAll: 'ಎಲ್ಲಾ ಅರ್ಹ',
    filterPension: 'ಪಿಂಚಣಿ',
    filterInsurance: 'ವಿಮೆ',
    viewDocsApply: 'ದಾಖಲೆಗಳು ಮತ್ತು ಅರ್ಜಿ ನೋಡಿ',
    docChecklistTitle: 'ದಾಖಲೆ ಸಿದ್ಧತೆ ಪಟ್ಟಿ',
    docChecklistSubtitle:
      'ಪೋರ್ಟಲ್ ಅಥವಾ CSC ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡುವ ಮೊದಲು ಸಿದ್ಧವಿರುವ ದಾಖಲೆಗಳನ್ನು ಗುರುತಿಸಿ.',
    trackingTitle: 'ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್',
    trackingSubtitle: 'ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ನೋಂದಣಿ ಸಂಖ್ಯೆಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಅಥವಾ ಅಧಿಕೃತ ಹಂತಗಳನ್ನು ನೋಡಿ.',
    trackBtn: 'ಟ್ರ್ಯಾಕ್',
    needHelpTitle: 'ನೇರ ಸಹಾಯ ಬೇಕೇ?',
    footerCopy:
      'ಸರ್ಕಾರಿ ಯೋಜನೆ ಸಹಾಯಕವು ಅಸಂಘಟಿತ ವಲಯದ ಕಾರ್ಮಿಕರಿಗೆ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಲು ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಅಂತಿಮ ನೋಂದಣಿ ಅಧಿಕೃತ ಭಾರತ ಸರ್ಕಾರದ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ನಡೆಯುತ್ತದೆ.',
    backToSchemes: 'ಶಿಫಾರಸು ಮಾಡಿದ ಯೋಜನೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ',
  },
  hi: {
    brandTitle: 'सरकारी योजना सहायक',
    brandSubtitle: 'जन कल्याण योजना खोजकर्ता',
    navEligibility: 'पात्रता जांच',
    navSchemes: 'योजनाएं',
    navDocuments: 'दस्तावेज़ सूची',
    navTracking: 'आवेदन ट्रैक करें',
    workerLogin: 'श्रमिक लॉगिन',
    heroBadge: 'पूरे भारत के असंगठित क्षेत्र के श्रमिकों के लिए',
    heroTitle: 'उन सरकारी बीमा और पेंशन योजनाओं को खोजें जिनके आप पात्र हैं।',
    heroSubtitle:
      'निर्माण श्रमिकों, रेहड़ी-पटरी वालों, दिहाड़ी मजदूरों, कृषि और घरेलू कामगारों के लिए एक सरल पोर्टल। अपनी पात्रता जांचें, दस्तावेज़ तैयार करें और आधिकारिक पोर्टल पर सुरक्षित आवेदन करें।',
    heroCtaPrimary: 'मेरी पात्रता जांचें',
    heroCtaSecondary: 'दस्तावेज़ सूची देखें',
    step1Title: 'बुनियादी विवरण दर्ज करें',
    step1Desc: 'अपनी उम्र, पेशा, मासिक आय और राज्य बताएं—किसी जटिल कागज़ी कार्रवाई की ज़रूरत नहीं।',
    step2Title: 'उपयुक्त योजनाएं देखें',
    step2Desc: 'पेंशन राशि, बीमा कवर और सटीक मासिक अंशदान की आसान भाषा में तुलना करें।',
    step3Title: 'तैयारी करें और सुरक्षित आवेदन करें',
    step3Desc: 'आवश्यक दस्तावेज़ जांचें और आधिकारिक सरकारी पोर्टल के चरणों का पालन करें।',
    checkerTitle: 'व्यक्तिगत पात्रता जांचकर्ता',
    checkerSubtitle:
      'अपनी प्रोफ़ाइल के अनुसार सरकारी बीमा और पेंशन योजनाओं को देखने के लिए नीचे विवरण अपडेट करें।',
    updateSchemesBtn: 'पात्र योजनाएं अपडेट करें',
    recommendedTitle: 'अनुशंसित कल्याण योजनाएं',
    filterAll: 'सभी पात्र',
    filterPension: 'पेंशन',
    filterInsurance: 'बीमा',
    viewDocsApply: 'दस्तावेज़ देखें और आवेदन करें',
    docChecklistTitle: 'दस्तावेज़ तैयारी सूची',
    docChecklistSubtitle:
      'पोर्टल या CSC केंद्र जाने से पहले अपने तैयार दस्तावेज़ों पर निशान लगाएं।',
    trackingTitle: 'आवेदन मार्गदर्शन और ट्रैकिंग',
    trackingSubtitle: 'मौजूदा पंजीकरण संदर्भ ट्रैक करें या आधिकारिक पोर्टल चरण देखें।',
    trackBtn: 'ट्रैक करें',
    needHelpTitle: 'सीधी सहायता चाहिए?',
    footerCopy:
      'सरकारी योजना सहायक असंगठित क्षेत्र के श्रमिकों को पात्रता जांचने और दस्तावेज़ तैयार करने में मदद करता है। अंतिम पंजीकरण भारत सरकार के आधिकारिक पोर्टल पर होता है।',
    backToSchemes: 'अनुशंसित योजनाओं पर वापस जाएं',
  },
};
