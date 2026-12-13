import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { formatMillion, formatVnd, normalizeSpend, savingsFor } from "@/lib/share";

export const runtime = "nodejs";
export const alt = "Kết quả ước tính tiết kiệm cùng Xoài Go";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (file: string) => readFile(path.join(process.cwd(), "assets", "fonts", file));

/** Ảnh xem trước khi gửi link qua Zalo/Facebook: ghi đúng con số tiết kiệm của người chia sẻ. */
export default async function Image({ params }: { params: Promise<{ spend: string }> }) {
  const spend = normalizeSpend((await params).spend) ?? 10_000_000;
  const { monthly, yearly } = savingsFor(spend);

  const [medium, extraBold, logo] = await Promise.all([
    font("BeVietnamPro_500Medium.ttf"),
    font("BeVietnamPro_800ExtraBold.ttf"),
    readFile(path.join(process.cwd(), "public", "xoai-app-icon.svg")),
  ]);
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          fontFamily: "BVP",
          color: "#eaf7ef",
          background:
            "radial-gradient(circle at 92% 8%, rgba(255,201,40,.35), transparent 40%), radial-gradient(circle at 0% 100%, rgba(61,220,132,.25), transparent 45%), linear-gradient(135deg, #0b3320 0%, #0f5132 55%, #0a7a3d 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img src={logoSrc} width={64} height={64} alt="" />
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, color: "#fff" }}>
            Xoài <span style={{ color: "#ffc928", marginLeft: 10 }}>Go</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, fontWeight: 500, color: "#cdeedb" }}>Gia đình mình ước tính tiết kiệm</div>
          <div style={{ display: "flex", alignItems: "baseline", marginTop: 6 }}>
            <span style={{ fontSize: 112, fontWeight: 800, color: "#ffd84d", letterSpacing: -3 }}>{formatVnd(yearly)}</span>
            <span style={{ fontSize: 40, fontWeight: 800, color: "#fff", marginLeft: 16 }}>/ năm</span>
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 500, color: "#eaf7ef", marginTop: 10 }}>
            ≈ {formatVnd(monthly)} mỗi tháng · chi tiêu {formatMillion(spend)}/tháng
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              padding: "14px 28px",
              borderRadius: 999,
              background: "linear-gradient(110deg, #ffe066, #f59a23)",
              color: "#2b1a00",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            Thử tính cho nhà bạn
          </div>
          <div style={{ display: "flex", fontSize: 22, fontWeight: 500, color: "rgba(255,255,255,.6)" }}>
            Ước tính tham khảo · Đà Nẵng
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "BVP", data: medium, weight: 500, style: "normal" },
        { name: "BVP", data: extraBold, weight: 800, style: "normal" },
      ],
    },
  );
}
