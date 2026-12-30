package com.hamo.day;

import android.app.Activity;
import android.content.ClipData;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Matrix;
import android.media.ExifInterface;
import android.net.Uri;
import android.util.Base64;
import java.io.DataInputStream;
import java.io.FileInputStream;
import android.graphics.pdf.PdfRenderer;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import android.webkit.JavascriptInterface;
import android.webkit.MimeTypeMap;
import android.webkit.WebView;
import android.widget.Toast;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONObject;

/** ملفات وصور مواد الكلية. بتتحفظ جوه فولدر التطبيق (lectures) بالبادئة col_ عشان مزوّد الملفات الحالي يفتحها. */
public class Files {
    private static final int REQ = 92;
    private static WebView web;
    private final Activity act;

    private Files(Activity a) { act = a; }

    public static void install(Activity a, WebView w) {
        web = w;
        w.addJavascriptInterface(new Files(a), "HamoFiles");
    }

    private static File dir(Context c) {
        File d = new File(c.getExternalFilesDir(null), "lectures");
        d.mkdirs();
        return d;
    }

    private static SharedPreferences sp(Context c) { return c.getSharedPreferences("hamo_files", 0); }

    private static boolean ours(String f) { return f != null && f.startsWith("col_") && f.indexOf('/') < 0; }

    @JavascriptInterface
    public void pick(final String key) {
        sp(act).edit().putString("key", key).commit();
        act.runOnUiThread(new Runnable() {
            public void run() {
                try {
                    Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                    i.addCategory(Intent.CATEGORY_OPENABLE);
                    i.setType("*/*");
                    i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                    act.startActivityForResult(i, REQ);
                } catch (Exception e) {
                    Toast.makeText(act, "مفيش تطبيق لاختيار الملفات", Toast.LENGTH_LONG).show();
                }
            }
        });
    }

    public static void result(final Activity a, int req, int res, Intent data) {
        if (req != REQ || res != Activity.RESULT_OK || data == null) return;
        final List<Uri> uris = new ArrayList<Uri>();
        ClipData clip = data.getClipData();
        if (clip != null) for (int i = 0; i < clip.getItemCount(); i++) uris.add(clip.getItemAt(i).getUri());
        else if (data.getData() != null) uris.add(data.getData());
        Toast.makeText(a, "جاري حفظ الملفات…", Toast.LENGTH_SHORT).show();
        new Thread(new Runnable() {
            public void run() {
                JSONArray out = new JSONArray();
                int failed = 0;
                for (int i = 0; i < uris.size(); i++) {
                    try { out.put(copy(a, uris.get(i), i)); } catch (Exception e) { failed++; }
                }
                try {
                    JSONObject batch = new JSONObject();
                    batch.put("key", sp(a).getString("key", ""));
                    batch.put("files", out);
                    batch.put("failed", failed);
                    synchronized (Files.class) {
                        JSONArray q = new JSONArray(sp(a).getString("pending", "[]"));
                        q.put(batch);
                        sp(a).edit().putString("pending", q.toString()).commit();
                    }
                } catch (Exception e) { return; }
                final WebView w = web;
                if (w != null) w.post(new Runnable() {
                    public void run() { w.evaluateJavascript("window.__colDrain&&window.__colDrain()", null); }
                });
            }
        }).start();
    }

    private static JSONObject copy(Context c, Uri u, int n) throws Exception {
        String name = "ملف";
        Cursor cur = c.getContentResolver().query(u, null, null, null, null);
        if (cur != null) {
            if (cur.moveToFirst()) {
                int k = cur.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                if (k >= 0 && cur.getString(k) != null) name = cur.getString(k);
            }
            cur.close();
        }
        String mime = c.getContentResolver().getType(u);
        String ext = "";
        int dot = name.lastIndexOf('.');
        if (dot >= 0) ext = name.substring(dot + 1).toLowerCase(java.util.Locale.US);
        if (ext.length() == 0 && mime != null) ext = MimeTypeMap.getSingleton().getExtensionFromMimeType(mime);
        if (ext == null || !ext.matches("[a-z0-9]{1,8}")) ext = "bin";
        if (mime == null) mime = mimeOf(ext);
        String id = "col_" + System.currentTimeMillis() + "_" + n;
        File f = new File(dir(c), id + "." + ext);
        InputStream in = c.getContentResolver().openInputStream(u);
        OutputStream os = new FileOutputStream(f);
        boolean done = false;
        try {
            byte[] b = new byte[65536];
            int r;
            while ((r = in.read(b)) > 0) os.write(b, 0, r);
            done = true;
        } finally {
            os.close();
            in.close();
            if (!done) f.delete();
        }
        JSONObject o = new JSONObject();
        o.put("f", f.getName());
        o.put("n", name);
        o.put("m", mime);
        o.put("s", f.length());
        if (mime.startsWith("image/")) {
            String t = thumb(c, f, id + "_t.jpg");
            if (t != null) o.put("t", t);
        }
        return o;
    }

