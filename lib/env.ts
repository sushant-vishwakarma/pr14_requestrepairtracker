function readPublicEnv(name: string, fallback: string) {
  const value = process.env[name];

  if (!value) {
    return fallback;
  }

  return value;
}

export const env = {
  appName: readPublicEnv("NEXT_PUBLIC_APP_NAME", "Repair Request Tracker")
};
