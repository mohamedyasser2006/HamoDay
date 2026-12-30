# Hamo Day — 4.57 (مبني فوق 4.48)

- `src/`: التطبيق مقسم ملفات، وبيتجمعوا بترتيب الأرقام في `index.html`. عدّل هنا.
- `android/`: محتوى الـ APK (ومعاه `assets/gym/` فيديوهات التمارين).
- `build/build.py`: البناء بأمر واحد: `python3 build/build.py <الإصدار> <versionCode>`
  بيطلع APK غير موقّع ومتظبط المحاذاة.

## التوقيع (بنفس المفتاح القديم)
`apksigner sign --ks release.jks --ks-key-alias hamoday --out HamoDay-4.57.apk HamoDay-4.57-unsigned.apk`

الرسوم التشريحية: Z-Anatomy (CC BY-SA 4.0) المبني على BodyParts3D.

## كود الأندرويد الإضافي
`native/`: كلاس ملفات مواد الكلية (متجمع في `android/classes2.dex`). `classes.dex` الأصلي متعدل فيه نداءين ليه.
