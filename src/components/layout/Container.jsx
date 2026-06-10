function Container({ children }) {
  return (
    <div className="w-full max-w-[1280px] mx-auto px-5 md:px-8">
      {children}
    </div>
  );
}

export default Container;