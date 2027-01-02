
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Creator Resources | Prince MHARKY AI</title>
<style>
*{box-sizing:border-box}
body{margin:0;padding:25px;background:#08111f;color:white;font-family:Arial,sans-serif}
main{max-width:850px;margin:35px auto}
h1{color:#d8b45b}
.card{background:#111e30;border:1px solid #34445a;border-radius:14px;padding:22px;margin-top:20px}
button{background:#d8b45b;color:#08111f;border:0;border-radius:8px;padding:13px 20px;font-weight:bold;cursor:pointer}
button:disabled{opacity:.5;cursor:not-allowed}
a{color:#d8b45b}
#status{color:#cbd5e1;line-height:1.6}
</style>
</head>
<body>
<main>
<h1>PRINCE MHARKY AI</h1>
<h2>Creator Resources Library</h2>
<p>Premium AI tools and resources for content creators.</p>

<div class="card">
<h3>Claude Creator Skills Pack</h3>
<p>8 specialized Claude Skills for AI video production, animation, storytelling, character design and Google Flow.</p>
<button id="downloadBtn" disabled>
DOWNLOAD CLAUDE SKILLS ZIP
</button>
<p id="status">Connecting to your account...</p>
</div>

<p><a href="library.html">← Back to Academy Library</a></p>
</main>

<script type="module">
import { supabase } from "./config.js";

const btn = document.getElementById("downloadBtn");
const status = document.getElementById("status");

async function checkAccess(){
 try {
  const {data:{user},error} = await supabase.auth.getUser();

  if(error) throw error;

  if(!user){
   status.textContent = "Please log in to access your resources.";
   return;
  }

  const {data,error:purchaseError} = await supabase
   .from("purchases")
   .select("id")
   .eq("user_id",user.id)
   .eq("product_code","ai-content-creator-blueprint")
   .eq("status","paid")
   .limit(1);

  if(purchaseError) throw purchaseError;

  if(!data || data.length === 0){
   status.textContent = "Verified paid student access is required.";
   return;
  }

  status.textContent = "Access verified. Your Claude Skills Pack is ready.";
  btn.disabled = false;

 } catch(error) {
  status.textContent = "Connection error: " + error.message;
 }
}

async function downloadSkills(){
 btn.disabled = true;
 status.textContent = "Preparing your download...";

 try {
  const {data,error} = await supabase.storage
   .from("academy-resources")
   .download("PRINCE_MHARKY_CLAUDE_CREATOR_SKILLS_PACK.zip");

  if(error) throw error;

  const url = URL.createObjectURL(data);
  const link = document.createElement("a");
  link.href = url;
  link.download = "PRINCE_MHARKY_CLAUDE_CREATOR_SKILLS_PACK.zip";
  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url),60000);
  status.textContent = "Download started!";

 } catch(error) {
  status.textContent = "Download failed: " + error.message;
 } finally {
  btn.disabled = false;
 }
}

btn.addEventListener("click",downloadSkills);
checkAccess();
</script>
</body>
</html>
