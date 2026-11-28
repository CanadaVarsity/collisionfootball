import Header from './Header.jsx';
import StaffSetup from './StaffSetup.jsx';
import SectionTabs from './SectionTabs.jsx';
import UnitView from './UnitView.jsx';
import BlindSpots from './BlindSpots.jsx';
import PracticeCompiler from './PracticeCompiler.jsx';
import PlayByPlayImport from './PlayByPlayImport.jsx';
import CallSheet from './CallSheet.jsx';
import Workload from './Workload.jsx';
import Ledger from './Ledger.jsx';

/** Full Collision Football app layout, rendered from the view model. */
export default function AppView({ v }) {
  return (
    <div
      className={`app ${v.themeClass}`}
      style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        color: 'var(--text)',
        fontFamily: "'Barlow', system-ui, sans-serif",
        fontSize: '15px',
        lineHeight: '1.45',
      }}
    >
      <Header v={v} />
      <StaffSetup v={v} />
      <SectionTabs v={v} />
      <main className="wrap" style={{ paddingTop: '20px', paddingBottom: '72px' }}>
        {v.isUnit && <UnitView v={v} />}
        {v.isBlind && <BlindSpots v={v} />}
        {v.isCompiler && <PracticeCompiler v={v} />}
        {v.isImport && <PlayByPlayImport v={v} />}
        {v.isCallSheet && <CallSheet v={v} />}
        {v.isWorkload && <Workload v={v} />}
        {v.isLedger && <Ledger v={v} />}
      </main>
      {v.hasToast && (
        <div className="toast no-print" role="status">
          {v.toast}
        </div>
      )}
    </div>
  );
}
