# MMT Change Log

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added

- Login page created @Moorthi
- new image added to image constant @Moorthi
- forgot password page created @Moorthi
- reset password page created @Moorthi
- Dashboard header content added @Lokesh
- Profile Setting button added some theme and select languages ui @Lokesh
- Dashboard page created @Lokesh
- Assessment page UI @Moorthi
- Customize Theme and Alert Popup @Moorthi
- Off-page tracking added @Moorthi
- Created 404 page not found @Hemrishi
- Created app error page @Hemrishi
- Created Connection error page @Hemrishi
- Created Session expired page @Hemrishi
- Candidate profileDetails form Ui and Validation @Lokesh
- Report Preview and download Dialog add @Lokesh
- Assessment note ui page @Lokesh
- Error - Data not found - Loading page ui @Lokesh
- Stages view more details layout and pages ui @Lokesh
- candidate details form changes @Lokesh
- Dashboard activity ui design @Moorthi
- Process Tracking Page Ui @Lokesh
- Assessment page Validation and Code Optimize @Moorthi
- UI Enhancement @Moorthi
- API integration @Moorthi
- Translation Added @Moorthi
- assessment bug fixing @Moorthi
- assessment Score Report @Moorthi
- assessment feedback @Moorthi
- UI Enhancement @Moorthi
- created Report results, reportTableData, AddReportComment,submitReportconfirmation components @praveen
- added Tooltip to report field @praveen
- added pasue functionality in assessment @praveen
- added back option in profile form @praveen
- added change password validation for the old password should not match the new password @Hemrishi
- added window reload comment in app.jsx file @praveen
- add dashboard banner sentence's translation words in lang folder @praveen
- added sector name in activity box @praveen
- disbaled sector name in profile update form @praveen
- case study question added @Moorthi
- added translation words for beginner,intermediate and advanced in assessment chart file @praveen
- profile image and company logo upload function added with jpeg/png validation in candidate form @praveen
- added new word(test ends on) with translation in myactivity part in dashboard @praveen
- added information in malay for each field description in bi-annual report page @praveen

### Changed

- Login page layout changes @Moorthi
- UI Enhancement @
- Assessment details and sectionstage details updated with api keys @praveen
- updated pictorial and casestudy question api integration @praveen
- update profile update with drag and drop for profileimage and company logo @praveen
- Updated api keys in assessment, report and removed json data @praveen
- added i18 language as dependency in all GET api call @praveen
- Created condition to render report data in results index @praveen
- Replaced accesstoken key with accessKey @praveen
- updated warning word with Alert in lang file @praveen
- updated base url path in assessment @praveen
- display existing comment in the report field and making buttons with contained variant in report page @praveen
- overall score chart removed and individual domain chart updated in assesmentresults and assessmentchart file @praveen
- added scorereport button in review result page @praveen
- updated view report to score report in translation @praveen
- updatede pause assessment with single domain to pause at a time @praveen
- updated score with rawscore and totalscore with totalraw score in assessmentresult page @praveen
- removed commented code in assessmentchart file @praveen
- updated author name as ncer malaysia in config.json file @praveen
- removed onclose function in dialog boxes in submitreport,apperror,apperror,assesment result,add reportcomment,profile index,assessment test,settings menu,change password, assessment agree files @praveen
- updated assessment chart with legend to show details @praveen
- Update assessment date format in dashboard assessment card and in assessment index file @praveen
- Updated activity track tooltip in dashboard to show only when cursor is hovered @praveen
- updated header options in assessment with only theme switch and close session and removed language change option there @praveen
- added language change option in domain listing in assessment page @praveen
- updated assessment test page to sho loader while processing request @praveen
- updated assessment test page to exit full screen while cliking on dashbaord button @praveen
- updated report performance calculation formula to round off answers upto 2 decimal points @praveen
- updated date format function in formatdate file @praveen
- updated comapare date function in assessment index and dashboard assessment card @praveen
- added accesstoken as dependency in appcontext @praveen
- updated countdown function with new date format @praveen
- removed unused code in assessment agree file @praveen
- Updated assessment chart styling to reduce the gap between three stage in assessment chart @praveen
- added new words in malay and english for the words present in settingsmenu,candidatescorechart,welcome banner,assessment chart,review result and assessment result @praveen
- replaced startedat word with test active on in dashboard activity part and added respective word in translation file @praveen
- updated assessmen tp preview to show subquestions status in assessment in assessment preview @praveen
- spacebar,tab,enter as nagvigation keys disbled in case study questions @praveen
- updated supported file translation words in english and malay @praveen
- updated biannual report page with new state to avoid page refresh after submitting the data @praveen
- messages key updated in candidateresult index file for stagetypeID 71
- changed assessment details by adding test starts on and test ends on timer in my activity @praveen
- added close popup function when api call fails in getting feedback survey form and download assessment report file @praveen
- made company name entered to be in caps in edit companyname in candidate form @praveen
- options layout changed in assessment @praveen

### Fixed

- Track stages bug fix @Moorthi
- Fixed validation bugs in changepassword and reset password @praveen
- fixed paused question not rendering bug in assessment test file @praveen
- fixed tooltip not displaying definition in report table @praveen
- fixed tooltip display in intial rendering in dashbaord activity @praveen
- comment not opening while edit is in report enabled fixed by adding condition in comment button @praven
- data autoclear bug fixed in report page @praveen
- task completed value showing Nan% bug fixed at welcomebanner in dashboard @praveen
- feedback survey form visible for every user bug fixed @praveen
- score report not generating in malay bug fixed by adding i18n @praveen
- In dashbaord end date alignment affected in malay language bug fixed @praveen
- Words exceeding maximum limit in the case study question bug fixed @praveen
- HTML Tag showing along with content in the created question fixed @Hemrishi
- Condition added to display timer in the assessment @Hemrishi
- Added Malay language translation for the test completion tooltip status @Hemrishi
- Update popup title with translation in reportresult, assessmentTest, assessmentCard, forgotPassword, assessmentfeedback files @praveen
- end date timer running without having assessment on - bug fixed @praveen

### Removed

- Sample Content
- Removed console log statements in personal step, additional step, reportResult files @praveen

## [1.0.0] - 2024-06-17

### Added

- Sample Content

### Changed

- Sample Content

### Fixed

- Sample Content

### Removed

- Sample Content
