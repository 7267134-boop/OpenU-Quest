package app.courseman.learn;

import android.Manifest;
import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;

import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;

import java.util.Calendar;

/**
 * Local daily study reminder receiver & scheduler (100% on-device, $0 backend cost).
 * Uses AlarmManager.setInexactRepeating (Play Store friendly, no exact-alarm exemption needed).
 */
public class StudyReminderReceiver extends BroadcastReceiver {

    public static final String CHANNEL_ID = "courseman_daily_reminders";
    private static final String PREFS_NAME = "courseman_reminders_v1";
    private static final int REQ_CODE_BASE = 4100;

    @Override
    public void onReceive(Context context, Intent intent) {
        if (context == null || intent == null) return;
        String action = intent.getAction();
        if (Intent.ACTION_BOOT_COMPLETED.equals(action)) {
            rescheduleSavedReminder(context);
            return;
        }

        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        if (!prefs.getBoolean("enabled", false)) return;

        String title = prefs.getString("courseTitle", "קורסמן");
        ensureChannel(context);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS)
                    != PackageManager.PERMISSION_GRANTED) {
                return;
            }
        }

        Intent openIntent = new Intent(context, MainActivity.class);
        openIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT
                | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0);
        PendingIntent contentPi = PendingIntent.getActivity(context, REQ_CODE_BASE + 1, openIntent, piFlags);

        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, CHANNEL_ID)
                .setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle("📚 זמן ללמוד בקורסמן — " + title)
                .setContentText("שמור על הרצף היומי שלך! 15 דקות תרגול או האזנה במצב פודקאסט.")
                .setPriority(NotificationCompat.PRIORITY_DEFAULT)
                .setAutoCancel(true)
                .setContentIntent(contentPi);

        try {
            NotificationManagerCompat.from(context).notify(REQ_CODE_BASE + 2, builder.build());
        } catch (SecurityException ignored) {
        }
    }

    public static void ensureChannel(Context context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel ch = new NotificationChannel(
                    CHANNEL_ID,
                    "תזכורות לימוד יומיות",
                    NotificationManager.IMPORTANCE_DEFAULT
            );
            ch.setDescription("תזכורות יומיות מקומיות לשמירה על רצף הלמידה בקורסמן");
            NotificationManager nm = context.getSystemService(NotificationManager.class);
            if (nm != null) {
                nm.createNotificationChannel(ch);
            }
        }
    }

    public static void scheduleOrCancel(Context context, String courseId, String courseTitle, int hour, int minute, boolean enabled) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit()
                .putString("courseId", courseId != null ? courseId : "")
                .putString("courseTitle", courseTitle != null ? courseTitle : "קורסמן")
                .putInt("hour", Math.max(0, Math.min(23, hour)))
                .putInt("minute", Math.max(0, Math.min(59, minute)))
                .putBoolean("enabled", enabled)
                .apply();

        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        PendingIntent pi = buildAlarmPendingIntent(context);
        am.cancel(pi);

        if (!enabled) return;

        ensureChannel(context);
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, Math.max(0, Math.min(23, hour)));
        cal.set(Calendar.MINUTE, Math.max(0, Math.min(59, minute)));
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        if (cal.getTimeInMillis() <= System.currentTimeMillis() + 5000L) {
            cal.add(Calendar.DAY_OF_YEAR, 1);
        }

        am.setInexactRepeating(
                AlarmManager.RTC_WAKEUP,
                cal.getTimeInMillis(),
                AlarmManager.INTERVAL_DAY,
                pi
        );
    }

    public static void rescheduleSavedReminder(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        if (!prefs.getBoolean("enabled", false)) return;
        scheduleOrCancel(
                context,
                prefs.getString("courseId", ""),
                prefs.getString("courseTitle", "קורסמן"),
                prefs.getInt("hour", 20),
                prefs.getInt("minute", 0),
                true
        );
    }

    private static PendingIntent buildAlarmPendingIntent(Context context) {
        Intent i = new Intent(context, StudyReminderReceiver.class);
        i.setAction("app.courseman.learn.ACTION_DAILY_REMINDER");
        int flags = PendingIntent.FLAG_UPDATE_CURRENT
                | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0);
        return PendingIntent.getBroadcast(context, REQ_CODE_BASE, i, flags);
    }
}
