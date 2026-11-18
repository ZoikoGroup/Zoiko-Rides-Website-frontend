/**
 * Approved Rykko wording. Based on Doc 01 §08.2, Doc 04 §10.2 and Doc 10 WF-UI-01.
 * Keep all user-facing strings here so the business can review them in one place.
 */
export const COPY = {
  name: "Rykko",
  title: "Rykko",
  /** Header subtitle per Doc 10 ("Rykko · AI assistant"); "Safety" while in safety routing (Doc 01 WF-04). */
  subtitle: "AI assistant",
  subtitleSafety: "Safety",
  badgePublic: "Public",
  badgeSafety: "Safety",
  badgeOffline: "Fallback",
  badge: "AI assistant. Public Zoiko Rides information only.",
  welcomeHeading: "Hello, I'm Rykko.",
  welcomeLead: "I can explain ride services, driver signup, and how to get support.",
  welcomeAsk: "What would you like to do?",
  pageSuggestions: "Popular on this page",
  footerNote: "AI guidance • No booking or live fare claims here",
  // WF-04 footnote, in rider-facing words ("human routing and availability must be verified per market").
  safetyFootnote: "Support availability can vary by market.",
  offlineTitle: "Rykko is unavailable right now.",
  offlineBody:
    "You're offline, so only saved help topics can be answered. Safety Center and Help remain accessible.",
  offlineRetry: "Retry assistant",
  offlineHelp: "Use Help",
  safetyBannerTitle: "Need immediate assistance?",
  safetyBannerBody: "Use your phone's local emergency service.",
  safetyReportTitle: "Safety report",
  safetyReportBody: "Report a safety concern from the Safety Center so our safety team can review it.",
  minimizeHint: "Minimize (keeps your chat)",
  closeHint: "Close and end this chat",
  launcherLabel: "Open Rykko help",
  launcherHint: "Ask Rykko",
  closeLabel: "Close Rykko",
  minimizeLabel: "Minimize Rykko",
  restartLabel: "Start a new chat",
  historyLabel: "Chat history",
  historyEmpty: "No saved chats in this browser yet.",
  historyNote: "Chats are saved in this browser on this device until you clear them. They aren't stored by Zoiko Rides.",
  suggestionsLabel: "Suggested questions",
  historyClear: "Clear history",
  historyClearConfirm: "Delete all saved chats from this browser? This can't be undone.",
  historyClearYes: "Delete all",
  themeDark: "Switch to dark mode",
  themeLight: "Switch to light mode",
  menuLabel: "Menu",
  welcome: "Hello, I'm Rykko, the Zoiko Rides AI assistant. What can I help you with?",
  welcomeIntro:
    "Hi, I can explain how Zoiko Rides works for riders, drivers and businesses. I can't see or change any account.",
  welcomeFine: "AI assistant. Answers use public Zoiko Rides information only.",
  chooseTopic: "Choose a topic",
  welcomeBack: "Welcome back. Pick a topic below or type your question.",
  disclosure: "Please don't share passwords, one-time codes or payment details.",
  privacyLinkLabel: "Privacy and AI notice",
  tagline: "Zoiko Rides AI · Source-grounded · Safety first",
  composerPlaceholder: "Ask about Zoiko Rides...",
  clearInput: "Clear message",
  composerLabel: "Message Rykko",
  sendLabel: "Send message",
  menuChip: "Main menu",
  safetyButton: "Safety",
  safetyChip: "I need safety help",
  typing: "Rykko is typing",

  // Doc 02 safety answer card.
  safetyTitle: "Are you in immediate danger?",
  safetyLead: "Contact local emergency services now.",
  safetyBody: "Rykko cannot dispatch emergency responders.",
  topAnswer: "Top answer",
  safetyFollow: "For a safety concern after a trip, use the links below so our safety team can review it.",

  sensitiveTitle: "Please don't share that here",
  sensitiveBody:
    "It looks like your message contained a code or card number, so I've hidden it. Rykko will never ask for passwords, one-time codes or payment details.",

  fallbackTitle: "I don't have a confirmed answer to that",
  fallbackBody:
    "I only answer from Zoiko Rides' published information, and I couldn't find this there, so I won't guess. The Help Center or our support team can help.",
  fallbackRelated: "These topics are close to your question, though they may not answer it exactly:",
  clarify: "I found a few things that might help. Which one did you mean?",

  accountNotice:
    "I can't see your account or trips on the website. To check a specific ride, payment or refund, please use the Zoiko Rides app or contact support.",

  thanksReply: "You're welcome! Is there anything else I can help with?",
  greetingReply: "Hi there! What would you like to know about Zoiko Rides?",
  feedbackPrompt: "Was this helpful?",
  feedbackThanks: "Thanks for the feedback.",
  feedbackSorry: "Sorry about that. These pages may help, or you can contact support.",
  helpful: "Helpful",
  notHelpful: "Not helpful",

  maxLengthNotice: "Messages are limited to 300 characters.",
} as const;

export const MAX_MESSAGE_LENGTH = 300;
