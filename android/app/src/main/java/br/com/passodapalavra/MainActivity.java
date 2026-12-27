package br.com.passodapalavra;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Depois do super: antes dele, o Android criaria a barra de título da tela de abertura.
        EdgeToEdge.enable(this);
    }
}
