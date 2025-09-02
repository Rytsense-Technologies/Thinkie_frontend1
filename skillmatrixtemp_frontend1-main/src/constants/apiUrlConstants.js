export const AppUrl = {
  baseUrl: import.meta.env.VITE_BASE_URL,

  apiTokenHeaders: 'X-Entrepreneur-Key',

  // auth
  candidateLogin: '/entrepreneur/login',
  candidateConcurrent: '/entrepreneur/concurrent-login',
  candidateForgotPassword: '/entrepreneur/forgot-password',
  candidateResetPassword: '/entrepreneur/reset-password',
  candidateChangePassword: '/entrepreneur/change-password',
  candidateLogout: '/entrepreneur/logout',

  // assessment
  updateAssessmentAgree: '/entrepreneur/assessment/agreement',
  getAssessmentDomain: '/entrepreneur/domain',
  assessmentFinalSubmit: '/entrepreneur/assessment/final-submission',
  assessmentOffTab: '/entrepreneur/off-tab-tracking',
  assessmentQuestions: '/entrepreneur/exam-questions',
  assessmentSectionSubmit: '/entrepreneur/section-submission',
  savedAssessment:"entrepreneur/save-questions",

  // dashboard
  candidateInsight: '/entrepreneur/insight',
  sectionInsight: '/entrepreneur/section-insight',
  assessmentReport: '/entrepreneur/domain-report',

  // profile
  getProfileMaster: '/entrepreneur/profile-master',
  updateProfileLogo: '/entrepreneur/profile-logo-file',
  updateProfileDetails: '/entrepreneur/profile',
  getProfileImage: '/entrepreneur/profile-logo',

  //feedback
  getFeedback: '/entrepreneur/form-questions',
  submitFeedback: '/entrepreneur/form-questions',

  //report
  getReportField: '/masters-subtypes/68',
  postReportData: '/entrepreneur/add-bi-annual-entry',
  ReportDownload: '/entrepreneur/get-bi-annual-report',
};
