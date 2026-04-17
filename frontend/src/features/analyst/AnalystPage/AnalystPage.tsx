import NavBar from '@/shared/components/NavBar/NavBar'
import LoginModal from '@/shared/components/LoginModal/LoginModal'
import Button from '@/shared/ui/Button/Button'
import Card from '@/shared/ui/Card/Card'
import UploadZone from '../UploadZone/UploadZone'
import DocumentViewer from '../DocumentViewer/DocumentViewer'
import RiskPanel from '../RiskPanel/RiskPanel'
import { useAnalystPage } from './useAnalystPage'

export default function AnalystPage() {
  const {
    fileName, status, result,
    fileInputRef,
    isLoginOpen, loginReason,
    isTourist,
    handleFileSelect, handleAnalyze, handleReset,
    handleFutureAction,
    closeLogin, openLoginForUpload,
  } = useAnalystPage()

  const showDocument = fileName && (status === 'done' || status === 'analyzing')

  return (
    <div className="min-h-screen bg-surface">
      <NavBar onLoginClick={openLoginForUpload} />

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <h1 className="font-manrope font-bold text-2xl text-on-surface tracking-tight">Editorial AI Analyst</h1>
            {isTourist && (
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-container font-plus-jakarta text-xs text-on-secondary-container">
                Guest Mode
              </span>
            )}
          </div>
          <p className="font-inter text-sm text-on-surface-variant mt-0.5">
            Upload your rental agreements and legal filings to extract risk and editorial insights.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {/* LEFT */}
          <Card className="overflow-hidden p-5">
            {showDocument ? (
              <DocumentViewer fileName={fileName} onReset={handleReset} />
            ) : (
              <UploadZone fileInputRef={fileInputRef} onFileSelect={handleFileSelect} />
            )}

            {!showDocument && (
              <Button
                variant="primary"
                fullWidth
                disabled={!fileName || status === 'analyzing'}
                onClick={handleAnalyze}
                className="mt-4"
              >
                {status === 'analyzing' ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="rgba(248,240,255,0.3)" strokeWidth="3" />
                      <path d="M12 2a10 10 0 0110 10" stroke="#f8f0ff" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    Analyzing…
                  </span>
                ) : 'Analyze Contract'}
              </Button>
            )}
            {showDocument && status !== 'done' && (
              <Button variant="primary" fullWidth onClick={handleAnalyze} className="mt-4">
                Analyze Contract
              </Button>
            )}
          </Card>

          {/* RIGHT */}
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 bg-surface-low">
              <p className="font-inter font-semibold text-sm text-on-surface">Document Health</p>
              {result && (
                <span className="font-plus-jakarta text-xs px-2.5 py-1 rounded-full font-medium"
                  style={{ background: 'rgba(180,19,64,0.12)', color: '#b41340' }}>
                  CRITICAL ATTENTION
                </span>
              )}
            </div>
            <RiskPanel status={status} result={result} onFutureAction={handleFutureAction} />
          </Card>
        </div>
      </div>

      <LoginModal isOpen={isLoginOpen} onClose={closeLogin} reason={loginReason} />
    </div>
  )
}
