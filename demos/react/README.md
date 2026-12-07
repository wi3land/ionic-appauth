# React and Capacitor

This demo shows how to use `ionic-appauth` in an Ionic React app with Capacitor. It uses Ionic 9, React 19, Vite and Capacitor 9.

## Configure

Set your identity provider in `src/services/AuthService.ts`:

```ts
authService.authConfig = {
  client_id: 'appauth',
  server_host: 'https://localhost:5001',
  redirect_url: isNative ? 'com.appauth.demo://callback' : window.location.origin + '/authcallback',
  end_session_redirect_url: isNative ? 'com.appauth.demo://endSession' : window.location.origin + '/endsession',
  scopes: 'openid offline_access',
  pkce: true,
};
```

Register the following redirect URIs with your client in the identity provider:

- Web: `http://localhost:5173/authcallback` (sign in) and `http://localhost:5173/endsession` (sign out)
- iOS and Android: `com.appauth.demo://callback` (sign in) and `com.appauth.demo://endSession` (sign out)

The web build calls the token and user info endpoints from the browser, so your identity provider must allow CORS requests from the app's origin.

To see how to configure this app with Okta or Auth0, see [these instructions](https://github.com/oktadev/schematics/#okta-for-ionic).

## Run in a browser

```
npm install
npm run dev
```

Then open `http://localhost:5173`.

`npm run build` creates a production build in `dist`. Because the app uses client-side routes like `/authcallback`, the server that hosts `dist` must serve `index.html` for unknown paths.

Other scripts:

- `npm run lint` checks the code with ESLint, TypeScript and Prettier.
- `npm run test:unit` runs the Vitest unit tests.
- `npm run test:e2e` runs the Playwright end-to-end tests against the dev server.

## iOS

Build the web app and add the iOS platform:

```
npm run build
npm i -E @capacitor/ios@9.1.1
npx cap add ios
```

Register the app's custom scheme in `ios/App/App/Info.plist`, inside the top-level `<dict>`:

```xml
<key>CFBundleURLTypes</key>
<array>
  <dict>
    <key>CFBundleURLName</key>
    <string>com.appauth.demo</string>
    <key>CFBundleURLSchemes</key>
    <array>
      <string>com.appauth.demo</string>
    </array>
  </dict>
</array>
```

If you change the scheme in `AuthService.ts` (for example, to `com.okta.dev-133337` for Okta), use the same value here.

Then run the app on a simulator or device:

```
npx cap run ios
```

You can also open the project in Xcode to configure code signing and run it from there:

```
npx cap open ios
```

## Android

Build the web app and add the Android platform:

```
npm run build
npm i -E @capacitor/android@9.1.1
npx cap add android
```

Add an `<intent-filter>` for the custom scheme to the `<activity>` element in `android/app/src/main/AndroidManifest.xml`, next to the existing one:

```xml
<intent-filter>
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="com.appauth.demo" />
</intent-filter>
```

Then run the app on an emulator or device:

```
npx cap run android
```

You can also open the project in Android Studio and run it from there:

```
npx cap open android
```

After you change the web code, run `npm run build && npx cap sync` to copy it into the native projects.

## How it works

- `src/services/AuthService.ts` creates a single `AuthService` and calls `init()` once, the first time `Auth.Instance` is used. On the web it uses `DefaultBrowser` to redirect in the same window and the `FetchRequestor` from `@openid/appauth`. On iOS and Android it uses `CapacitorBrowser` and `CapacitorRequestor`, and listens for `appUrlOpen` events to complete sign in and sign out.
- `src/services/CapacitorRequestor.ts` sends HTTP requests with `CapacitorHttp` from `@capacitor/core`, so native token requests aren't subject to CORS.
- `src/routes/PrivateRoute.tsx` waits for `init()` to load any stored tokens, then shows the protected page or sends you to `/landing`.
- `/authcallback` and `/endsession` complete the sign in and sign out redirects on the web.

See Ionic's [iOS](https://ionicframework.com/docs/developing/ios) and [Android](https://ionicframework.com/docs/developing/android) development docs and Capacitor's [deep links guide](https://capacitorjs.com/docs/guides/deep-links) for more information.
