#!/bin/zsh
# Build a signed debug APK for the Aprendizaje Python quiz WebView wrapper.
# Requirements: JDK 17, Android SDK platform 35, build-tools 35.0.0, Node.js/npm.
set -euo pipefail

SCRIPT_DIR=${0:A:h}
PROJECT_DIR=${SCRIPT_DIR:h}
ANDROID_HOME=${ANDROID_HOME:-/opt/homebrew/share/android-commandlinetools}
JAVA_HOME=${JAVA_HOME:-/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home}
export JAVA_HOME
export PATH="$JAVA_HOME/bin:$PATH"

BUILD_TOOLS="$ANDROID_HOME/build-tools/35.0.0"
ANDROID_JAR="$ANDROID_HOME/platforms/android-35/android.jar"
BUILD_DIR="$SCRIPT_DIR/build"
KEYSTORE="$SCRIPT_DIR/aprendizaje-python-debug.keystore"
OUTPUT="$PROJECT_DIR/aprendizaje-python.apk"

SRC_MAIN="$SCRIPT_DIR/src/main"
ASSETS_DIR="$SRC_MAIN/assets"
RES_DIR="$SRC_MAIN/res"
JAVA_SRC="$SRC_MAIN/java/com/aprendizajepython/app/MainActivity.java"

# Bump both on every rebuild so updates install over the previous version.
VERSION_CODE=3
VERSION_NAME="1.2"

echo "==> Building web app (npm run build)"
(cd "$PROJECT_DIR" && npm run build)

echo "==> Copying dist/ into assets/"
rm -rf "$ASSETS_DIR"
mkdir -p "$ASSETS_DIR" "$BUILD_DIR/classes" "$BUILD_DIR/dex"
cp -R "$PROJECT_DIR/dist/." "$ASSETS_DIR/"

echo "==> Compiling resources"
"$BUILD_TOOLS/aapt2" compile --dir "$RES_DIR" -o "$BUILD_DIR/res.zip"

echo "==> Linking APK"
"$BUILD_TOOLS/aapt2" link \
  -o "$BUILD_DIR/aprendizaje-python-unsigned.apk" \
  -I "$ANDROID_JAR" \
  --manifest "$SRC_MAIN/AndroidManifest.xml" \
  --min-sdk-version 24 \
  --target-sdk-version 35 \
  --version-code "$VERSION_CODE" \
  --version-name "$VERSION_NAME" \
  -A "$ASSETS_DIR" \
  "$BUILD_DIR/res.zip"

echo "==> Compiling Java"
javac --release 8 -classpath "$ANDROID_JAR" -d "$BUILD_DIR/classes" "$JAVA_SRC"

echo "==> Converting to DEX"
(cd "$BUILD_DIR/classes" && jar cf "$BUILD_DIR/classes.jar" .)
"$BUILD_TOOLS/d8" --lib "$ANDROID_JAR" --min-api 24 \
  --output "$BUILD_DIR/dex" "$BUILD_DIR/classes.jar"

echo "==> Adding classes.dex"
(cd "$BUILD_DIR/dex" && zip -q "$BUILD_DIR/aprendizaje-python-unsigned.apk" classes.dex)

echo "==> Aligning APK"
"$BUILD_TOOLS/zipalign" -f -v -p 4 \
  "$BUILD_DIR/aprendizaje-python-unsigned.apk" \
  "$BUILD_DIR/aprendizaje-python-aligned.apk" >/dev/null

if [[ ! -f "$KEYSTORE" ]]; then
  echo "==> Generating debug signing key"
  keytool -genkeypair -v \
    -keystore "$KEYSTORE" \
    -alias aprendizajepython \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass android -keypass android \
    -dname "CN=Aprendizaje Python Debug,O=Aprendizaje Python,C=US" >/dev/null
fi

echo "==> Signing APK"
"$BUILD_TOOLS/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-pass pass:android \
  --key-pass pass:android \
  --ks-key-alias aprendizajepython \
  --out "$OUTPUT" \
  "$BUILD_DIR/aprendizaje-python-aligned.apk"

echo "==> Verifying APK"
"$BUILD_TOOLS/apksigner" verify --verbose "$OUTPUT"
echo ""
echo "Created: $OUTPUT"
ls -lh "$OUTPUT"
