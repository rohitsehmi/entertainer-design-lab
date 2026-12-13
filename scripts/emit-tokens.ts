import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildComponentSpecDocument } from "../contracts/component-spec";
import { buildMarqueeDocument } from "../contracts/marquee";
import { buildComponentContract } from "../contracts/document";
import { renderTokensCss } from "../foundations/tokens/css";
import { buildDtcgDocument } from "../foundations/tokens/dtcg";
import { buildPlatformDocument, renderAndroidColors, renderIosTokens } from "../foundations/tokens/platform";

const tokensDirectory = join(process.cwd(), "foundations/tokens/generated");
mkdirSync(tokensDirectory, { recursive: true });
writeFileSync(join(tokensDirectory, "tokens.css"), renderTokensCss());
writeFileSync(join(tokensDirectory, "tokens.dtcg.json"), `${JSON.stringify(buildDtcgDocument(), null, 2)}\n`);
writeFileSync(join(tokensDirectory, "tokens.platform.json"), `${JSON.stringify(buildPlatformDocument(), null, 2)}\n`);
writeFileSync(join(tokensDirectory, "tokens.ios.swift"), renderIosTokens());
writeFileSync(join(tokensDirectory, "tokens.android.xml"), renderAndroidColors("light"));
writeFileSync(join(tokensDirectory, "tokens.android-night.xml"), renderAndroidColors("dark"));

const contractsDirectory = join(process.cwd(), "contracts/generated");
mkdirSync(contractsDirectory, { recursive: true });
writeFileSync(join(contractsDirectory, "components.json"), `${JSON.stringify(buildComponentContract(), null, 2)}\n`);
writeFileSync(join(contractsDirectory, "marquee.json"), `${JSON.stringify(buildMarqueeDocument(), null, 2)}\n`);
writeFileSync(join(contractsDirectory, "component-spec.json"), `${JSON.stringify(buildComponentSpecDocument(), null, 2)}\n`);
console.log("Wrote token CSS, DTCG JSON, platform names, the component contract, the Marquee map, and the component spec.");
