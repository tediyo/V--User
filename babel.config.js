module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module:react-native-dotenv',
      {
        moduleName: '@env', // This will be used to import variables from the .env file
        path: '.env', // Specify the .env file path
        blocklist: null, // Variables you want to exclude
        allowlist: null, // Variables you want to include
        safe: false, // Only load variables from a .env.example file if set to true
        allowUndefined: true, // Set to false to prevent undefined variables
      },
    ],
    'react-native-reanimated/plugin',
  ],
};
