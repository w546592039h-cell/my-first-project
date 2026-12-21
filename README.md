
  <!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI自媒体助手</title>
<style>
body {
  background:#101827;
  color:white;
  font-family:Arial,sans-serif;
  padding:25px;
}
h1 {color:#38bdf8;text-align:center;}
p {color:#cbd5e1;}
textarea {
  width:100%;
  height:130px;
  padding:12px;
  box-sizing:border-box;
  border-radius:10px;
  font-size:16px;
}
button {
  width:100%;
  padding:15px;
  margin-top:15px;
  background:#0ea5e9;
  color:white;
  border:0;
  border-radius:10px;
  font-size:17px;
}
</style>
</head>
<body>
<h1>AI自媒体助手</h1>
<p>欢迎使用你的第一个 AI 创作工具！</p>

<h3>请输入创作主题：</h3>
<textarea id="topic" placeholder="例如：人工智能未来的发展"></textarea>

<button onclick="createText()">生成创作需求</button>

<p id="result"></p>

<script>
function createText() {
  let topic = document.getElementById("topic").value;
  if (!topic.trim()) {
    alert("请先输入主题！");
    return;
  }
  document.getElementById("result").innerText =
    "你的创作主题是：" + topic +
    "。下一步我们将接入 AI，自动生成文章和视频文案。";
}
</script>
</body>
</html>
