// Every event that version 3 sends, and when. `npm run check:analytics` compares this list
// with the calls of track() and with ANALYTICS.md.
export const EVENTS = {
  section_view: 'A section was in the middle of the screen for 1 second, once each',
  section_time: 'The visitor leaves a section or the tab',
  project_view: 'A project was on the laptop for 1 second, once each',
  project_time: 'The visitor leaves that project or the tab',
  contact_from_header: 'Contact in the header is clicked',
  nav_click: 'Any other button that moves the page is clicked',
  education_card: 'An education card, or its command on the laptop, is clicked',
  education_details: 'The details of a school were open for 1 second, once each',
  folder_open: 'An own project is opened',
  project_link: 'A link of an own project is clicked',
  sticker_view: 'A sticker is clicked or pointed at for 1 second, once each',
  hobby_click: 'The phone with the hobbies is clicked',
  letter_typed: 'First typing in a blank of the letter, once each',
  letter_send_click: '"Send the letter" is pressed',
  letter_incomplete: 'It was pressed, but a blank was missing or wrong',
  letter_sent: 'The letter was accepted',
  letter_failed: 'The letter could not be sent',
  resume_open: 'The resume is opened',
  profile_open: 'GitHub, LinkedIn or LeetCode is opened',
  email_click: 'An email link is clicked',
};
