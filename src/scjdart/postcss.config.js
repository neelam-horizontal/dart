module.exports = {
  plugins: {
    tailwindcss: {
      config:
        // Include all themes in Storybook
        process.env.npm_lifecycle_event.includes('storybook') ||
        // Include all themes in Editing Host
        process.env.IS_EDITING_HOST === 'true' ||
        // Include all themes in when rendering inside local Docker
        process.env.DOCKER_PUBLIC_URL
          ? './tailwind.config.development.js'
          : './tailwind.config.js',
    },
    autoprefixer: {},
  },
};
