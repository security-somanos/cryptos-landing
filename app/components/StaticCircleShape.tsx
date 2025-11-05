export default function StaticCircleShape() {
  return (
    <div
      className="absolute rounded-full"
      style={{
        backgroundColor: '#96f048',
        position: 'absolute',
        inset: '50% auto auto 50%',
        transform: 'translate(0, -50%) translate(-50%)',
        filter: 'blur(156px)',
        width: '240px',
        height: '140px',
      }}
    />
  );
}