    private static String thumb(Context c, File src, String out) {
        try {
            BitmapFactory.Options o = new BitmapFactory.Options();
            o.inJustDecodeBounds = true;
            BitmapFactory.decodeFile(src.getPath(), o);
            o.inSampleSize = Math.max(1, Math.min(o.outWidth, o.outHeight) / 240);
            o.inJustDecodeBounds = false;
            Bitmap b = BitmapFactory.decodeFile(src.getPath(), o);
            if (b == null) return null;
            int rot = 0;
            try {
                int e = new ExifInterface(src.getPath()).getAttributeInt(ExifInterface.TAG_ORIENTATION, 1);
                rot = e == 6 ? 90 : e == 3 ? 180 : e == 8 ? 270 : 0;
            } catch (Exception ignored) { }
            if (rot != 0) {
                Matrix m = new Matrix();
                m.postRotate(rot);
                b = Bitmap.createBitmap(b, 0, 0, b.getWidth(), b.getHeight(), m, true);
            }
            FileOutputStream s = new FileOutputStream(new File(dir(c), out));
            b.compress(Bitmap.CompressFormat.JPEG, 80, s);
            s.close();
            return out;
        } catch (Throwable e) {
            return null;
        }
    }

    /** يرجّع الملفات اللي لسه ما اتسجلتش في بيانات التطبيق ويمسح الطابور. */
    @JavascriptInterface
    public String takePending() {
        synchronized (Files.class) {
            String q = sp(act).getString("pending", "[]");
            sp(act).edit().remove("pending").commit();
            return q;
        }
    }

    @JavascriptInterface
    public String url(String f) { return ours(f) ? Uri.fromFile(new File(dir(act), f)).toString() : ""; }

    @JavascriptInterface
    public void remove(String f) { if (ours(f)) new File(dir(act), f).delete(); }

    @JavascriptInterface
    public void open(final String f, final String mime) {
        act.runOnUiThread(new Runnable() {
            public void run() {
                if (!ours(f) || !new File(dir(act), f).exists()) {
                    Toast.makeText(act, "الملف مش موجود على الجهاز", Toast.LENGTH_LONG).show();
                    return;
                }
                try {
                    Intent i = new Intent(Intent.ACTION_VIEW);
                    i.setDataAndType(Uri.parse("content://com.hamo.day.files/" + Uri.encode(f)), mime);
                    i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    act.startActivity(i);
                } catch (Exception e) {
                    Toast.makeText(act, "مفيش تطبيق على التليفون يفتح النوع ده", Toast.LENGTH_LONG).show();
                }
            }
        });
    }

    /** عدد صفحات كتاب PDF، أو 0 لو مش بيتفتح. */
    @JavascriptInterface
    public synchronized int pages(String f) {
        if (!ours(f)) return 0;
        try {
            ParcelFileDescriptor fd = ParcelFileDescriptor.open(new File(dir(act), f), ParcelFileDescriptor.MODE_READ_ONLY);
            PdfRenderer r = new PdfRenderer(fd);
            int n = r.getPageCount();
            r.close();
            fd.close();
            return n;
        } catch (Throwable e) { return 0; }
    }

    /** يرسم صفحة (من 0) كصورة في الكاش ويرجّع عنوانها. */
    @JavascriptInterface
    public synchronized String page(String f, int n) {
        if (!ours(f)) return "";
        try {
            File cache = new File(act.getCacheDir(), "pg");
            cache.mkdirs();
            File out = new File(cache, f + "_" + n + ".jpg");
            if (!out.exists()) {
                ParcelFileDescriptor fd = ParcelFileDescriptor.open(new File(dir(act), f), ParcelFileDescriptor.MODE_READ_ONLY);
                PdfRenderer r = new PdfRenderer(fd);
                PdfRenderer.Page p = r.openPage(n);
                int w = 1400;
                int h = Math.min(3200, Math.max(1, w * p.getHeight() / p.getWidth()));
                Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
                b.eraseColor(0xffffffff);
                p.render(b, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY);
                p.close();
                r.close();
                fd.close();
                FileOutputStream s = new FileOutputStream(out);
                b.compress(Bitmap.CompressFormat.JPEG, 88, s);
                s.close();
                b.recycle();
            }
            return Uri.fromFile(out).toString();
        } catch (Throwable e) { return ""; }
    }

    /** محتوى ملف أو صفحة كتاب كـ base64 للمساعد الذكي (لحد 4 ميجا). */
    @JavascriptInterface
    public String data(String f) { return ours(f) ? b64(new File(dir(act), f)) : ""; }

    @JavascriptInterface
    public String pageData(String f, int n) {
        String u = page(f, n);
        return u.length() == 0 ? "" : b64(new File(Uri.parse(u).getPath()));
    }

    private static String b64(File file) {
        if (file.length() <= 0 || file.length() > 4L * 1024 * 1024) return "";
        try {
            byte[] b = new byte[(int) file.length()];
            DataInputStream in = new DataInputStream(new FileInputStream(file));
            try { in.readFully(b); } finally { in.close(); }
            return Base64.encodeToString(b, Base64.NO_WRAP);
        } catch (Exception e) { return ""; }
    }

    private static String mimeOf(String ext) {
        String m = MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
        return m == null ? "application/octet-stream" : m;
    }

    /* بيستخدمهم مزوّد الملفات */
    public static String type(Uri u) {
        String f = u.getLastPathSegment();
        if (!ours(f)) return "audio/mp4";
        return mimeOf(f.substring(f.lastIndexOf('.') + 1));
    }

    public static Cursor query(Context c, Uri u) {
        String f = u.getLastPathSegment();
        if (!ours(f)) return null;
        MatrixCursor m = new MatrixCursor(new String[] { OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE });
        m.addRow(new Object[] { f, new File(dir(c), f).length() });
        return m;
    }
}
