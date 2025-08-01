# PetCare

A mobile application that connects pet owners with veterinary doctors, enabling easy appointment scheduling and management.

## Features

- 🐾 Pet Owner Features:
  - Manage pet profiles
  - Browse doctor directory
  - Book appointments
  - View appointment history
  - View doctor details

- 👨‍⚕️ Doctor Features:
  - Manage schedule
  - View appointment list
  - Handle appointment details
  - Manage availability

## Prerequisites

Before running the project, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/client) app installed on your mobile device

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd PetCare
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

## Running the Application

1. Start the development server:
```bash
npx expo start
```

2. Running on your device:
   - Install the Expo Go app on your iOS or Android device
   - Scan the QR code shown in the terminal with:
     - iOS: Use the device's camera
     - Android: Use the Expo Go app's QR scanner

3. Running on simulators:
   - iOS (requires macOS):
     ```bash
     npx expo start --ios
     ```
   - Android:
     ```bash
     npx expo start --android
     ```

## Project Structure

```
PetCare/
├── src/                    # Source code
│   ├── App.tsx            # Main application component
│   ├── context/           # React Context providers
│   ├── navigation/        # Navigation configuration
│   ├── screens/           # Application screens
│   │   ├── auth/         # Authentication screens
│   │   ├── doctor/       # Doctor-specific screens
│   │   └── petOwner/     # Pet owner-specific screens
│   ├── services/         # Application services
│   └── types/            # TypeScript type definitions
└── assets/               # Static assets
```

## Development

- The application is built using React Native with Expo
- TypeScript is used for type safety
- Navigation is handled using React Navigation
- Context API is used for state management

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details. 
