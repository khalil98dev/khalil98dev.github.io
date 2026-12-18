import { useEffect, useState } from 'react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { FilmStage, sceneUnit } from '@/film/FilmStage';
import { GitRail, type RailCommit } from '@/film/GitRail';
import { About, Contact, FilmFooter, Stack, Work } from '@/film/Sections';
import { TopBar } from '@/film/TopBar';
import { scenes, tailCommits } from '@/film/content';
import { LangProvider } from '@/film/i18n';
import '@/film/film.css';

function useRailCommits(): RailCommit[] {
  const [commits, setCommits] = useState<RailCommit[]>([]);
  useEffect(() => {
    const compute = () => {
      const film = document.getElementById('film');
      if (!film) return;
      const vh = window.innerHeight;
      const top = film.getBoundingClientRect().top + window.scrollY;
      const list: RailCommit[] = scenes.map((s, i) => ({
        id: s.id,
        hash: s.hash,
        commit: s.commit,
        label: s.label,
        y: Math.round(top + sceneUnit(i) * vh),
      }));
      for (const c of tailCommits) {
        const el = document.getElementById(c.id);
        if (!el) continue;
        list.push({ ...c, y: Math.round(el.getBoundingClientRect().top + window.scrollY - vh * 0.15) });
      }
      setCommits(list);
    };
    compute();
    const t = setTimeout(compute, 400);
    window.addEventListener('resize', compute);
    window.addEventListener('load', compute);
    const ro = new ResizeObserver(compute);
    ro.observe(document.body);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', compute);
      window.removeEventListener('load', compute);
      ro.disconnect();
    };
  }, []);
  return commits;
}

function FilmHomeInner() {
  const commits = useRailCommits();
  useDocumentMeta({
    title: 'Khalil Bachir: Full-stack developer (.NET + React), Sétif, Algeria',
    description:
      'A scroll-driven short film of how Khalil Bachir builds software, from brief to release. Full-stack .NET and React developer available for freelance projects in the Gulf, Algeria and Europe.',
    path: '/',
  });

  useEffect(() => {
    document.documentElement.classList.add('is-film');
    return () => document.documentElement.classList.remove('is-film');
  }, []);

  return (
    <div className="filmhome">
      <TopBar />
      <main id="main">
        <FilmStage />
        <About />
        <Work />
        <Stack />
        <Contact />
      </main>
      <FilmFooter />
      {commits.length > 0 && <GitRail commits={commits} filmCount={scenes.length} />}
    </div>
  );
}

export default function FilmHome() {
  return (
    <LangProvider>
      <FilmHomeInner />
    </LangProvider>
  );
}
