# Angular and Capacitor

This demo uses Ionic 9, Angular 22 (standalone components), and Capacitor 9 to sign in with [ionic-appauth](https://github.com/wi3land/ionic-appauth).

## Configure

Set your identity provider's settings in `src/app/core/auth.config.ts`:

| Setting                    | Default                                                                           |
| -------------------------- | --------------------------------------------------------------------------------- |
| `client_id`                | `appauth`                                                                         |
| `server_host`              | `https://localhost:5001`                                                          |
| `scopes`                   | `openid offline_access`                                                           |
| `redirect_url`             | `<origin>/auth/callback` on the web, `com.appauth.demo://callback` on devices     |
| `end_session_redirect_url` | `<origin>/auth/endsession` on the web, `com.appauth.demo://endsession` on devices |

Create a native (public) client that uses PKCE, and register these redirect URIs with your identity provider:

- Sign-in: `http://localhost:4200/auth/callback` and `com.appauth.demo://callback`
- Sign-out: `http://localhost:4200/auth/endsession` and `com.appauth.demo://endsession`

The web app calls the provider's discovery, token, and userinfo endpoints from the browser, so the provider must also allow `http://localhost:4200` as a CORS origin. With Okta or Auth0, create a Native application and add these URIs and the origin to it.

## Run in a browser

```
npm install
npm start
```

Open `http://localhost:4200` and click **Sign In**. On the web, the app redirects the current window to your identity provider and back to `/auth/callback`.

Other scripts:

- `npm run build` builds the app into `www`.
- `npm run lint` runs ESLint, type-checks the end-to-end tests, and checks formatting.
- `npm test` runs the unit tests with Vitest and the end-to-end tests with Playwright. Run `npx playwright install chromium` once before the end-to-end tests.

On a device, the app opens the identity provider in an in-app browser with `@capacitor/browser`, and the provider sends the user back with the `com.appauth.demo` custom scheme. The steps below register that scheme.

## iOS

Add the iOS platform:

```
npm run build
npm install --save-exact @capacitor/ios@9.1.1
npx cap add ios
```

Add your custom scheme to `ios/App/App/Info.plist`, inside the top-level `<dict>`:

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

The generated `App.swift` already passes opened URLs to Capacitor, which delivers them to the app's `appUrlOpen` listener.

Then run your project with the Capacitor CLI:

```
npx cap run ios
```

You can also open your project in Xcode, configure code signing, and run it from there:

```
npx cap open ios
```

## Android

Add the Android platform:

```
npm run build
npm install --save-exact @capacitor/android@9.1.1
npx cap add android
```

Add your custom scheme to `android/app/src/main/AndroidManifest.xml` by adding another `<intent-filter>` below the existing one in the `<activity>` element:

```xml
<intent-filter>
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="com.appauth.demo" />
</intent-filter>
```

Then run your project with the Capacitor CLI:

```
npx cap run android
```

You can also open your project in Android Studio and run it from there:

```
npx cap open android
```

After you change web code, run `npm run build && npx cap sync` before running the app again.

See Capacitor's [iOS](https://capacitorjs.com/docs/ios) and [Android](https://capacitorjs.com/docs/android) docs for more information.
