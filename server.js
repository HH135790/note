const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// 中间件
app.use(cors());
app.use(express.json());

// 存储想法（在实际应用中应该使用数据库）
let thoughts = [];

// 调用DeepSeek API整合想法
async function integrateThoughtsWithAI(fragments) {
  try {
    const prompt = `请将以下碎片化的想法整合成一段连贯、有逻辑的思考笔记。保持原意的同时使其更加完整和有条理：\n\n${fragments.join('\n')}`;

    const response = await axios.post(
      process.env.DEEPSEEK_API_URL,
      {
        model: "deepseek-chat",
        messages: [
          {
            role: "system",
            content: "你是一个善于整理和整合碎片化想法的助手。请将用户提供的零散想法整合成一段连贯、有深度的思考笔记。"
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('DeepSeek API Error:', error.response?.data || error.message);
    throw new Error('AI整合失败，请稍后重试');
  }
}

// 路由
app.get('/api/thoughts', (req, res) => {
  res.json(thoughts);
});

app.post('/api/thoughts', async (req, res) => {
  try {
    const { fragments, title } = req.body;

    if (!fragments || !Array.isArray(fragments) || fragments.length === 0) {
      return res.status(400).json({ error: '请提供至少一个想法片段' });
    }

    // 调用AI整合想法
    const integratedContent = await integrateThoughtsWithAI(fragments);

    const newThought = {
      id: Date.now().toString(),
      title: title || `思考笔记 ${new Date().toLocaleString()}`,
      fragments,
      integratedContent,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    thoughts.unshift(newThought); // 新笔记放在最前面
    thoughts = thoughts.slice(0, 100); // 只保留最近的100条

    res.json(newThought);
  } catch (error) {
    console.error('Error creating thought:', error);
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/thoughts/:id', (req, res) => {
  const { id } = req.params;
  thoughts = thoughts.filter(thought => thought.id !== id);
  res.json({ message: '删除成功' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});