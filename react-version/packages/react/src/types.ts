export interface IntastellarUser {
  name: {
    first: string;
    last: string;
  };
  email: string;
  image: string;
  phone?: string;
  birthday?: string;
}

export interface IntastellarAccount {
  user: IntastellarUser;
  token: string;
  /**
   * Long-lived refresh token. Only issued to apps (Entry=reactauth, see the
   * React Native SDK); the web popup flow does not return one.
   */
  refreshToken?: string;
}

export interface IntastellarTheme {
  theme?: 'light' | 'dark';
  scopes?: string;
  picker?: 'popup' | 'button';
  appName?: string;
}

export interface IntastellarConfig {
  appName: string;
  clientId: string;
  loginUri?: string;
  type?: 'signin' | 'signup';
  loginCallback?: (account: IntastellarAccount) => void;
  scopes?: string;
}

export class IntastellarError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'IntastellarError';
  }
}
