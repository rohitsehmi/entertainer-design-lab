import CoreText
import SwiftUI

@main
struct MarqueeLabApp: App {
  init() {
    LabType.register()
  }

  var body: some Scene {
    WindowGroup {
      OfferSpecimen()
    }
  }
}

enum LabType {
  static var heading = "Inter Tight"

  static func register() {
    guard let url = Bundle.main.url(forResource: "InterTight-Bold", withExtension: "ttf") else { return }
    CTFontManagerRegisterFontsForURL(url as CFURL, .process, nil)
    guard let descriptors = CTFontManagerCreateFontDescriptorsFromURL(url as CFURL) as? [CTFontDescriptor],
          let descriptor = descriptors.first,
          let name = CTFontDescriptorCopyAttribute(descriptor, kCTFontFamilyNameAttribute) as? String
    else { return }
    heading = name
  }
}

struct LabPaint {
  let canvas: Color
  let surface: Color
  let ink: Color
  let secondary: Color
  let border: Color
  let borderStrong: Color
  let action: Color
  let onAction: Color

  static func current(_ scheme: ColorScheme) -> LabPaint {
    if scheme == .dark {
      return LabPaint(
        canvas: Color(hex: 0x161616),
        surface: Color(hex: 0x1F1F1F),
        ink: .white,
        secondary: Color(hex: 0xA3A3A3),
        border: Color(hex: 0x2E2E2E),
        borderStrong: Color(hex: 0x6E6E6E),
        action: Color(hex: 0x0866FF),
        onAction: .white
      )
    }
    return LabPaint(
      canvas: .white,
      surface: .white,
      ink: Color(hex: 0x282828),
      secondary: Color(hex: 0x737373),
      border: Color(hex: 0xC7C7C7),
      borderStrong: Color(hex: 0x8A8A8A),
      action: Color(hex: 0x0866FF),
      onAction: .white
    )
  }
}

struct OfferSpecimen: View {
  @Environment(\.colorScheme) private var scheme
  private let chips = ["All offers", "Dining", "Activities", "Wellness", "Hotels"]

  var body: some View {
    let paint = LabPaint.current(scheme)
    ScrollView {
      VStack(alignment: .leading, spacing: 16) {
        Text("Category")
          .font(.system(size: 12))
          .foregroundStyle(paint.secondary)
        Flow(spacing: 8) {
          ForEach(chips, id: \.self) { chip in
            Chip(label: chip, selected: chip == "All offers", paint: paint)
          }
        }
        OfferCard(paint: paint)
        Text("Redeem")
          .font(.system(size: 16, weight: .semibold))
          .foregroundStyle(paint.onAction)
          .frame(minHeight: 44)
          .padding(.horizontal, 16)
          .background(paint.action, in: RoundedRectangle(cornerRadius: 8))
        Text("Lab specimen. Not a screen from the product app.")
          .font(.system(size: 12))
          .foregroundStyle(paint.secondary)
      }
      .padding(24)
      .frame(maxWidth: .infinity, alignment: .leading)
    }
    .background(paint.canvas)
  }
}

struct OfferCard: View {
  let paint: LabPaint

  var body: some View {
    VStack(alignment: .leading, spacing: 0) {
      Image("WildWadi")
        .resizable()
        .scaledToFill()
        .frame(maxWidth: .infinity)
        .frame(height: 180)
        .clipped()
      VStack(alignment: .leading, spacing: 8) {
        HStack {
          Text("Dining")
          Spacer()
          Text("1.2 km")
        }
        .font(.system(size: 12, weight: .medium))
        .foregroundStyle(paint.secondary)
        Text("Two main courses")
          .font(.custom(LabType.heading, size: 20))
          .foregroundStyle(paint.ink)
        Text("Illustrative restaurant")
          .font(.system(size: 15))
          .foregroundStyle(paint.secondary)
      }
      .padding(16)
    }
    .background(paint.surface)
    .clipShape(RoundedRectangle(cornerRadius: 16))
    .overlay(RoundedRectangle(cornerRadius: 16).stroke(paint.border, lineWidth: 1))
  }
}

struct Chip: View {
  let label: String
  let selected: Bool
  let paint: LabPaint

  var body: some View {
    Text(label)
      .font(.system(size: 15))
      .foregroundStyle(selected ? paint.onAction : paint.ink)
      .frame(minHeight: 44)
      .padding(.horizontal, 16)
      .background(selected ? paint.action : paint.surface, in: RoundedRectangle(cornerRadius: 8))
      .overlay(RoundedRectangle(cornerRadius: 8).stroke(selected ? Color.clear : paint.borderStrong, lineWidth: 1))
  }
}

struct Flow: Layout {
  var spacing: CGFloat = 8

  func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
    let width = proposal.width ?? 0
    var x: CGFloat = 0
    var y: CGFloat = 0
    var row: CGFloat = 0
    for view in subviews {
      let size = view.sizeThatFits(.unspecified)
      if x > 0, x + size.width > width {
        x = 0
        y += row + spacing
        row = 0
      }
      row = max(row, size.height)
      x += size.width + spacing
    }
    return CGSize(width: width, height: y + row)
  }

  func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
    var x = bounds.minX
    var y = bounds.minY
    var row: CGFloat = 0
    for view in subviews {
      let size = view.sizeThatFits(.unspecified)
      if x > bounds.minX, x + size.width > bounds.maxX {
        x = bounds.minX
        y += row + spacing
        row = 0
      }
      view.place(at: CGPoint(x: x, y: y), proposal: ProposedViewSize(size))
      row = max(row, size.height)
      x += size.width + spacing
    }
  }
}

extension Color {
  init(hex: UInt) {
    self.init(
      red: Double((hex >> 16) & 0xFF) / 255,
      green: Double((hex >> 8) & 0xFF) / 255,
      blue: Double(hex & 0xFF) / 255
    )
  }
}
