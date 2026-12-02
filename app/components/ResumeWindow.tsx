import Window from './Window'


export default function ResumeWindow({ onClose }: { onClose: () => void }) {
  return (
    <Window
      id="resume"
      title="Resume"
      onClose={onClose}
      initialMaximized={true}
    >
      <div className="flex h-full min-h-0 flex-col gap-2 p-4">
        <a
          href="/Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-sm text-blue-700 underline dark:text-blue-300"
        >
          Open or download resume
        </a>
        <iframe
          src="/Resume.pdf"
          className="min-h-0 w-full flex-1"
          title="Resume"
        >
          <a href="/Resume.pdf">Open the resume PDF</a>
        </iframe>
      </div>
    </Window>
  )
}
