package studio.littleelsewhere.soundscript;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import androidx.annotation.NonNull;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.work.Worker;
import androidx.work.WorkerParameters;
import java.net.HttpURLConnection;
import java.net.URL;

public class UpdateCheckWorker extends Worker {
    public static final String CHANNEL = "ss_updates";

    public UpdateCheckWorker(@NonNull Context ctx, @NonNull WorkerParameters params) {
        super(ctx, params);
    }

    @NonNull
    @Override
    public Result doWork() {
        Context ctx = getApplicationContext();
        SharedPreferences prefs = ctx.getSharedPreferences("ss_update", Context.MODE_PRIVATE);
        if (!prefs.getBoolean("bg_enabled", true)) return Result.success();
        try {
            String latest = fetchLatestTag();
            if (latest == null || latest.isEmpty()) return Result.retry();
            String installed = ctx.getPackageManager()
                    .getPackageInfo(ctx.getPackageName(), 0).versionName;
            String lastNotified = prefs.getString("last_notified", "");
            if (cmp(latest, installed) > 0 && !latest.equals(lastNotified)) {
                prefs.edit().putString("last_notified", latest).apply();
                notifyUpdate(ctx, latest);
            }
            return Result.success();
        } catch (Exception e) {
            return Result.retry();
        }
    }

    /* Legge il tag dal redirect di releases/latest: niente API, niente rate limit. */
    private String fetchLatestTag() throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(
                "https://github.com/elsewhere-s0ph/SoundScript/releases/latest").openConnection();
        c.setInstanceFollowRedirects(false);
        c.setConnectTimeout(15000);
        c.setReadTimeout(15000);
        c.setRequestProperty("User-Agent", "SoundScript-UpdateCheck");
        c.getResponseCode();
        String loc = c.getHeaderField("Location");
        c.disconnect();
        if (loc != null) {
            int i = loc.lastIndexOf("/tag/");
            if (i >= 0) return loc.substring(i + 5);
        }
        return null;
    }

    private int cmp(String a, String b) {
        String[] pa = a.split("\\."), pb = b.split("\\.");
        for (int i = 0; i < 3; i++) {
            int x = i < pa.length ? parseInt(pa[i]) : 0;
            int y = i < pb.length ? parseInt(pb[i]) : 0;
            if (x != y) return x > y ? 1 : -1;
        }
        return 0;
    }
    private int parseInt(String s) { try { return Integer.parseInt(s.replaceAll("[^0-9]", "")); } catch (Exception e) { return 0; } }

    private void notifyUpdate(Context ctx, String tag) {
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel(
                    CHANNEL, "Aggiornamenti", NotificationManager.IMPORTANCE_LOW);
            ch.setDescription("Avvisi di nuova versione di SoundScript");
            nm.createNotificationChannel(ch);
        }
        Intent i = new Intent(ctx, MainActivity.class);
        i.putExtra("ss_open_update", true);
        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent pi = PendingIntent.getActivity(ctx, 1001, i,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        NotificationCompat.Builder b = new NotificationCompat.Builder(ctx, CHANNEL)
                .setSmallIcon(R.drawable.ic_stat_update)
                .setContentTitle("SoundScript " + tag + " disponibile")
                .setContentText("Tocca per scaricare e installare l'aggiornamento.")
                .setAutoCancel(true)
                .setContentIntent(pi);
        try {
            NotificationManagerCompat.from(ctx).notify(2001, b.build());
        } catch (SecurityException ignored) {
            /* permesso notifiche non concesso: salta silenziosamente */
        }
    }
}
