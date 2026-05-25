export default function Blobs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div className="blob blob1" style={{
        position: 'absolute', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.12,
        width: 600, height: 600, background: 'var(--accent)', top: -200, left: -200,
        animation: 'blobFloat 12s ease-in-out infinite',
      }} />
      <div className="blob blob2" style={{
        position: 'absolute', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.12,
        width: 500, height: 500, background: 'var(--accent2)', bottom: -150, right: -150,
        animation: 'blobFloat 12s ease-in-out infinite', animationDelay: '-4s',
      }} />
      <div className="blob blob3" style={{
        position: 'absolute', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.1,
        width: 400, height: 400, background: 'var(--accent3)', top: '50%', left: '40%',
        animation: 'blobFloat 12s ease-in-out infinite', animationDelay: '-8s',
      }} />
      <style>{`
        @keyframes blobFloat {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(30px,-30px) scale(1.05); }
          66% { transform: translate(-20px,20px) scale(0.95); }
        }
      `}</style>
    </div>
  )
}
