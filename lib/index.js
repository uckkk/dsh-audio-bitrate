import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "音频比特率";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "audio_bitrate",
    description: "音频比特率：按参数精确计算，返回详细结果。",
    parameters: {"use":{"type":"string","description":"用途：语音播客/视频配乐/音乐高品质/无损，默认视频配乐"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const use = a.use || "视频配乐";
  const t = { "语音/播客": 96, "视频配乐": 128, "音乐高品质": 192, "无损": 320 }[use] || 128;
  return { output: { use, recommended_kbps: t, note: "音频码率：语音96kbps够、配乐128、音乐192-320kbps。MP3 320kbps接近无损人耳极限。" } };
})(args),
  }));
}

export { apply, inject, name };
