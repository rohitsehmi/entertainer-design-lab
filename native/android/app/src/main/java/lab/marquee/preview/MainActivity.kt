package lab.marquee.preview

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.foundation.layout.Spacer
import androidx.compose.material3.Text
import androidx.compose.ui.text.font.Font

private data class LabPaint(
    val canvas: Color,
    val surface: Color,
    val ink: Color,
    val secondary: Color,
    val border: Color,
    val borderStrong: Color,
    val action: Color,
    val onAction: Color,
)

private val LightPaint = LabPaint(
    canvas = Color.White,
    surface = Color.White,
    ink = Color(0xFF282828),
    secondary = Color(0xFF737373),
    border = Color(0xFFC7C7C7),
    borderStrong = Color(0xFF8A8A8A),
    action = Color(0xFF0866FF),
    onAction = Color.White,
)

private val DarkPaint = LabPaint(
    canvas = Color(0xFF161616),
    surface = Color(0xFF1F1F1F),
    ink = Color.White,
    secondary = Color(0xFFA3A3A3),
    border = Color(0xFF2E2E2E),
    borderStrong = Color(0xFF6E6E6E),
    action = Color(0xFF0866FF),
    onAction = Color.White,
)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { OfferSpecimen() }
    }
}

@Composable
private fun OfferSpecimen() {
    val paint = if (isSystemInDarkTheme()) DarkPaint else LightPaint
    val heading = FontFamily(Font(R.font.inter_tight_bold))
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(paint.canvas)
            .verticalScroll(rememberScrollState())
            .padding(24.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        Text("Category", color = paint.secondary, fontSize = 12.sp)
        Chips(paint)
        OfferCard(paint, heading)
        Box(
            modifier = Modifier
                .heightIn(min = 44.dp)
                .clip(RoundedCornerShape(8.dp))
                .background(paint.action)
                .padding(horizontal = 16.dp),
            contentAlignment = Alignment.Center,
        ) {
            Text("Redeem", color = paint.onAction, fontSize = 16.sp, fontWeight = FontWeight.SemiBold)
        }
        Text(
            "Lab specimen. Not a screen from the product app.",
            color = paint.secondary,
            fontSize = 12.sp,
        )
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun Chips(paint: LabPaint) {
    val chips = listOf("All offers", "Dining", "Activities", "Wellness", "Hotels")
    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        chips.forEach { label ->
            val selected = label == "All offers"
            Text(
                label,
                color = if (selected) paint.onAction else paint.ink,
                fontSize = 15.sp,
                modifier = Modifier
                    .heightIn(min = 44.dp)
                    .clip(RoundedCornerShape(8.dp))
                    .background(if (selected) paint.action else paint.surface)
                    .border(
                        1.dp,
                        if (selected) Color.Transparent else paint.borderStrong,
                        RoundedCornerShape(8.dp),
                    )
                    .padding(horizontal = 16.dp)
                    .padding(vertical = 10.dp),
            )
        }
    }
}

@Composable
private fun OfferCard(paint: LabPaint, heading: FontFamily) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .background(paint.surface)
            .border(1.dp, paint.border, RoundedCornerShape(16.dp)),
    ) {
        Image(
            painter = painterResource(R.drawable.wild_wadi_hero),
            contentDescription = "Wild Wadi",
            contentScale = ContentScale.Crop,
            modifier = Modifier
                .fillMaxWidth()
                .height(180.dp),
        )
        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Row(modifier = Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                Text("Dining", color = paint.secondary, fontSize = 12.sp, fontWeight = FontWeight.Medium)
                Spacer(modifier = Modifier.weight(1f))
                Text("1.2 km", color = paint.secondary, fontSize = 12.sp, fontWeight = FontWeight.Medium)
            }
            Text(
                "Two main courses",
                color = paint.ink,
                fontFamily = heading,
                fontSize = 20.sp,
                style = TextStyle(lineHeight = 26.sp),
            )
            Text("Illustrative restaurant", color = paint.secondary, fontSize = 15.sp)
        }
    }
}
