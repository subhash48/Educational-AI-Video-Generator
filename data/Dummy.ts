export const VideoSilesDummy= [
    {
        "slideId": "intro-python-01",
        "slideIndex": 1,
        "title": "What is Python?",
        "subtitle": "Overview and common use cases",
        "audioFileName": "intro-python-01.mp3",
        "narration": {
            "fullText": "In this slide we will introduce what Python is and where it's commonly used. Python is a high-level, interpreted programming language known for its readability and expressive syntax. Developers use Python in web development, data science, automation, scripting, and machine learning. By the end of this chapter you'll understand the language's core strengths and typical application domains."
        },
        "html": "<script src=\"https://cdn.tailwindcss.com\"></script>\n<style>\n  .reveal { opacity:0; transform:translateY(12px); }\n  .reveal.is-on { opacity:1; transform:translateY(0); }\n  /* layout sizing to ensure exact 16:9 frame */\n  .frame { width:1280px; height:720px; }\n  .card { background: rgba(255,255,255,0.03); border-radius:12px; }\n</style>\n<div class=\"frame bg-gradient-to-br from-gray-900 via-slate-900 to-indigo-900 text-white font-sans p-10\">\n  <header class=\"flex items-baseline justify-between mb-6\">\n    <div>\n      <div class=\"text-sm text-slate-300\">Python Fundamentals</div>\n      <div class=\"text-xl font-semibold\">Introduction to Python</div>\n    </div>\n    <div class=\"text-right text-slate-400\">Slide 1 of 3</div>\n  </header>\n\n  <main class=\"grid grid-cols-2 gap-8\">\n    <div>\n      <h1 class=\"text-5xl font-bold leading-tight mb-2\">What is Python?</h1>\n      <p class=\"text-lg text-slate-300 mb-6\">A quick tour of the language and where you’ll see it used.</p>\n\n      <div class=\"space-y-4\">\n        <div class=\"card p-4 reveal\" data-reveal=\"r1\">\n          <div class=\"text-sm text-slate-300\">Goal</div>\n          <div class=\"text-white font-medium\">Introduce Python and its role</div>\n        </div>\n        <div class=\"card p-4 reveal\" data-reveal=\"r2\">\n          <div class=\"text-sm text-slate-300\">Definition</div>\n          <div class=\"text-white font-medium\">High-level, interpreted, readable language</div>\n        </div>\n        <div class=\"card p-4 reveal\" data-reveal=\"r3\">\n          <div class=\"text-sm text-slate-300\">Common Uses</div>\n          <div class=\"text-white font-medium\">Web, data science, automation, ML</div>\n        </div>\n        <div class=\"card p-4 reveal\" data-reveal=\"r4\">\n          <div class=\"text-sm text-slate-300\">Why Learn It</div>\n          <div class=\"text-white font-medium\">Strong ecosystem and rapid prototyping</div>\n        </div>\n      </div>\n    </div>\n\n    <aside class=\"flex items-center justify-center\">\n      <div class=\"w-80 h-44 rounded-xl bg-gradient-to-br from-indigo-700 to-indigo-500 flex items-center justify-center\">\n        <div class=\"text-center px-4\">\n          <div class=\"text-slate-100 text-lg font-semibold\">Python at a glance</div>\n          <div class=\"text-slate-200 text-sm mt-2\">Readable • Versatile • Popular</div>\n        </div>\n      </div>\n    </aside>\n  </main>\n</div>",
        "revealData": [
            "r1",
            "r2",
            "r3",
            "r4"
        ]
    },
    {
        "slideId": "intro-python-02",
        "slideIndex": 2,
        "title": "Installing Python & Running Scripts",
        "subtitle": "Get Python set up and execute code",
        "audioFileName": "intro-python-02.mp3",
        "narration": {
            "fullText": "This slide walks through how to install Python and run simple scripts on your system. You can download the official installer from python.org or use a package manager for your platform, then verify the installation with python --version. We'll also demonstrate running scripts from the command line and using the interactive REPL to experiment quickly."
        },
        "html": "<script src=\"https://cdn.tailwindcss.com\"></script>\n<style>\n  .reveal { opacity:0; transform:translateY(12px); }\n  .reveal.is-on { opacity:1; transform:translateY(0); }\n  .frame { width:1280px; height:720px; }\n  .terminal { background: rgba(0,0,0,0.45); border-radius:10px; }\n</style>\n<div class=\"frame bg-gradient-to-br from-gray-900 via-slate-900 to-emerald-900 text-white font-sans p-10\">\n  <header class=\"flex items-baseline justify-between mb-6\">\n    <div>\n      <div class=\"text-sm text-slate-300\">Python Fundamentals</div>\n      <div class=\"text-xl font-semibold\">Introduction to Python</div>\n    </div>\n    <div class=\"text-right text-slate-400\">Slide 2 of 3</div>\n  </header>\n\n  <main class=\"grid grid-cols-2 gap-8\">\n    <div>\n      <h2 class=\"text-4xl font-bold mb-2\">Install & Run</h2>\n      <p class=\"text-lg text-slate-300 mb-6\">Practical steps to get your environment ready.</p>\n\n      <ul class=\"space-y-4\">\n        <li class=\"p-4 card reveal\" data-reveal=\"r1\">\n          <div class=\"text-sm text-slate-300\">Overview</div>\n          <div class=\"text-white font-medium\">Choose installer or package manager for your OS</div>\n        </li>\n        <li class=\"p-4 card reveal\" data-reveal=\"r2\">\n          <div class=\"text-sm text-slate-300\">Verify</div>\n          <div class=\"text-white font-medium\">Confirm the installation with a version check</div>\n        </li>\n        <li class=\"p-4 card reveal\" data-reveal=\"r3\">\n          <div class=\"text-sm text-slate-300\">Run Code</div>\n          <div class=\"text-white font-medium\">Execute scripts from the command line or use the REPL</div>\n        </li>\n      </ul>\n    </div>\n\n    <aside class=\"flex items-center justify-center\">\n      <div class=\"terminal w-full p-6\">\n        <div class=\"text-xs text-slate-400 mb-2\">Example</div>\n        <div class=\"text-green-400 font-mono\">$ python --version</div>\n        <div class=\"text-slate-300 font-mono mt-1\">Python 3.x.x</div>\n      </div>\n    </aside>\n  </main>\n</div>",
        "revealData": [
            "r1",
            "r2",
            "r3"
        ]
    },
    {
        "slideId": "intro-python-03",
        "slideIndex": 3,
        "title": "Your First Program",
        "subtitle": "print() and using comments",
        "audioFileName": "intro-python-03.mp3",
        "narration": {
            "fullText": "Let's write your first program using the print function and add comments to explain the code. A simple script with print('Hello, world!') demonstrates output while comments starting with # document intent and help future readers. Run the script to see results and practice modifying the message to build confidence with the basic workflow."
        },
        "html": "<script src=\"https://cdn.tailwindcss.com\"></script>\n<style>\n  .reveal { opacity:0; transform:translateY(12px); }\n  .reveal.is-on { opacity:1; transform:translateY(0); }\n  .frame { width:1280px; height:720px; }\n  .code { background: rgba(0,0,0,0.55); border-radius:8px; }\n</style>\n<div class=\"frame bg-gradient-to-br from-gray-900 via-slate-900 to-pink-900 text-white font-sans p-10\">\n  <header class=\"flex items-baseline justify-between mb-6\">\n    <div>\n      <div class=\"text-sm text-slate-300\">Python Fundamentals</div>\n      <div class=\"text-xl font-semibold\">Introduction to Python</div>\n    </div>\n    <div class=\"text-right text-slate-400\">Slide 3 of 3</div>\n  </header>\n\n  <main class=\"grid grid-cols-2 gap-8\">\n    <div>\n      <h2 class=\"text-4xl font-bold mb-2\">Your First Program</h2>\n      <p class=\"text-lg text-slate-300 mb-6\">Using print() and comments to get started.</p>\n\n      <ul class=\"space-y-4\">\n        <li class=\"p-4 card reveal\" data-reveal=\"r1\">\n          <div class=\"text-sm text-slate-300\">Print</div>\n          <div class=\"text-white font-medium\">Use print('Hello, world!') to output text</div>\n        </li>\n        <li class=\"p-4 card reveal\" data-reveal=\"r2\">\n          <div class=\"text-sm text-slate-300\">Comments</div>\n          <div class=\"text-white font-medium\">Start comments with # to explain code</div>\n        </li>\n        <li class=\"p-4 card reveal\" data-reveal=\"r3\">\n          <div class=\"text-sm text-slate-300\">Run & Iterate</div>\n          <div class=\"text-white font-medium\">Execute the script and tweak the message to learn</div>\n        </li>\n      </ul>\n    </div>\n\n    <aside class=\"flex items-center justify-center\">\n      <div class=\"code w-full p-6\">\n        <div class=\"text-xs text-slate-400 mb-2\">Example file: hello.py</div>\n        <div class=\"font-mono text-slate-100\"># This prints a greeting</div>\n        <div class=\"font-mono text-green-300\">print('Hello, world!')</div>\n      </div>\n    </aside>\n  </main>\n</div>",
        "revealData": [
            "r1",
            "r2",
            "r3"
        ]
    }
]