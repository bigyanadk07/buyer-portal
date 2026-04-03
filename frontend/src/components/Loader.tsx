interface LoaderProps {
  fullscreen?: boolean;
}

const Loader = ({ fullscreen = false }: LoaderProps) => {
  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 rounded-full border-2 border-stone-700" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-gold-400 animate-spin" />
      </div>
      <span className="text-xs tracking-widest uppercase text-stone-500 font-body">Loading</span>
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 bg-charcoal-950 flex items-center justify-center z-50">
        {spinner}
      </div>
    );
  }

  return <div className="flex items-center justify-center py-16">{spinner}</div>;
};

export default Loader;