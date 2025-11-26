export interface AppConfig {
  pageTitle: string;
  pageDescription: string;
  companyName: string;

  supportsChatInput: boolean;
  supportsVideoInput: boolean;
  supportsScreenShare: boolean;
  isPreConnectBufferEnabled: boolean;

  logo: string;
  startButtonText: string;
  accent?: string;
  logoDark?: string;
  accentDark?: string;

  // for LiveKit Cloud Sandbox
  sandboxId?: string;
  agentName?: string;
}

export const APP_CONFIG_DEFAULTS: AppConfig = {
  companyName: 'Uber for Business',
  pageTitle: 'Uber SDR Assistant | AI-Powered Sales Agent',
  pageDescription: 'Your intelligent sales development representative for Uber for Business. Get instant answers about pricing, features, and integrations.',

  supportsChatInput: true,
  supportsVideoInput: true,
  supportsScreenShare: false,
  isPreConnectBufferEnabled: true,

  logo: '/lk-logo.svg',
  accent: '#000000',
  logoDark: '/lk-logo-dark.svg',
  accentDark: '#ffffff',
  startButtonText: 'Start Conversation',

  // for LiveKit Cloud Sandbox
  sandboxId: undefined,
  agentName: undefined,
};
