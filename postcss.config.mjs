// tailwind runs as a postcss plugin, this works with webpack (host) and turbopack (dev)
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
