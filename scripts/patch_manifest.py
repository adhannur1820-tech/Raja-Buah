# Menyesuaikan AndroidManifest hasil "npx cap add android":
# 1) ID aplikasi AdMob (ID UJI resmi Google), 2) layar dikunci tegak.
import pathlib
p = pathlib.Path("android/app/src/main/AndroidManifest.xml")
s = p.read_text(encoding="utf-8")
meta = ('<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" '
        'android:value="ca-app-pub-3940256099942544~3347511713"/>')
if "gms.ads.APPLICATION_ID" not in s:
    s = s.replace("</application>", "    " + meta + "\n    </application>", 1)
if "screenOrientation" not in s:
    s = s.replace("<activity", '<activity android:screenOrientation="portrait"', 1)
p.write_text(s, encoding="utf-8")
print("Manifest dipatch")
