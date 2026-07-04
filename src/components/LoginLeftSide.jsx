const LoginLeftSide = () => {
  return (
    <div className="hidden md:flex w-1/2 bg-indigo-950 relative overflow-hidden border-r border-slate-200">
      {/* Decorative blurred circle */}
      <div className="absolute -top-30 -left-30 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl" />

      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-8 text-center">
        <h1 className="text-white text-4xl font-bold mb-4">
          Student <br className="hidden sm:block" /> Attachment System
        </h1>
        <p className="text-slate-400 text-lg max-w-md leading-relaxed">
          Streamline your student attachment process with our intuitive system,
          designed to enhance communication and efficiency between students,
          supervisors, and administrators.
        </p>
      </div>
    </div>
  );
};

export default LoginLeftSide;