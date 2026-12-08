export const siteContactEmail = "raduzhnaya.el@gmail.com";
export const siteBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const publicAssetPath = (path: string) => `${siteBasePath}${path}`;
