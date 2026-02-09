import React, { useState } from 'react';
import { Sword, Heart, Star, Trophy, Book, Zap, Lock, CheckCircle } from 'lucide-react';

const PythonQuestGame = () => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [userCode, setUserCode] = useState('');
  const [output, setOutput] = useState('');
  const [hearts, setHearts] = useState(5);
  const [completedLevels, setCompletedLevels] = useState([]);
  const [showHint, setShowHint] = useState(false);
  const [experience, setExperience] = useState(0);

  const levels = [
    {
      id: 0,
      title: "The Awakening - Your First Spell",
      story: "Link awakens in the Sacred Grove. To begin your quest, you must learn the ancient spell of 'print' to communicate with the spirits.",
      lesson: "In Python, we use print() to display messages. It's like casting a spell to make text appear!",
      example: "print('Hello, Hyrule!')",
      challenge: "Use the print() spell to display: 'I am the Hero of Time'",
      hint: "Type: print('I am the Hero of Time')",
      solution: "print('I am the Hero of Time')",
      validator: (code) => {
        return code.trim() === "print('I am the Hero of Time')" || 
               code.trim() === 'print("I am the Hero of Time")';
      },
      xp: 100
    },
    {
      id: 1,
      title: "The Merchant's Scroll - Variables",
      story: "You meet a merchant who teaches you to store magical items in pouches. These pouches are called 'variables'.",
      lesson: "Variables store values. Use = to assign a value to a variable name.",
      example: "rupees = 50\nprint(rupees)",
      challenge: "Create a variable called 'sword' and set it to 'Master Sword', then print it.",
      hint: "sword = 'Master Sword'\nprint(sword)",
      solution: "sword = 'Master Sword'\nprint(sword)",
      validator: (code) => {
        return code.includes('sword') && code.includes('Master Sword') && code.includes('print');
      },
      xp: 150
    },
    {
      id: 2,
      title: "Temple of Numbers - Math Operations",
      story: "In the Temple of Numbers, you must solve ancient puzzles using arithmetic magic.",
      lesson: "Python can do math! Use +, -, *, / for addition, subtraction, multiplication, and division.",
      example: "hearts = 3\nhearts = hearts + 2\nprint(hearts)  # Shows 5",
      challenge: "You have 20 rupees and find 35 more. Calculate and print your total rupees.",
      hint: "rupees = 20 + 35\nprint(rupees)",
      solution: "rupees = 20 + 35\nprint(rupees)",
      validator: (code) => {
        return code.includes('55') || (code.includes('20') && code.includes('35') && code.includes('+'));
      },
      xp: 150
    },
    {
      id: 3,
      title: "The Oracle's Question - Input",
      story: "The Oracle wants to know your name. You must learn the spell of input() to answer her.",
      lesson: "input() lets you get information from the user. Store it in a variable!",
      example: "name = input('What is your name? ')\nprint('Hello, ' + name)",
      challenge: "Ask for the user's name with input() and greet them with their name.",
      hint: "name = input('Enter your name: ')\nprint('Greetings, ' + name)",
      solution: "name = input('Enter your name: ')\nprint('Greetings, ' + name)",
      validator: (code) => {
        return code.includes('input(') && code.includes('print') && code.includes('+');
      },
      xp: 200
    },
    {
      id: 4,
      title: "Guardian's Gate - If Statements",
      story: "A guardian blocks your path. 'Only those with 3 or more hearts may pass,' he says. You must learn conditional magic.",
      lesson: "if statements let you make decisions in code. Use == to check if values are equal, > for greater than, < for less than.",
      example: "hearts = 5\nif hearts >= 3:\n    print('You may pass')\nelse:\n    print('Not enough hearts')",
      challenge: "Create a variable 'rupees' with value 100. If rupees is greater than 50, print 'You are wealthy!', otherwise print 'You need more rupees'",
      hint: "rupees = 100\nif rupees > 50:\n    print('You are wealthy!')\nelse:\n    print('You need more rupees')",
      solution: "rupees = 100\nif rupees > 50:\n    print('You are wealthy!')\nelse:\n    print('You need more rupees')",
      validator: (code) => {
        return code.includes('if') && code.includes('rupees') && code.includes('>') && code.includes('else');
      },
      xp: 250
    },
    {
      id: 5,
      title: "The Endless Staircase - While Loops",
      story: "You climb a magical staircase that repeats until you reach the top. This is the power of the 'while' loop.",
      lesson: "while loops repeat code as long as a condition is True. Be careful not to create infinite loops!",
      example: "stairs = 0\nwhile stairs < 5:\n    print('Climbing step', stairs)\n    stairs = stairs + 1",
      challenge: "Count from 1 to 5 using a while loop. Print each number.",
      hint: "count = 1\nwhile count <= 5:\n    print(count)\n    count = count + 1",
      solution: "count = 1\nwhile count <= 5:\n    print(count)\n    count = count + 1",
      validator: (code) => {
        return code.includes('while') && code.includes('<=') && code.includes('print');
      },
      xp: 300
    },
    {
      id: 6,
      title: "The Chamber of Lists - Collections",
      story: "You discover a treasure chest containing multiple items. To carry them all, you must learn the art of lists.",
      lesson: "Lists store multiple values in order. Use [ ] to create them and access items by index starting at 0.",
      example: "items = ['sword', 'shield', 'bow']\nprint(items[0])  # Prints 'sword'",
      challenge: "Create a list called 'inventory' with 'Bow', 'Bomb', and 'Hookshot', then print the entire list.",
      hint: "inventory = ['Bow', 'Bomb', 'Hookshot']\nprint(inventory)",
      solution: "inventory = ['Bow', 'Bomb', 'Hookshot']\nprint(inventory)",
      validator: (code) => {
        return code.includes('[') && code.includes(']') && code.includes('Bow') && code.includes('Bomb');
      },
      xp: 300
    },
    {
      id: 7,
      title: "The Repeating Ritual - For Loops",
      story: "The sage teaches you a more elegant way to repeat actions - the 'for' loop, perfect for going through your inventory.",
      lesson: "for loops iterate over sequences. Use 'for item in list:' to go through each element.",
      example: "items = ['sword', 'shield']\nfor item in items:\n    print('You have:', item)",
      challenge: "Create a list of 3 dungeon names and use a for loop to print each one with 'Exploring: ' before it.",
      hint: "dungeons = ['Forest Temple', 'Fire Temple', 'Water Temple']\nfor dungeon in dungeons:\n    print('Exploring:', dungeon)",
      solution: "dungeons = ['Forest Temple', 'Fire Temple', 'Water Temple']\nfor dungeon in dungeons:\n    print('Exploring:', dungeon)",
      validator: (code) => {
        return code.includes('for') && code.includes('in') && code.includes('[') && code.includes('print');
      },
      xp: 350
    },
    {
      id: 8,
      title: "The Master's Function - Defining Functions",
      story: "The Master Sword is locked away. To unlock it, you must master 'functions' - reusable spells you can call anytime.",
      lesson: "Functions are reusable blocks of code. Use 'def function_name():' to define them, then call them by name.",
      example: "def greet():\n    print('Hello, hero!')\n\ngreet()  # Calls the function",
      challenge: "Create a function called 'play_ocarina' that prints 'Playing the Song of Time', then call it.",
      hint: "def play_ocarina():\n    print('Playing the Song of Time')\n\nplay_ocarina()",
      solution: "def play_ocarina():\n    print('Playing the Song of Time')\n\nplay_ocarina()",
      validator: (code) => {
        return code.includes('def ') && code.includes('play_ocarina') && code.includes('print') && code.includes('play_ocarina()');
      },
      xp: 400
    },
    {
      id: 9,
      title: "Ganon's Final Challenge - Functions with Parameters",
      story: "You face Ganondorf! To defeat him, you must master functions that accept parameters - the ultimate Python power!",
      lesson: "Functions can accept parameters (inputs). Define with 'def func(param):' and pass values when calling.",
      example: "def attack(enemy, damage):\n    print('Attacking', enemy, 'for', damage, 'damage!')\n\nattack('Ganon', 50)",
      challenge: "Create a function 'defeat_boss' that takes a boss name and a weapon, then prints a victory message using both.",
      hint: "def defeat_boss(boss, weapon):\n    print('Defeated', boss, 'with the', weapon + '!')\n\ndefeat_boss('Ganondorf', 'Master Sword')",
      solution: "def defeat_boss(boss, weapon):\n    print('Defeated', boss, 'with the', weapon + '!')\n\ndefeat_boss('Ganondorf', 'Master Sword')",
      validator: (code) => {
        return code.includes('def defeat_boss') && code.includes('(') && code.includes(',') && code.includes('print') && code.includes('defeat_boss(');
      },
      xp: 500
    }
  ];

  const runCode = () => {
    const currentLevelData = levels[currentLevel];
    
    if (currentLevelData.validator(userCode)) {
      setOutput('✨ SUCCESS! The spell worked! ✨\n\nYou gained ' + currentLevelData.xp + ' XP!');
      
      if (!completedLevels.includes(currentLevel)) {
        setCompletedLevels([...completedLevels, currentLevel]);
        setExperience(experience + currentLevelData.xp);
        setHearts(Math.min(hearts + 1, 10));
      }
    } else {
      setOutput('❌ The spell fizzled... Try again, hero!\n\nCheck your code carefully or use a hint.');
      setHearts(Math.max(hearts - 1, 0));
    }
  };

  const nextLevel = () => {
    if (currentLevel < levels.length - 1) {
      setCurrentLevel(currentLevel + 1);
      setUserCode('');
      setOutput('');
      setShowHint(false);
    }
  };

  const prevLevel = () => {
    if (currentLevel > 0) {
      setCurrentLevel(currentLevel - 1);
      setUserCode('');
      setOutput('');
      setShowHint(false);
    }
  };

  const isLevelComplete = completedLevels.includes(currentLevel);
  const canProgress = isLevelComplete || currentLevel === 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-900 via-green-800 to-green-950 text-amber-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-900 to-amber-800 border-4 border-amber-600 rounded-lg p-6 mb-6 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl font-bold text-amber-100 flex items-center gap-3">
              <Sword className="text-yellow-400" size={40} />
              The Legend of Python
            </h1>
            <div className="flex gap-6 items-center">
              <div className="flex items-center gap-2">
                <Trophy className="text-yellow-400" size={24} />
                <span className="text-xl font-bold">{experience} XP</span>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(10)].map((_, i) => (
                  <Heart
                    key={i}
                    size={24}
                    className={i < hearts ? 'text-red-500 fill-red-500' : 'text-gray-600'}
                  />
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex gap-2 flex-wrap">
            {levels.map((level, idx) => (
              <button
                key={level.id}
                onClick={() => {
                  if (idx === 0 || completedLevels.includes(idx - 1)) {
                    setCurrentLevel(idx);
                    setUserCode('');
                    setOutput('');
                    setShowHint(false);
                  }
                }}
                className={`px-3 py-2 rounded font-bold text-sm flex items-center gap-1 ${
                  completedLevels.includes(idx)
                    ? 'bg-green-600 text-white'
                    : idx === currentLevel
                    ? 'bg-blue-600 text-white'
                    : idx === 0 || completedLevels.includes(idx - 1)
                    ? 'bg-amber-700 text-amber-100 hover:bg-amber-600'
                    : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                }`}
                disabled={idx !== 0 && !completedLevels.includes(idx - 1)}
              >
                {completedLevels.includes(idx) ? <CheckCircle size={16} /> : idx === 0 || completedLevels.includes(idx - 1) ? <Star size={16} /> : <Lock size={16} />}
                Lv {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Panel - Story & Lesson */}
          <div className="space-y-4">
            <div className="bg-stone-800 border-4 border-stone-600 rounded-lg p-6 shadow-xl">
              <h2 className="text-2xl font-bold text-amber-400 mb-3 flex items-center gap-2">
                <Book className="text-amber-400" />
                {levels[currentLevel].title}
              </h2>
              <p className="text-amber-100 mb-4 italic leading-relaxed">
                {levels[currentLevel].story}
              </p>
              
              <div className="bg-stone-900 border-2 border-amber-700 rounded p-4 mb-4">
                <h3 className="text-amber-400 font-bold mb-2 flex items-center gap-2">
                  <Zap size={18} />
                  Lesson:
                </h3>
                <p className="text-gray-300">{levels[currentLevel].lesson}</p>
              </div>

              <div className="bg-gray-900 border-2 border-green-700 rounded p-4">
                <h3 className="text-green-400 font-bold mb-2">Example:</h3>
                <pre className="text-green-300 font-mono text-sm whitespace-pre-wrap">
                  {levels[currentLevel].example}
                </pre>
              </div>
            </div>

            <div className="bg-red-900 border-4 border-red-700 rounded-lg p-6 shadow-xl">
              <h3 className="text-xl font-bold text-red-200 mb-3">⚔️ Challenge:</h3>
              <p className="text-red-100 mb-4">{levels[currentLevel].challenge}</p>
              
              <button
                onClick={() => setShowHint(!showHint)}
                className="bg-yellow-700 hover:bg-yellow-600 text-white px-4 py-2 rounded font-bold"
              >
                {showHint ? '🔒 Hide Hint' : '💡 Show Hint'}
              </button>
              
              {showHint && (
                <div className="mt-4 bg-yellow-900 border-2 border-yellow-600 rounded p-4">
                  <p className="text-yellow-100 font-mono text-sm whitespace-pre-wrap">
                    {levels[currentLevel].hint}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Code Editor */}
          <div className="space-y-4">
            <div className="bg-gray-900 border-4 border-blue-600 rounded-lg p-6 shadow-xl">
              <h3 className="text-xl font-bold text-blue-400 mb-3">🖋️ Your Code Scroll:</h3>
              <textarea
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                className="w-full h-64 bg-gray-950 text-green-400 p-4 rounded font-mono text-sm border-2 border-gray-700 focus:border-blue-500 focus:outline-none"
                placeholder="Write your Python code here..."
                spellCheck="false"
              />
              
              <button
                onClick={runCode}
                className="w-full mt-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white font-bold py-3 px-6 rounded-lg text-lg shadow-lg transform hover:scale-105 transition"
              >
                ⚡ Cast Spell (Run Code)
              </button>
            </div>

            {output && (
              <div className={`border-4 rounded-lg p-6 shadow-xl ${
                output.includes('SUCCESS') 
                  ? 'bg-green-900 border-green-600' 
                  : 'bg-red-900 border-red-600'
              }`}>
                <h3 className="text-xl font-bold mb-2">
                  {output.includes('SUCCESS') ? '✨ Result:' : '⚠️ Result:'}
                </h3>
                <pre className="whitespace-pre-wrap font-mono text-sm">
                  {output}
                </pre>
                
                {isLevelComplete && currentLevel < levels.length - 1 && (
                  <button
                    onClick={nextLevel}
                    className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-3 px-6 rounded-lg text-lg shadow-lg transform hover:scale-105 transition"
                  >
                    ➡️ Next Quest
                  </button>
                )}
                
                {currentLevel === levels.length - 1 && isLevelComplete && (
                  <div className="mt-4 text-center">
                    <p className="text-2xl font-bold text-yellow-400 mb-2">
                      🎉 CONGRATULATIONS! 🎉
                    </p>
                    <p className="text-lg">
                      You have completed The Legend of Python!
                      <br />
                      You are now a true Python Master!
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={prevLevel}
                disabled={currentLevel === 0}
                className="flex-1 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-600 text-white font-bold py-2 px-4 rounded"
              >
                ⬅️ Previous
              </button>
              <button
                onClick={nextLevel}
                disabled={currentLevel === levels.length - 1 || !canProgress}
                className="flex-1 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-600 text-white font-bold py-2 px-4 rounded"
              >
                Next ➡️
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-amber-300 text-sm">
          <p>💡 Tip: Complete each quest to unlock the next! Use hints if you're stuck.</p>
        </div>
      </div>
    </div>
  );
};

export default PythonQuestGame;