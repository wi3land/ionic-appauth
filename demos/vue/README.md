# Ionic Vue and Capacitor demo

This app shows how to use [ionic-appauth](https://github.com/wi3land/ionic-appauth) with Ionic Vue, Vite and Capacitor. It signs in with the authorization code flow and PKCE, shows the user's info, refreshes the token and signs out.

## Configure

The OpenID Connect settings are in `src/services/AuthService.ts`:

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

Change `server_host` to your identity provider's issuer URL and `client_id` to a public client (no secret) registered with it. Register these redirect URIs with the client:

- Web: `http://localhost:5173/authcallback` for sign in and `http://localhost:5173/endsession` for sign out
- iOS and Android: `com.appauth.demo://callback` and `com.appauth.demo://endSession`

For a browser to call the token and userinfo endpoints, the identity provider has to allow CORS from the app's origin (`http://localhost:5173` in development). Native builds send these requests with `CapacitorHttp`, so CORS doesn't apply there.

To see how to configure this app with Okta or Auth0, see [these instructions](https://github.com/oktadev/schematics/#okta-for-ionic).

## Run in a browser

```
npm install
npm run dev
```

Open <http://localhost:5173> and click **Sign In**.

`npm run build` builds the app into `dist`. Serve it with a fallback to `index.html`, so that `/authcallback` and `/endsession` load the app.

Other scripts:

- `npm run lint` runs ESLint, Prettier and a type check of the end-to-end tests.
- `npm run test:unit` runs the Vitest unit tests.
- `npm run test:e2e` runs the Playwright tests against the dev server. Run `npx playwright install chromium` first.

## Run on iOS and Android

On a device, the identity provider redirects back to the app with the custom scheme `com.appauth.demo`. Capacitor passes the URL to the `appUrlOpen` listener in `src/services/AuthService.ts`, which finishes the sign in or sign out.

### iOS

Add the iOS platform and build the web app into it:

```
npm install --save-exact @capacitor/ios@9.1.1
npx cap add ios
npm run build
npx cap sync ios
```

Register the custom scheme in `ios/App/App/Info.plist`, inside the top-level `<dict>`:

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

Then run the app on a simulator or device:

```
npx cap run ios
```

Or open the project in Xcode to set up code signing and run it from there:

```
npx cap open ios
```

### Android

Add the Android platform and build the web app into it:

```
npm install --save-exact @capacitor/android@9.1.1
npx cap add android
npm run build
npx cap sync android
```

Register the custom scheme in `android/app/src/main/AndroidManifest.xml` by adding an `<intent-filter>` to the `<activity>` element, next to the existing one:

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

Or open the project in Android Studio and run it from there:

```
npx cap open android
```

On a physical device or the Android emulator, `localhost` is the device itself, not your computer. Point `server_host` at an address the device can reach, such as your computer's LAN address or `10.0.2.2` from the Android emulator, and make sure the device trusts the server's certificate.

After changing the web app, run `npm run build && npx cap sync` again.

See Ionic's [iOS](https://ionicframework.com/docs/developing/ios) and [Android](https://ionicframework.com/docs/developing/android) development docs for more information.
