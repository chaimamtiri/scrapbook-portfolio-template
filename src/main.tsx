import { createRoot } from "react-dom/client";
import "@fontsource/caveat/latin-600.css";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import content from "../portfolio.json";
import { useEffect, useRef, useState } from "react";
import {
  FolderOpen,
  UserRound,
  GraduationCap,
  Mail,
  SlidersHorizontal,
  Plus,
  X,
  Pencil,
  Trash2,
  LayoutGrid,
  List,
  ChevronDown,
  Settings2,
  CodeXml,
} from "lucide-react";
type Project = typeof blank;
const fields = {
  name: "Nom complet",
  role: "Métier ou domaine",
  school: "École ou entreprise",
  location: "Lieu ou légende",
  bio: "À propos",
  journey: "Parcours",
  email: "E-mail public",
  github: "Profil GitHub",
  linkedin: "Profil LinkedIn",
};
const blank = {
  title: "",
  tags: "",
  description: "",
  image: "",
  url: "",
  draft: false,
};
const sections = ["Projets", "À propos", "Parcours", "Contact"];
const icons = [FolderOpen, UserRound, GraduationCap, Mail];
const tagsOf = (p: Project) =>
  p.tags
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
function Cover({ p }: { p: Project }) {
  return p.image ? (
    <img className="cover" src={p.image} alt="" />
  ) : (
    <div className="cover placeholder">
      <CodeXml size={58} />
    </div>
  );
}
function Stars() {
  return (
    <svg
      className="stars"
      viewBox="0 0 90 90"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="round"
    >
      <path d="M37 9Q34 43 7 47Q35 47 37 81Q42 47 65 45Q39 42 37 9ZM71 2Q69 19 57 21Q70 22 71 38Q73 22 86 20Q73 19 71 2Z" />
    </svg>
  );
}
export default function Page() {
  const [tab, setTab] = useState(0),
    [list, setList] = useState(false),
    [filter, setFilter] = useState(""),
    [data, setData] = useState<Project[]>(content.projects),
    [profile, setProfile] = useState(content.profile),
    [form, change] = useState(content.profile),
    [mode, setMode] = useState(""),
    [idx, index] = useState(-1),
    [p, set] = useState(blank),
    [err, error] = useState(""),
    [busy, wait] = useState(false);
  const [ready, allow] = useState(false);
  const editable = import.meta.env.DEV && ready;
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    document.title = profile.name + " · Portfolio";
  }, [profile]);
  useEffect(() => {
    if (import.meta.env.DEV)
      fetch("./edit-content", { headers: { "x-editor": "portfolio" } })
        .then(async (r) => {
          if (!r.ok) throw Error();
          const d = await r.json();
          setData(d.projects);
          setProfile(d.profile);
          allow(true);
        })
        .catch(() =>
          error(
            "Éditeur indisponible. Utilisez l’adresse 127.0.0.1 affichée par npm run dev.",
          ),
        );
  }, []);
  function open(m: string, i = -1) {
    index(i);
    set(data[i] || blank);
    setMode(m);
    change(profile);
    error("");
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }
  async function save(next: Project[], info = profile) {
    if (!editable) return;
    wait(true);
    error("");
    try {
      const response = await fetch("./edit-content", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-editor": "portfolio",
        },
        body: JSON.stringify({ profile: info, projects: next }),
      });
      const result = await response.json();
      if (!response.ok) throw Error(result.error || "Échec de la sauvegarde");
      setProfile(info);
      setData(next);
      setFilter("");
      setTab(0);
      setMode("manage");
    } catch (e) {
      error((e as Error).message);
    } finally {
      wait(false);
    }
  }
  async function upload(f: File) {
    wait(true);
    error("");
    try {
      const img = await createImageBitmap(f),
        c = document.createElement("canvas"),
        s = Math.min(1, 1200 / Math.max(img.height, img.width));
      c.width = img.width * s;
      c.height = img.height * s;
      c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
      img.close();
      const image = c.toDataURL("image/webp", 0.82);
      if (mode === "profile") change({ ...form, photo: image });
      else set({ ...p, image });
    } catch {
      error("Image illisible. Essaie un fichier JPEG ou PNG.");
    } finally {
      wait(false);
    }
  }
  const visible = data.filter((a) => !a.draft);
  return (
    <>
      <header>
        <span className="signature">
          {profile.name} <b>✳︎</b>
        </span>
        <div className="tools">
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.1.82-.26.82-.58v-2.23c-3.34.72-4.04-1.42-4.04-1.42-.54-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.51 11.51 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.23v3.31c0 .32.22.69.83.57A12 12 0 0 0 12 0Z" />
              </svg>
              GitHub
            </a>
          )}
          {editable && (
            <button className="pill" onClick={() => open("manage")}>
              <Settings2 size={17} />
              Personnaliser
            </button>
          )}
        </div>
      </header>
      <main>
        <section className="hero">
          <figure>
            <img src={profile.photo || "nice.webp"} alt="" />
            <figcaption>{profile.location} ♡</figcaption>
          </figure>
          <div className="intro">
            <h1>
              Portfolio
              <Stars />
              <svg
                className="line"
                viewBox="0 0 300 30"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              >
                <path d="M4 23Q108 -2 295 9Q160 8 73 26" />
              </svg>
            </h1>
            <p>{profile.role}</p>
            <div className="school">{profile.school}</div>
          </div>
          <div className="camera">
            <img src="camera.webp" alt="" />
            <svg
              viewBox="0 0 180 95"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path
                strokeDasharray="6 7"
                d="M172 2C171 59 83 105 85 59C87 12 166 75 13 83"
              />
              <path d="M26 70L10 83L29 90" />
            </svg>
          </div>
        </section>
        <section className="folder" data-tab={tab}>
          <nav>
            {sections.map((s, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={s}
                  aria-pressed={tab === i}
                  onClick={() => setTab(i)}
                >
                  <Icon size={20} />
                  {s}
                </button>
              );
            })}
          </nav>
          <article>
            {tab === 0 ? (
              <>
                <div className="row">
                  <h2>
                    Mes projets{" "}
                    <sup>({String(visible.length).padStart(2, "0")})</sup>
                  </h2>
                  <div className="controls">
                    <label className="filter">
                      <SlidersHorizontal size={16} />
                      <select
                        aria-label="Filtrer par technologie"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                      >
                        <option value="">Tous les projets</option>
                        {Array.from(new Set(visible.flatMap(tagsOf)))
                          .sort()
                          .map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                      </select>
                      <ChevronDown size={16} />
                    </label>
                    <div className="switch">
                      <button
                        aria-label="Grille"
                        aria-pressed={!list}
                        onClick={() => setList(false)}
                      >
                        <LayoutGrid size={18} />
                      </button>
                      <button
                        aria-label="Liste"
                        aria-pressed={list}
                        onClick={() => setList(true)}
                      >
                        <List size={19} />
                      </button>
                    </div>
                  </div>
                </div>
                {err && !mode && <p role="alert">{err}</p>}
                <div className={list ? "list" : "grid"}>
                  {visible
                    .filter((a) => !filter || tagsOf(a).includes(filter))
                    .map((a) => (
                      <button
                        key={data.indexOf(a)}
                        className="card"
                        onClick={() => open("view", data.indexOf(a))}
                      >
                        <Cover p={a} />
                        <div>
                          <h3>{a.title}</h3>
                          <div className="tags">
                            {tagsOf(a).map((t, i) => (
                              <span key={i}>{t}</span>
                            ))}
                          </div>
                        </div>
                      </button>
                    ))}
                </div>
                {!visible.length && editable ? (
                  <button
                    className="pill"
                    style={{ marginTop: 30 }}
                    onClick={() => open("edit")}
                  >
                    <Plus />
                    Ajouter mon premier projet
                  </button>
                ) : (
                  <p>Aucun projet publié pour le moment.</p>
                )}
              </>
            ) : (
              <div className="text">
                <h2>{sections[tab]}</h2>
                {tab === 1 ? (
                  <>
                    <h3>{profile.name}</h3>
                    <p>{profile.bio}</p>
                  </>
                ) : tab === 2 ? (
                  <p>{profile.journey}</p>
                ) : (
                  <>
                    {profile.email && (
                      <p>
                        <a href={"mailto:" + profile.email}>{profile.email}</a>
                      </p>
                    )}
                    {profile.github && (
                      <p>
                        <a href={profile.github}>GitHub</a>
                      </p>
                    )}
                    {profile.linkedin && (
                      <p>
                        <a href={profile.linkedin}>LinkedIn</a>
                      </p>
                    )}
                    {!profile.email && !profile.github && !profile.linkedin && (
                      <p>Aucun contact renseigné.</p>
                    )}
                  </>
                )}
              </div>
            )}
          </article>
        </section>
      </main>
      <dialog ref={dialog} onClose={() => setMode("")} aria-label="Projets">
        <button
          className="close"
          aria-label="Fermer"
          disabled={busy}
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {mode === "view" ? (
          <>
            <h2>{p.title}</h2>
            <Cover p={p} />
            <p>{p.description}</p>
            <p>{p.tags}</p>
            {p.url && (
              <a href={p.url} rel="noreferrer" target="_blank">
                Voir le projet
              </a>
            )}
          </>
        ) : mode === "manage" ? (
          <>
            <h2>Personnaliser</h2>
            <button className="pill" onClick={() => open("profile")}>
              <UserRound size={18} />
              Modifier mon profil
            </button>{" "}
            <button
              className="pill"

              onClick={() => open("edit")}
            >
              <Plus size={18} />
              Ajouter un projet
            </button>
            {data.map((a, i) => (
              <div className="item" key={i}>
                <strong>
                  {a.title}
                  {a.draft ? " · Brouillon" : ""}
                </strong>
                <button
                  aria-label={"Modifier " + a.title}
                  onClick={() => open("edit", i)}
                >
                  <Pencil size={18} />
                </button>
                <button
                  aria-label={"Supprimer " + a.title}
                  onClick={() => open("delete", i)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </>
        ) : mode === "profile" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save(data, form);
            }}
          >
            <h2>Mon profil</h2>
            <label>
              Photo
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  e.target.files?.[0] && upload(e.target.files[0])
                }
              />
            </label>
            <img width="95" src={form.photo || "nice.webp"} alt="Aperçu" />
            {(Object.keys(fields) as (keyof typeof fields)[]).map((k) => (
              <label key={k}>
                {fields[k]}
                {k === "bio" || k === "journey" ? (
                  <textarea
                    rows={5}
                    value={form[k]}
                    onChange={(e) => change({ ...form, [k]: e.target.value })}
                  />
                ) : (
                  <input
                    required={k === "name"}
                    type={
                      k === "email"
                        ? "email"
                        : k === "github" || k === "linkedin"
                          ? "url"
                          : "text"
                    }
                    value={form[k]}
                    onChange={(e) => change({ ...form, [k]: e.target.value })}
                  />
                )}
              </label>
            ))}
            <button className="pill" disabled={busy}>
              Enregistrer
            </button>{" "}
            <button
              type="button"
              disabled={busy}
              onClick={() => open("manage")}
            >
              Annuler
            </button>
          </form>
        ) : mode === "delete" ? (
          <>
            <h2>Supprimer ce projet ?</h2>
            <p>{p.title} sera retiré définitivement.</p>
            <button
              disabled={busy}
              className="pill"
              onClick={() => save(data.filter((a, i) => i !== idx))}
            >
              Supprimer
            </button>{" "}
            <button disabled={busy} onClick={() => open("manage")}>
              Annuler
            </button>
          </>
        ) : mode === "edit" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save(
                idx < 0
                  ? [p, ...data]
                  : data.map((a, i) => (i === idx ? p : a)),
              );
            }}
          >
            <h2>{idx < 0 ? "Ajouter un projet" : "Modifier le projet"}</h2>
            <label>
              Titre
              <input
                required
                pattern=".*\S.*"
                maxLength={90}
                value={p.title}
                onChange={(e) => set({ ...p, title: e.target.value })}
              />
            </label>
            <label>
              Description
              <textarea
                required
                rows={4}
                value={p.description}
                onChange={(e) => set({ ...p, description: e.target.value })}
              />
            </label>
            <label>
              Technologies, séparées par une virgule
              <input
                placeholder="Java, PostgreSQL"
                value={p.tags}
                onChange={(e) => set({ ...p, tags: e.target.value })}
              />
            </label>
            <label>
              Lien du projet
              <input
                type="url"
                pattern="https?://.+"
                placeholder="https://"
                value={p.url}
                onChange={(e) => set({ ...p, url: e.target.value })}
              />
            </label>
            <label>
              Image de couverture
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  e.target.files?.[0] && upload(e.target.files[0])
                }
              />
            </label>
            <div className="choices">
              {["flight", "train", "cube", "chip", "erp"].map((item, i) => (
                <button
                  type="button"
                  key={item}
                  aria-label={
                    ["Avion", "Train", "Cube", "Circuit", "Ordinateur"][i]
                  }
                  aria-pressed={p.image === item + ".webp"}
                  onClick={() => set({ ...p, image: item + ".webp" })}
                >
                  <img src={item + ".webp"} alt="" />
                </button>
              ))}
            </div>
            {p.image && <img width="100" src={p.image} alt="Aperçu" />}
            <label>
              <input
                type="checkbox"
                checked={p.draft}
                onChange={(e) => set({ ...p, draft: e.target.checked })}
              />{" "}
              Garder en brouillon
            </label>
            <button className="pill" disabled={busy}>
              Enregistrer
            </button>{" "}
            <button
              type="button"
              disabled={busy}
              onClick={() => open("manage")}
            >
              Annuler
            </button>
          </form>
        ) : null}
        {err && <p role="alert">{err}</p>}
      </dialog>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Page />);
