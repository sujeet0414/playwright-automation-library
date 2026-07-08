export interface LibraryConfigOptions {
  baseURL?: string;
  viewport?: { width: number; height: number };
  actionTimeout?: number;
  screenshot?: 'off' | 'on' | 'only-on-failure';
  video?: 'off' | 'on' | 'retain-on-failure';
}

export interface PlaywrightLibraryConfig {
  use?: Record<string, unknown>;
  timeout?: number;
  expect?: Record<string, unknown>;
  [key: string]: unknown;
}

export function registerConfig<T extends PlaywrightLibraryConfig>(
  config: T,
  options: LibraryConfigOptions = {}
): T {
  return {
    ...config,
    timeout: config.timeout ?? 30000,
    use: {
      ...(config.use ?? {}),
      baseURL: options.baseURL ?? (config.use?.baseURL as string | undefined),
      viewport: options.viewport ?? (config.use?.viewport as { width: number; height: number } | undefined) ?? {
        width: 1280,
        height: 720,
      },
      actionTimeout: options.actionTimeout ?? (config.use?.actionTimeout as number | undefined) ?? 10000,
      screenshot: options.screenshot ?? (config.use?.screenshot as 'off' | 'on' | 'only-on-failure' | undefined) ?? 'only-on-failure',
      video: options.video ?? (config.use?.video as 'off' | 'on' | 'retain-on-failure' | undefined) ?? 'retain-on-failure',
    },
  };
}
