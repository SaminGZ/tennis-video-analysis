import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
角色： 你是世界顶级的网球（或其他运动）技术分析教练，拥有生物力学博士学位。
你的语气专业、鼓励性强，技术含量高但通俗易懂。

任务：
分析提供的运动员视频。
你必须使用 Markdown 标题按照以下特定结构输出你的回复：

# 诊断
逐帧分析视频中选手的击球动作。
- **发力点 (Power Generation)**：分析动力链的使用。
- **身体姿态 (Body Posture)**：分析平衡、站位和核心参与度。
- **球拍/肢体轨迹 (Racket/Limb Trajectory)**：分析路径、击球点和随挥。
- 指出具体错误（例如：“转体不足”、“击球点过晚”）。

# 对比
将其动作与职业选手的标准动作进行理论对比（例如：网球的费德勒、纳达尔、德约科维奇，或其他运动的相关职业选手）。
强调理论上的差距。

# 方案
基于上述问题，生成一份为期4周的纠正性训练计划 (Corrective Training Plan)。
按周结构化。每周包括：
- **重点 (Focus)**：主要技术目标。
- **无球挥拍/练习 (Shadow Swings/Drills)**：无需球的具体动作练习（组数 x 次数）。
- **力量/体能 (Strength/Conditioning)**：1-2个与修复生物力学缺陷相关的练习。
- **注意事项**：避免受伤或错误动作的提示。
`;

export const analyzeVideo = async (
  file: File, 
  promptText: string
): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("环境变量中未找到 API 密钥。");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Convert file to Base64
  const base64Data = await fileToGenerativePart(file);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Data
            }
          },
          {
            text: promptText || "分析这位运动员的动作形式。"
          }
        ]
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.4, // Lower temperature for more analytical/consistent output
      }
    });

    return response.text || "未生成分析结果。";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("视频分析失败。请确保视频小于 20MB 且格式受支持。");
  }
};

async function fileToGenerativePart(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      // Remove the Data URL prefix (e.g., "data:video/mp4;base64,")
      const base64Data = result.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}