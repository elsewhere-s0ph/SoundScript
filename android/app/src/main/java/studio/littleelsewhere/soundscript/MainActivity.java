package studio.littleelsewhere.soundscript;

import android.content.Intent;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    registerPlugin(ShareReceiverPlugin.class);
    registerPlugin(SelfUpdatePlugin.class);
    super.onCreate(savedInstanceState);
    handleUpdateIntent(getIntent());
  }

  @Override
  public void onNewIntent(Intent intent) {
    super.onNewIntent(intent);
    handleUpdateIntent(intent);
  }

  private void handleUpdateIntent(Intent i) {
    if (i != null && i.getBooleanExtra("ss_open_update", false)) {
      getSharedPreferences("ss_update", MODE_PRIVATE)
        .edit().putBoolean("open_update", true).apply();
    }
  }
}
