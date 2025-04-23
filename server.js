// إنشاء خادم Node.js باستخدام Express
const express = require('express');
const axios = require('axios');
const app = express();
const port = 3000;

// إعداد الخادم لقبول طلبات POST
app.use(express.json());
app.use(express.static('public')); // لتقديم ملفات HTML و CSS

// إعداد نقطة النهاية لتشغيل الكود عبر JDoodle
app.post('/run', async (req, res) => {
  const { code } = req.body;  // الكود الذي سيقوم المستخدم بكتابته

  const clientId = '199a84ca532913d4aae011d70a5c25c';
  const clientSecret = '3658d345a96c39f15a7d5c56dc47cfd853e70a7aaf6716db3ad1ead4b8c9e35a';
  
  const data = {
    clientId: clientId,
    clientSecret: clientSecret,
    script: code,
    language: "java",
    versionIndex: "3"  // Java 8
  };

  try {
    const response = await axios.post("https://api.jdoodle.com/v1/execute", data);
    res.json(response.data);  // إرسال الاستجابة إلى العميل
  } catch (err) {
    res.status(500).json({ error: "حدث خطأ أثناء تنفيذ الكود" });
  }
});

// تشغيل الخادم على المنفذ 3000
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
