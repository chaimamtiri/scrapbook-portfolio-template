// Validation partagée entre l’éditeur local et la compilation.
export function validate({ profile, projects }) {
  const validLink = (s) =>
    typeof s === "string" &&
    (!s || (/^https?:\/\//i.test(s) && URL.canParse(s)));
  const image = (s) =>
    typeof s === "string" &&
    (!s ||
      /^data:image\/(webp|jpeg|png);base64,/.test(s) ||
      /^[\w./-]+\.(webp|png|jpe?g)$/i.test(s));
  if (
    !profile ||
    !["name", "role", "school", "location", "bio", "journey", "email"].every(
      (k) => typeof profile[k] === "string",
    ) ||
    !profile.name.trim() ||
    !validLink(profile.github) ||
    !validLink(profile.linkedin) ||
    !image(profile.photo) ||
    (profile.email && !/^[^\s@?]+@[^\s@?]+\.[^\s@?]+$/.test(profile.email))
  )
    throw Error("Vérifiez votre profil, vos liens et votre adresse e-mail.");
  if (
    !Array.isArray(projects) ||
    projects.some(
      (p) =>
        !p ||
        typeof p.title !== "string" ||
        !p.title.trim() ||
        typeof p.tags !== "string" ||
        typeof p.description !== "string" ||
        typeof p.draft !== "boolean" ||
        !image(p.image) ||
        !validLink(p.url),
    )
  )
    throw Error("Projet invalide. Vérifiez le titre, le lien et l’image.");
}
export function split(content) {
  validate(content);
  return [
    {
      profile: content.profile,
      projects: content.projects.filter((p) => !p.draft),
    },
    content.projects.filter((p) => p.draft),
  ];
}
