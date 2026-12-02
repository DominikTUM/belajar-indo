import { Navigate, Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { useStore } from './lib/store';
import { LoginPage } from './pages/LoginPage';
import { Dashboard } from './pages/Dashboard';
import { ReviewPage } from './pages/ReviewPage';
import { IdHub } from './pages/id/IdHub';
import { VocabPage } from './pages/id/VocabPage';
import { GrammarList, GrammarLesson } from './pages/GrammarPages';
import { ReadingList, ReadingPage } from './pages/id/Reading';
import { AnalyzePage } from './pages/id/AnalyzePage';
import { JvHub } from './pages/jv/JvHub';
import { AksaraLessons, AksaraLessonPage } from './pages/jv/Aksara';
import { AksaraTools } from './pages/jv/AksaraTools';
import { JvVocabPage } from './pages/jv/JvVocabPage';
import { PracticePage, PracticeRun } from './pages/PracticePages';
import { TestRun, TestsPage } from './pages/TestPages';
import { DiscoverPage } from './pages/DiscoverPage';
import { ProgressPage } from './pages/ProgressPage';
import { SettingsPage } from './pages/SettingsPage';
import { AccountPage } from './pages/AccountPage';
import { JournalPage } from './pages/JournalPage';
import { t, useLang } from './i18n';

export function App() {
  const lang = useLang();
  return <AppInner key={lang} />;
}

function AppInner() {
  const { user, ready, contentError, contentVersion } = useStore();
  if (!ready)
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="aksara animate-pulse text-5xl text-nila-700">ꦧꦼꦭꦗꦂ</div>
      </div>
    );
  if (!user) return <LoginPage />;
  if (!contentVersion)
    return (
      <div className="flex min-h-screen items-center justify-center p-6 text-center">
        <div>
          <div className="text-lg font-semibold">{t("Lerninhalte konnten nicht geladen werden")}</div>
          <div className="mt-1 text-sm text-stone-500">{contentError ?? t("Bitte später erneut versuchen.")}</div>
        </div>
      </div>
    );
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="review" element={<ReviewPage />} />
        <Route path="id" element={<IdHub />} />
        <Route path="id/vocab" element={<VocabPage />} />
        <Route path="id/grammar" element={<GrammarList lang="id" />} />
        <Route path="id/grammar/:gid" element={<GrammarLesson />} />
        <Route path="id/read" element={<ReadingList />} />
        <Route path="id/read/:rid" element={<ReadingPage />} />
        <Route path="id/analyze" element={<AnalyzePage />} />
        <Route path="jv" element={<JvHub />} />
        <Route path="jv/aksara" element={<AksaraLessons />} />
        <Route path="jv/aksara/:lid" element={<AksaraLessonPage />} />
        <Route path="jv/tools" element={<AksaraTools />} />
        <Route path="jv/vocab" element={<JvVocabPage />} />
        <Route path="jv/grammar" element={<GrammarList lang="jv" />} />
        <Route path="jv/grammar/:gid" element={<GrammarLesson />} />
        <Route path="practice" element={<PracticePage />} />
        <Route path="practice/:mode" element={<PracticeRun />} />
        <Route path="tests" element={<TestsPage />} />
        <Route path="tests/:lang/:level" element={<TestRun />} />
        <Route path="discover" element={<DiscoverPage />} />
        <Route path="progress" element={<ProgressPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="account" element={<AccountPage />} />
        <Route path="journal" element={<JournalPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
