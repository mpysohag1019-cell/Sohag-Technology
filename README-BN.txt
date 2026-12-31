SOHAG TECHNOLOGY — Google Drive + Google Sheets Website (বাংলা)
===============================================================
এই ওয়েবসাইটে Firebase নেই। GitHub Pages-এ সাইট থাকবে। Google Drive ফোল্ডারে রাখা ফাইল
Drive-এর এমবেডেড তালিকায় দেখা যাবে। আলাদা ওয়েব/অ্যাপ/AI/ভিডিও লিংক Google Sheet থেকে লোড হবে।

কীভাবে স্বয়ংক্রিয় হবে
---------------------
১) Google Drive ফোল্ডারে নতুন ফাইল রাখলে Drive ফোল্ডার ভিউতে ফাইল দেখা যাবে (ফোল্ডারটি public Viewer হতে হবে)।
২) আলাদা লিংক Google Sheet-এ নতুন row হিসেবে যোগ করলে ওয়েবসাইটে লিংক কার্ড দেখা যাবে।
৩) Google Sheet ও Drive ফোল্ডারের মালিক আপনি থাকবেন। অন্যদের Editor দেবেন না।

A. Google Drive ফোল্ডার
----------------------
আপনার ফোল্ডার ID ইতিমধ্যে app.js-এ বসানো আছে:
1xSqi_hD03zYPRM3qU-QBEeODFp3LCqDC
Drive → Folder Share → General access → Anyone with the link → Viewer করুন।
ফোল্ডারে নতুন ফাইল আপলোড/ডিলিট শুধু আপনার নিজের Google account দিয়ে করবেন।

B. আলাদা লিংকের জন্য Google Sheet তৈরি
--------------------------------------
১) https://sheets.google.com/ খুলে Blank spreadsheet তৈরি করুন।
২) প্রথম সারিতে এই ৪টি column header দিন (ইংরেজিতে, একই বানান):
category | title | url | description
৩) পরের সারি থেকে লিংক যোগ করুন। উদাহরণ:
Software & Apps | VLC Media Player | https://www.videolan.org/ | ভিডিও চালানোর সফটওয়্যার
AI Tools | ChatGPT | https://chatgpt.com/ | AI সহকারী
Videos & Photos | Canva | https://www.canva.com/ | ডিজাইন ও ভিডিও তৈরি
Projects | GitHub | https://github.com/ | কোড ও প্রজেক্ট
৪) Sheet-এর Share সেটিংসে General access: Anyone with the link → Viewer দিন।
৫) File → Share → Publish to web নির্বাচন করুন।
৬) Link tab-এ পুরো spreadsheet নয়, নির্দিষ্ট sheet নির্বাচন করুন; format হিসেবে Comma-separated values (.csv) বেছে Publish করুন।
৭) Google যে CSV link দেয় সেটি কপি করুন। এটি ওয়েবসাইটের প্রকাশ্য read-only তালিকা হবে।

C. CSV লিংক সংযুক্ত করা হয়েছে
----------------------------
আপনার দেওয়া Published CSV URL app.js-এ আগে থেকেই বসানো আছে। আলাদা করে আর URL বসাতে হবে না।
এই ZIP GitHub-এ প্রকাশ করলে Sheet-এর নতুন row যোগ বা edit করলে ওয়েবসাইটে তালিকা আপডেট হবে; কোড আবার বদলাতে হবে না।

Sheet-এ প্রতিটি row-এর নিয়ম
---------------------------
category: Software & Apps / AI Tools / Videos & Photos / Tech Tips / Projects ইত্যাদি
title: লিংকের নাম
url: সম্পূর্ণ https:// লিংক
description: ছোট বিবরণ
একটি row = ওয়েবসাইটে একটি link card। খালি বা ভুল URL দেখানো হবে না।

নিরাপত্তা ও সীমাবদ্ধতা
---------------------
- Google Sheet Publish to web করলে তালিকার লিংক ও বর্ণনা সবাই দেখতে পারবে; পাসওয়ার্ড বা ব্যক্তিগত তথ্য রাখবেন না।
- Viewer-রা Sheet পরিবর্তন করতে পারবে না। আপনি Google account দিয়ে Sheet edit করবেন।
- Drive folder Viewer হলে ভিজিটর ফাইল দেখতে/ডাউনলোড করতে পারবে; অন্যদের Editor দেবেন না।
- GitHub Pages একটি static website। Firebase/backend ছাড়া ওয়েবসাইটের ভেতর থেকে নিরাপদ owner-only upload/delete login তৈরি করা হয়নি।
- Drive embed-এর ভিউ Google-এর সীমাবদ্ধতার অধীন; কোনো ফাইল embed না হলে “Google Drive ফোল্ডার খুলুন” বাটন ব্যবহার করুন।

GitHub Pages প্রকাশ
-------------------
index.html, style.css, app.js, banner.webp এবং README-BN.txt repository-এর root-এ upload করুন।
তারপর Settings → Pages → Deploy from a branch → main → /(root) → Save।

যোগাযোগ: mpysohag1019@gmail.com
